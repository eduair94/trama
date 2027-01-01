#!/usr/bin/env bash
# Runs the deploy gate against a made-up server: real git and real locks, and the commands of the system
# (systemctl, runuser, npm, curl…) replaced by files that note what they were asked. Nothing of the machine
# is touched. tests/deploy-gate.test.ts runs it.
set -euo pipefail

here=$(cd "$(dirname "$0")/.." && pwd)
root=$(mktemp -d)
trap 'rm -rf "$root"' EXIT
mkdir -p "$root"/{bin,opt/trama/releases,var,etc,lock}
export STATE=$root/state
mkdir "$STATE"
echo active >"$STATE/unit"
: >"$STATE/builds"

# The gate as it is installed, with its folders inside this one.
sed -e "s#^PATH=.*#PATH=$root/bin:/usr/bin:/bin#" \
  -e "s#^ROOT=.*#ROOT=$root/opt/trama#" -e "s#^APP_HOME=.*#APP_HOME=$root/var#" -e "s#^ETC=.*#ETC=$root/etc#" \
  -e "s#=/run/lock/#=$root/lock/#" -e "s#^LOG=.*#LOG=$root/log#" -e "s#^MARKS=.*#MARKS=$root/marks#" \
  -e 's#^START_POLLS=.*#START_POLLS=2#' -e 's#flock -w 90#flock -w 1#' \
  "$here/deploy/box13/trama-deploy-gate" >"$root/gate"

stub() { { echo '#!/bin/bash'; cat; } >"$root/bin/$1"; chmod +x "$root/bin/$1"; }
stub runuser <<<'while [ "$1" != -- ]; do shift; done; shift; exec "$@"'
stub install <<<'while [[ $1 == -* ]]; do shift 2; done; exec cp "$@"'
for name in chown logger journalctl sleep; do stub "$name" <<<'exit 0'; done
stub npm <<'S'
[ "$1" = ci ] && exit 0
echo "$GIT_COMMIT" >>"$STATE/builds"
[ -e "$STATE/slow" ] && { touch "$STATE/building"; while [ -e "$STATE/slow" ]; do /bin/sleep 0.1; done; }
[ -e "$STATE/fails" ] && { echo "bad address: $REVIEW_TOKEN"; mkdir -p .next/standalone; touch .next/standalone/server.js; exit 1; }
mkdir -p .next/standalone && echo "$GIT_COMMIT" >.next/standalone/server.js
S
stub tar <<'S'
/usr/bin/tar "$@" || exit 2
[ ! -e "$STATE/no-room" ]
S
# What runs is whatever `current` points to when the unit starts, unless it is the one that does not come up.
stub systemctl <<S
case "\$1" in
  is-active) [ "\$(cat "\$STATE/unit")" = active ] ;;
  restart | enable)
    echo start >>"\$STATE/starts"
    cat "$root/opt/trama/current/server.js" >"\$STATE/running"
    if [ -e "\$STATE/broken" ] && [ "\$(cat "\$STATE/broken")" = "\$(cat "\$STATE/running")" ]; then : >"\$STATE/running"; fi ;;
esac
S
stub curl <<<'[ ! -e "$STATE/thinks" ] || /bin/sleep 0.5
printf "{\"ok\":true,\"commit\":\"%s\"}" "$(cat "$STATE/running")"'

export GIT_AUTHOR_NAME=a GIT_AUTHOR_EMAIL=a@example.org GIT_COMMITTER_NAME=a GIT_COMMITTER_EMAIL=a@example.org
git init -q -b main "$root/origin"
commit() {
  mkdir -p "$root/origin/deploy/box13"
  echo "SITE_URL=$1" >"$root/origin/deploy/box13/production.env"
  git -C "$root/origin" add . && git -C "$root/origin" commit -q -m "$1" && git -C "$root/origin" rev-parse HEAD
}
first=$(commit first)
git clone -q "$root/origin" "$root/opt/trama/repo"
echo 'REVIEW_TOKEN=one' >"$root/etc/secrets.env"

ask() { SSH_ORIGINAL_COMMAND="$1" bash "$root/gate" >"$root/out" 2>&1 </dev/null; }
ask_with() { SSH_ORIGINAL_COMMAND="$1" bash "$root/gate" >"$root/out" 2>&1 <<<"$2"; }
fail() { echo "FAILED: $*"; echo '--- last answer'; cat "$root/out"; echo '--- log'; cat "$root/log"; exit 1; }
exits() { local want=$1 got=0; shift; "$@" || got=$?; [ "$got" = "$want" ] || fail "$* answered $got, not $want"; }
live() { [ "$(cat "$STATE/running" 2>/dev/null)" = "$1" ] || fail "$2: the site runs another commit"; }
built() { [ "$(grep -c "$1" "$STATE/builds" || true)" = "$2" ] || fail "$3: built $(grep -c "$1" "$STATE/builds" || true) times, not $2"; }

release() { [ -d "$root/opt/trama/releases/$1" ]; }
until_there() { for _ in $(seq 100); do [ -e "$1" ] && return; /bin/sleep 0.1; done; fail "$1 never came"; }
in_background() { SSH_ORIGINAL_COMMAND="$1" bash "$root/gate" >"$root/out" 2>&1 </dev/null & }

exits 0 ask "deploy $first"
live "$first" 'a deploy without prepare'
built "$first" 1 'a deploy without prepare'

