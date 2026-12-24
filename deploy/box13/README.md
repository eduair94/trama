# Trama on box13

`push to main` → CI (format, types, tests, build, browser) → `trama-deploy-gate <sha>` over SSH → new release → health check, or rollback.

| Piece    | Where                                                                                           |
| -------- | ----------------------------------------------------------------------------------------------- |
| Releases | `/opt/trama/releases/<sha>`, live one at `/opt/trama/current`                                   |
| Web      | `trama.service`, `127.0.0.1:3421`, reached only through `cloudflared-trama`                     |
| Jobs     | `trama-jobs@<jobs>.service`, started by the timers                                              |
| Data     | `/var/lib/trama/data/trama.sqlite`, outside the releases; daily copies in `copias/`             |
| Settings | `/etc/trama/production.env` (this folder's file), `/etc/trama/secrets.env` (repository secrets) |

| Timer           | When (Montevideo)       | Runs                                               |
| --------------- | ----------------------- | -------------------------------------------------- |
| `trama-gather`  | every half hour         | `collect triage write`                             |
| `trama-weekly`  | Friday 7:00, again 8:00 | `issue send`                                       |
| `trama-daily`   | 3:10                    | `clean backup alert`                               |
| `trama-offsite` | 3:40                    | encrypted copy to Google Drive, read back; 30 kept |

## First setup

`bootstrap.sh` (idempotent, as root) creates the user, folders, units, timers, the CI key's forced command and the tunnel's token. Run it again after changing a unit, a timer or the gate: a deploy does not touch them.

Repository variable `DEPLOY=on` turns deploys on. Secrets: `DEPLOY_SSH_KEY`, `DEPLOY_KNOWN_HOSTS`, `TS_OAUTH_CLIENT_ID`, `TS_OAUTH_SECRET` and the names in the gate's `SECRET_KEYS`.

## When something fails

```bash
systemctl list-timers 'trama-*'
journalctl -u 'trama-jobs@*' -n 60 --no-pager
curl -s 127.0.0.1:3421/api/health
```

Restore: the command is at the top of `trama-offsite`. Stop `trama` and the timers first, put the file in place as `trama:trama`, remove any `-wal` and `-shm` beside it, and start them again.

## Changing the domain

1. Cloudflare: the new zone, and a public host in the tunnel that points to `127.0.0.1:3421`. Leave the old one working.
2. One commit: `SITE_URL` in `production.env`, `HEALTH_URL` in `ci.yml`, the address in `lighthouse.yml` and `README.md`. Addresses, sitemap, feed, share images and mails read `SITE_URL`. `MAIL_FROM` changes only once the new domain is verified where the mail is sent.
3. Right after that deploy, because forms opened on the old host stop working with it: a Cloudflare redirect rule from the old host to the new one, 301, keeping path and query, **for everything but `/api/*`**. Mails already sent unsubscribe with a POST to the old host, and a redirect would lose it. Keep the old host and the rule for good.
4. Search Console: add the new property, send its sitemap and use "Change of address" from the old one.
