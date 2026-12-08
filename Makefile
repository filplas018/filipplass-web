# DX zástupci – lokální vývoj běží v Dockeru (docker-compose.yml + docker-compose.override.yml)
# za lokální forpsi-proxy. Přehled: make help
SHELL := /bin/sh
.DEFAULT_GOAL := help

COMPOSE := docker compose
# Hodnota z .env (make ho nenačítá celý – .env může obsahovat znaky, které make neumí)
env = $(shell sed -n 's/^$(1)=//p' .env 2>/dev/null | tail -n 1)

.PHONY: help
help: ## Tento přehled
	@awk 'BEGIN { FS = ":.*## " } /^[a-z-]+:.*## / { printf "  make %-16s %s\n", $$1, $$2 }' $(MAKEFILE_LIST)

.env:
	@echo "Chybí .env – vytvořte ho: cp .env.example .env (a upravte hesla)" >&2
	@exit 1

# Síť projektu <slug>_edge (docker-compose.yml); lokální Caddy z forpsi-proxy se k ní připojí
# (README – Rychlý start)
.PHONY: edge-net
edge-net: .env
	@docker network inspect $(call env,PROJECT_SLUG)_edge > /dev/null 2>&1 || docker network create $(call env,PROJECT_SLUG)_edge

.PHONY: up
up: .env edge-net ## Lokální prostředí: build, start, stav Directusu z cms/, výchozí obsah
	$(COMPOSE) up -d --build --wait --wait-timeout 300
	$(MAKE) cms-push
	$(MAKE) cms-seed
	@echo
	@echo "Web:   https://$(call env,SITE_DOMAIN)"
	@echo "CMS:   https://cms.$(call env,SITE_DOMAIN)"
	@echo "Maily: https://mail.$(call env,SITE_DOMAIN)"
	@echo "(Caddy blok pro forpsi-proxy/Caddyfile.local: make caddy-snippet)"

.PHONY: down
down: ## Zastavení lokálního prostředí (data ve volumes zůstávají)
	$(COMPOSE) down

.PHONY: logs
logs: ## Logy všech služeb (Ctrl+C ukončí)
	$(COMPOSE) logs -f --tail 100

.PHONY: test
test: test-frontend ## Všechny testy (coverage gate 100 %)

.PHONY: test-frontend
test-frontend: edge-net ## Frontend: lint, typecheck, Vitest s coverage (v kontejneru frontendu)
	$(COMPOSE) run --rm --no-deps --build frontend sh -c "npm run lint && npm run typecheck && npm test"

.PHONY: e2e
e2e: edge-net ## E2E Playwright proti produkčním image za Caddy (docker-compose.e2e.yml)
	sh scripts/e2e.sh

.PHONY: types
types: types-cms ## Přegenerování TypeScript typů (frontend/src/generated/)

.PHONY: types-cms
types-cms: edge-net ## (vyžaduje běžící Directus – make up)
	$(COMPOSE) run --rm --no-deps \
		-e DIRECTUS_URL=http://$(call env,PROJECT_SLUG)_directus:8055 \
		-e DIRECTUS_TOKEN=$(call env,DIRECTUS_ADMIN_TOKEN) \
		frontend npm run types:cms

.PHONY: cms-pull
cms-pull: ## Stav Directusu (schéma, role, oprávnění, Flows) → cms/directus-config
	$(COMPOSE) exec -T directus directus-sync pull

.PHONY: cms-push
cms-push: ## cms/directus-config → lokální Directus (+ tokeny servisních uživatelů)
	$(COMPOSE) exec -T directus directus-sync push
	$(COMPOSE) exec -T directus node /directus/access/deploy-token.mjs
	$(COMPOSE) exec -T directus node /directus/access/web-reader.mjs

.PHONY: cms-seed
cms-seed: ## Výchozí obsah a fotky z cms/seed do prázdného Directusu (existující obsah nepřepíše)
	$(COMPOSE) exec -T directus node /directus/seed/seed.mjs

.PHONY: caddy-snippet
caddy-snippet: .env ## Caddy blok pro forpsi-proxy vyplněný z .env
	@sh deploy/render-caddy-snippet.sh

.PHONY: github-settings
github-settings: ## Nastavení GitHub repa (auto-merge, ruleset main s povinnými kontrolami)
	@sh scripts/github-settings.sh