second=$(commit second)
exits 0 ask "prepare $second"
live "$first" 'prepare leaves the site as it was'
[ "$(wc -l <"$STATE/starts")" = 1 ] || fail 'prepare restarted the site'
grep -q first "$root/etc/production.env" || fail 'prepare changed the settings that are live'
exits 0 ask "deploy $second"
live "$second" 'a deploy after prepare'
built "$second" 1 'a deploy uses what prepare built'
grep -q second "$root/etc/production.env" || fail 'the settings of the new release are not in place'

exits 0 ask "prepare $second"
exits 0 ask "prepare $first"
built "$second" 1 'what is live is not built again'
built "$first" 1 'what is behind is not built again'
exits 126 ask "deploy $first"
live "$second" 'production does not go back'

third=$(commit third)
exits 0 ask "prepare $third"
exits 0 ask_with "deploy $third" 'REVIEW_TOKEN=two'
live "$third" 'a deploy with other settings'
built "$third" 2 'with other settings it is built again'

fourth=$(commit fourth)
touch "$STATE/fails"
exits 1 ask "prepare $fourth"
live "$third" 'a build that fails'
grep -q 'bad address' "$root/out" && fail 'prepare shows what the build said, which can quote a secret'
[ ! -e "$root/opt/trama/releases/$fourth" ] || fail 'a build that fails leaves its folder'
exits 1 ask "deploy $fourth"
live "$third" 'a deploy whose build fails'
grep -q 'bad address' "$root/out" || fail 'a deploy whose build fails does not say why'
rm "$STATE/fails"

# A build cut half way leaves a folder without its mark.
mkdir -p "$root/opt/trama/releases/$fourth/.next/standalone"
echo half >"$root/opt/trama/releases/$fourth/.next/standalone/server.js"
# As on the day this gate is installed: it knows nothing of what is live.
rm -r "$root/marks"
exits 0 ask "deploy $fourth"
live "$fourth" 'a build cut half way is not used'
release "$third" || fail 'the first deploy of this gate takes away the release to go back to'

fifth=$(commit fifth)
echo "$fifth" >"$STATE/broken"
exits 0 ask "prepare $fifth"
exits 1 ask "deploy $fifth"
live "$fourth" 'what does not come up is undone'
rm "$STATE/broken"
exits 0 ask "deploy $fifth"
built "$fifth" 2 'after a release that did not come up, another try builds it again'
live "$fifth" 'another try'

# CI ends its checks before the build: the deploy waits for it and does not build it twice.
sixth=$(commit sixth)
touch "$STATE/slow"
in_background "prepare $sixth"
until_there "$STATE/building"
in_background "deploy $sixth"
waiting=$!
/bin/sleep 1
live "$fifth" 'a deploy that waits for a build'
rm "$STATE/slow" "$STATE/building"
exits 0 wait "$waiting"
wait
live "$sixth" 'a deploy that waited'
built "$sixth" 1 'a deploy that waited'

# Two commits that did not pass their checks, one that did, and the next one, still being built.
red=$(commit red)
redder=$(commit redder)
seventh=$(commit seventh)
for sha in "$red" "$redder" "$seventh"; do exits 0 ask "prepare $sha"; done
eighth=$(commit eighth)
touch "$STATE/slow"
in_background "prepare $eighth"
until_there "$STATE/building"
in_time() { SSH_ORIGINAL_COMMAND="$1" timeout 20 bash "$root/gate" >"$root/out" 2>&1 </dev/null; }
exits 0 in_time "deploy $seventh"
live "$seventh" 'what is ready does not wait for the build of another commit'
release "$sixth" || fail 'the release that was live until now is gone'
release "$eighth" || fail 'the release being built is gone'
release "$red" || release "$redder" && fail 'what never was live, and is behind, stays'
release "$third" && fail 'it keeps more than three releases that were live'
rm "$STATE/slow" "$STATE/building"
wait
exits 0 ask "deploy $eighth"
built "$eighth" 1 'a deploy of what was being built'

ninth=$(commit ninth)
touch "$STATE/no-room"
exits 1 ask "prepare $ninth"
rm "$STATE/no-room"
built "$ninth" 0 'files that did not come out whole are not built'
exits 0 ask "prepare $ninth"

# CI hangs up while a release does not come up: it is undone all the same.
echo "$ninth" >"$STATE/broken"
starts=$(wc -l <"$STATE/starts")
touch "$STATE/thinks"
{ SSH_ORIGINAL_COMMAND="deploy $ninth" bash "$root/gate" 2>&1 </dev/null || true; } |
  for _ in $(seq 100); do [ "$(wc -l <"$STATE/starts")" = "$starts" ] || break; /bin/sleep 0.05; done
rm "$STATE/thinks"
live "$eighth" 'a release that does not come up after CI hung up'
rm "$STATE/broken"

exits 1 flock "$root/lock/trama-fetch.lock" env SSH_ORIGINAL_COMMAND="deploy $ninth" bash "$root/gate" </dev/null
grep -q 'another fetch is still running' "$root/log" || fail 'a fetch that waits does not say why'
live "$eighth" 'a fetch that waits'

git -C "$root/origin" switch -q -c other && outside=$(commit outside)
# The server knows this commit, and it is not on main.
git -C "$root/opt/trama/repo" fetch -q origin other
for request in "prepare $outside" "deploy $outside" "prepare ${ninth:0:12}" "prepare $ninth; id" "build $ninth" 'prepare' 'bash' ''; do
  exits 126 ask "$request"
done
live "$eighth" 'a request that is refused'
echo 'the gate does what it says'
