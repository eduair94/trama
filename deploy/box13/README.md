# Trama on box13

`push to main` → CI (format, types, tests, build, browser) → `trama-deploy-gate` over SSH → new release → health check, or rollback. box13 builds the release while the checks run (job `prepare`), so when they pass the site only has to change to it.

| Piece    | Where                                                                                           |
| -------- | ----------------------------------------------------------------------------------------------- |
| Releases | `/opt/trama/releases/<sha>`, live one at `/opt/trama/current`                                   |
| Web      | `trama.service`, `127.0.0.1:3421`, reached only through `cloudflared-trama`                     |
| Jobs     | `trama-jobs@<jobs>.service`, started by the timers                                              |
| Data     | `/var/lib/trama/data/trama.sqlite`, outside the releases; daily copies in `copias/`             |
| Settings | `/etc/trama/production.env` (this folder's file), `/etc/trama/secrets.env` (repository secrets) |

| Timer           | When (Montevideo)       | Runs                                                    |
| --------------- | ----------------------- | ------------------------------------------------------- |
| `trama-gather`  | every half hour         | `collect triage write`                                  |
| `trama-weekly`  | Friday 7:00, again 8:00 | `issue send`                                            |
| `trama-daily`   | 3:10                    | `clean backup alert` (`alert` first sends pending mail) |
| `trama-offsite` | 3:40                    | encrypted copy to Google Drive, read back; 30 kept      |

## Addresses

`tramasalud.uy` is the site (`SITE_URL` in `production.env`). All of this lives in Cloudflare, not in the repository:

- Zone `tramasalud.uy`: the bare domain and `www` point to the tunnel `trama-box13`; a redirect rule sends `www` to the bare domain.
- Zone `cambio-uruguay.com`: a redirect rule sends the first address, `trama.cambio-uruguay.com`, to the same page here, except `/api/`. Keep it: old links and readers' feeds use it.

## Mail

The newsletter goes out through Resend over SMTP: secret `SMTP_URL` = `smtps://resend:<key>@smtp.resend.com:465`, a key that only sends and only from `tramasalud.uy`. Without the secret the site offers no form and sends nothing.

The secret ends in `?postal=<address, percent-encoded>`: the postal address every mail shows, which Resend asks of whoever writes to a list. It is there because this repository is public and the address is a person's.

- Open and click tracking stay off for the domain: /privacidad says nobody is measured. That is why it is not Brevo, which rewrites every link, nor Cloudflare Email Sending, whose terms allow transactional mail only.
- DNS, in Cloudflare: Resend's DKIM (`resend._domainkey`) and its two return addresses (`send` and `rsend`, CNAME without proxy, where Resend keeps their MX and SPF). The bare domain has `v=spf1 include:_spf.mx.cloudflare.net -all`, for what Cloudflare forwards, and DMARC `p=reject`: no other server can send as Trama.
- The free plan sends 100 mails a day. What is left on Friday goes out with the daily job, and `/api/health` counts who still waits (`waiting.unsent`).
- What arrives: Cloudflare Email Routing (the zone's three MX) forwards `contacto@` and `boletin@` to the owner's support inbox; there is no catch-all, so any other address goes nowhere. Every mail of the site carries `Reply-To: contacto@tramasalud.uy`.
- What a person answers: to a message of the form, from /revision, which sends it as `contacto@`. To a mail, from the support inbox.

## Who opens the panels

`/admin` and `/revision` open with the key `REVIEW_TOKEN`, or by signing in with an account named in `ADMINS` (`production.env`), which also gets their links in its menu. The repository is public, so `ADMINS` does not hold the address: it holds a mark of it made with the key, which tells nothing to whoever does not have the key. Another `REVIEW_TOKEN` needs new marks. To make one, with the key in the environment:

```bash
node -e 'console.log(require("crypto").createHmac("sha256", process.env.REVIEW_TOKEN).update("cuenta:" + process.argv[1].toLowerCase()).digest("base64url"))' somebody@example.org
```

Several go with commas between them. To take somebody out, delete theirs and deploy.

## First setup

`bootstrap.sh` (idempotent, as root) creates the user, folders, units, timers, the CI key's forced command and the tunnel's token. Run it again after changing a unit, a timer or the gate: a deploy does not touch them.

The gate answers to `prepare <sha>` (build the release and leave it there), `deploy <sha>` (switch the site to it, and build it first when nobody did), `status` and `ping`. `tests/deploy-gate.sh` tries it against a made-up server, on any Linux.

Repository variable `DEPLOY=on` turns deploys on. Secrets: `DEPLOY_SSH_KEY`, `DEPLOY_KNOWN_HOSTS`, `TS_OAUTH_CLIENT_ID`, `TS_OAUTH_SECRET` and the names in the gate's `SECRET_KEYS`.

## Who finds out

`.github/workflows/watch.yml` reads `/api/health` from outside every half hour. It tells the owner by WhatsApp and mail when the site is down, stops reading, has sources that do not answer, publications the model never sorted, stories never written or newsletters that did not go out, or something waits for a person: once per problem, again when it grows a lot, and when it is solved. It also tells when CI or a weekly job fails on `main`. The notices go through the owner's gateway (`.github/actions/notify-owner`), with a key that can do nothing else: secrets `NOTIFY_SSH_KEY` and `NOTIFY_KNOWN_HOSTS`. To try it: `gh workflow run watch.yml -f test=true`.

## When something fails

```bash
systemctl list-timers 'trama-*'
journalctl -u 'trama-jobs@*' -n 60 --no-pager
curl -s 127.0.0.1:3421/api/health
```

Restore: the command is at the top of `trama-offsite`. Stop `trama` and the timers first, put the file in place as `trama:trama`, remove any `-wal` and `-shm` beside it, and start them again.
