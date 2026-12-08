#!/bin/sh
# Zkušební obnova zálohy na produkčním serveru – jednou týdně ji spouští GitHub Actions
# (.github/workflows/backup-restore-check.yml) přes SSH pod zámkem nasazení. Ručně z kořene projektu:
#
#   flock /tmp/forpsi-deploy.lock sh deploy/backup-restore-check.sh
#
# Postup:
#   1. udělá čerstvou plnou zálohu do R2 (backup-all.sh: dump DB, pak média) se známým razítkem –
#      obnovuje se právě tento dump
#   2. jednorázový kontejner backup stáhne dump z R2, obnoví ho do dočasné databáze
#      <slug>_restore_check v běžícím Postgresu a zkontroluje tabulky a soubory v záloze médií
#      (backup/backup-restore-check.sh); dočasnou databázi vždy smaže (trap)
#
# Každá chyba = nenulový kód a řádek ::error:: (anotace v GitHub Actions).
# COMPOSE_FILE (standardní proměnná docker compose) přepíše produkční compose – lokální zkouška.
set -eu

cd "$(dirname "$0")/.."
export COMPOSE_FILE="${COMPOSE_FILE:-docker-compose.yml:docker-compose.prod.yml}"

error() {
  echo "::error::$*"
}

step() {
  echo
  echo "==> $*"
}

step "Čerstvá záloha (databáze + média)"
# Razítko z kontejneru backup – stejné časové pásmo (TZ=Europe/Prague) jako naplánované zálohy
stamp="$(docker compose run --rm --no-deps -T --entrypoint date backup +%Y-%m-%d_%H-%M-%S)" || {
  error "Nepodařilo se spustit kontejner záloh (výpis výše)."
  exit 1
}
if ! printf '%s\n' "$stamp" | grep -Eqx '[0-9]{4}-[0-9]{2}-[0-9]{2}_[0-9]{2}-[0-9]{2}-[0-9]{2}'; then
  error "Neplatné razítko zálohy '$stamp'."
  exit 1
fi
if ! docker compose run --rm --no-deps -T -e BACKUP_STAMP="$stamp" --entrypoint backup-all.sh backup; then
  error "Čerstvá záloha $stamp selhala (výpis výše) – zkušební obnovu nelze provést a zálohy nefungují."
  exit 1
fi

step "Obnova zálohy $stamp do dočasné databáze a kontroly"
set -- -e RESTORE_CHECK_STAMP="$stamp"
if ! docker compose run --rm --no-deps -T "$@" --entrypoint backup-restore-check.sh backup; then
  error "Zkušební obnova zálohy $stamp selhala (důvod výše) – zálohu by nešlo obnovit celou."
  exit 1
fi

echo
echo "Zkušební obnova zálohy $stamp prošla."
