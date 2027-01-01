#!/usr/bin/env bash
# One-time (idempotent) setup of Trama on box13, run as root from a checkout of this repo:
#
#   bash deploy/box13/bootstrap.sh '<public key line of the CI deploy key>'
#
# The tunnel token, when given, comes on stdin (never on a command line):
#   printf 'TUNNEL_TOKEN=%s\n' "$token" | bash deploy/box13/bootstrap.sh '<key>' --tunnel-token-stdin
#
# After it, every change ships through CI: .github/workflows/ci.yml -> trama-deploy-gate.
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd)
pubkey=${1:?public key line of the CI deploy key}
token_stdin=${2:-}

id trama >/dev/null 2>&1 || useradd --system --home-dir /var/lib/trama --create-home --shell /usr/sbin/nologin trama
install -d -o trama -g trama -m 0755 /opt/trama /opt/trama/releases
install -d -o trama -g trama -m 0750 /var/lib/trama /var/lib/trama/data
install -d -o root -g trama -m 0750 /etc/trama
[ -f /etc/trama/secrets.env ] || install -o root -g trama -m 0640 /dev/null /etc/trama/secrets.env
if [ ! -d /opt/trama/repo/.git ]; then
  runuser -u trama -- env HOME=/var/lib/trama git clone --quiet --no-checkout https://github.com/eduair94/trama.git /opt/trama/repo
fi

# The gate keeps the last releases that were live: those that were here before it knew count too.
mkdir -p /var/cache/trama-deploy
[ -e /var/cache/trama-deploy/live ] || { ls -1tr /opt/trama/releases | grep -xE '[0-9a-f]{40}' || true; } >/var/cache/trama-deploy/live

install -o root -g root -m 0755 "$here/trama-deploy-gate" "$here/trama-offsite" /usr/local/sbin/
install -o root -g root -m 0644 "$here"/*.service "$here"/*.timer /etc/systemd/system/
systemctl daemon-reload
systemctl enable trama >/dev/null 2>&1
systemctl enable --now trama-gather.timer trama-weekly.timer trama-daily.timer trama-offsite.timer >/dev/null 2>&1

line="restrict,command=\"/usr/local/sbin/trama-deploy-gate\" $pubkey"
grep -qxF "$line" /root/.ssh/authorized_keys || printf '%s\n' "$line" >>/root/.ssh/authorized_keys

if [ "$token_stdin" = --tunnel-token-stdin ]; then
  umask 077
  cat >/etc/cloudflared/trama-tunnel.env
  chmod 600 /etc/cloudflared/trama-tunnel.env
  systemctl enable --now cloudflared-trama >/dev/null 2>&1
  systemctl restart cloudflared-trama
fi
echo "bootstrap done: gate $(sha256sum /usr/local/sbin/trama-deploy-gate | cut -c1-12), unit $(systemctl is-enabled trama), tunnel $(systemctl is-active cloudflared-trama 2>/dev/null || true)"
