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

## Addresses

`tramasalud.uy` is the site (`SITE_URL` in `production.env`). All of this lives in Cloudflare, not in the repository:

- Zone `tramasalud.uy`: the bare domain and `www` point to the tunnel `trama-box13`; a redirect rule sends `www` to the bare domain. SPF and DMARC say the domain sends no mail: change them before the newsletter does.
- Zone `cambio-uruguay.com`: a redirect rule sends the first address, `trama.cambio-uruguay.com`, to the same page here, except `/api/`. Keep it: old links and readers' feeds use it.

## First setup

`bootstrap.sh` (idempotent, as root) creates the user, folders, units, timers, the CI key's forced command and the tunnel's token. Run it again after changing a unit, a timer or the gate: a deploy does not touch them.

Repository variable `DEPLOY=on` turns deploys on. Secrets: `DEPLOY_SSH_KEY`, `DEPLOY_KNOWN_HOSTS`, `TS_OAUTH_CLIENT_ID`, `TS_OAUTH_SECRET` and the names in the gate's `SECRET_KEYS`.

## Who finds out

`.github/workflows/watch.yml` reads `/api/health` from outside every half hour. It tells the owner by WhatsApp and mail when the site is down, stops reading, has sources that do not answer, publications the model never sorted or stories never written, or something waits for a person: once per problem, again when it grows a lot, and when it is solved. It also tells when CI or a weekly job fails on `main`. The notices go through the owner's gateway (`.github/actions/notify-owner`), with a key that can do nothing else: secrets `NOTIFY_SSH_KEY` and `NOTIFY_KNOWN_HOSTS`. To try it: `gh workflow run watch.yml -f test=true`.

## When something fails

```bash
systemctl list-timers 'trama-*'
journalctl -u 'trama-jobs@*' -n 60 --no-pager
curl -s 127.0.0.1:3421/api/health
```

Restore: the command is at the top of `trama-offsite`. Stop `trama` and the timers first, put the file in place as `trama:trama`, remove any `-wal` and `-shm` beside it, and start them again.
