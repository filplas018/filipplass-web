// Výchozí obsah webu do PRÁZDNÉHO Directusu: nahraje obrázky z cms/seed/images a vytvoří stránky
// (s bloky), menu i kolekce z content.mjs. Běží uvnitř kontejneru Directusu (Node, REST API):
//
//   make cms-seed  →  docker compose exec -T directus node /directus/seed/seed.mjs
//
// Volá ho i make up, scripts/e2e.sh a deploy/deploy.sh. Spouští se opakovaně, ale obsah zapíše jen
// jednou: když už existuje Nastavení webu (singleton site_settings), obsah nemění – úpravy klienta
// v administraci se tak nikdy nepřepíšou. Do té doby plní jen prázdné kolekce, takže běh přerušený
// v půlce jde bezpečně zopakovat. Schéma (kolekce, pole) musí být aplikované předem
// (directus-sync push).
//
// Výjimka: SEO pole (stránky, služby, Nastavení webu) a název a popis obrázků doplní při každém běhu,
// pokud jsou prázdná nebo obsahují text dřívějšího seedu (fillSeo). Vlastní text z administrace nepřepíše.
import { readdir, readFile } from "node:fs/promises";
import { extname } from "node:path";

import { collections, images, outdatedSeo, singletons } from "./content.mjs";

const DIRECTUS_URL = "http://127.0.0.1:8055";
const TOKEN = process.env.DIRECTUS_ADMIN_TOKEN;
const IMAGES_DIR = new URL("./images/", import.meta.url);
const MIME_TYPES = { ".jpg": "image/jpeg", ".svg": "image/svg+xml" };
// "#<kolekce>:<hodnota>" v obsahu = ID položky už vytvořené kolekce podle tohoto pole
const REFERENCE_KEYS = { locations: "name", pages: "permalink" };
const REFERENCE = new RegExp(`^#(${Object.keys(REFERENCE_KEYS).join("|")}):`);

if (!TOKEN) {
  console.error("Chybí DIRECTUS_ADMIN_TOKEN.");
  process.exit(1);
}

async function api(method, path, body) {
  const isForm = body instanceof FormData;
  const response = await fetch(`${DIRECTUS_URL}${path}`, {
    method,
    headers: {
      Authorization: `Bearer ${TOKEN}`,
      ...(body !== undefined && !isForm ? { "Content-Type": "application/json" } : {}),
    },
    body: body === undefined ? undefined : isForm ? body : JSON.stringify(body),
  });
  const text = await response.text();
  if (!response.ok) {
    throw new Error(`${method} ${path} → HTTP ${response.status}: ${text}`);
  }
  return text ? JSON.parse(text).data : null;
}

const available = await readdir(IMAGES_DIR);

// Soubor obrázku "@klíč" v Directusu podle názvu nahraného souboru (null = v Knihovně souborů není)
async function findFile(key) {
  const fileName = available.find((name) => name.replace(/\.[^.]+$/, "") === key);
  if (!fileName) throw new Error(`Obrázek @${key} chybí v cms/seed/images/`);
  const [file] = await api(
    "GET",
    `/files?filter[filename_download][_eq]=${encodeURIComponent(fileName)}&fields=id,title,description&limit=1`,
  );
  return { fileName, file: file ?? null };
}

// --- SEO a popisy obrázků: doplní prázdná pole i v už naplněném Directusu -------------------------
// Pole s vlastní hodnotou z administrace zůstane; prázdné (i vymazané) nebo s textem dřívějšího seedu
// (outdatedSeo) dostane hodnotu z content.mjs.
const SEO_FIELDS = {
  pages: { key: "permalink", fields: ["seo_title", "seo_description", "seo_image"] },
  services: { key: "slug", fields: ["seo_description"] },
};
const SEO_SINGLETON_FIELDS = { site_settings: ["seo_description", "og_image"] };
const isEmpty = (value) => value == null || value === "";
const isReplaceable = (value) => isEmpty(value) || outdatedSeo.includes(value);

// Hodnota z content.mjs: "@klíč" → ID souboru (undefined, když soubor v Directusu není)
async function seoValue(value) {
  if (typeof value !== "string" || !value.startsWith("@")) return value;
  return (await findFile(value.slice(1))).file?.id;
}

async function fillEmpty(path, current, wanted, fields, label) {
  const patch = {};
  for (const field of fields) {
    if (!isReplaceable(current[field])) continue;
    const value = await seoValue(wanted[field]);
    if (!isEmpty(value)) patch[field] = value;
  }
  if (Object.keys(patch).length === 0) return;
  await api("PATCH", path, patch);
  console.log(`${label}: doplněno ${Object.keys(patch).join(", ")}`);
}

async function fillSeo() {
  for (const [key, meta] of Object.entries(images)) {
    const { fileName, file } = await findFile(key);
    if (!file) continue;
    // Starší seed dával souboru název podle klíče – ten se nahradí popisným
    const current = { ...file, title: file.title === key ? null : file.title };
    await fillEmpty(`/files/${file.id}`, current, meta, ["title", "description"], `obrázek ${fileName}`);
  }
  for (const [collection, { key, fields }] of Object.entries(SEO_FIELDS)) {
    const existing = await api("GET", `/items/${collection}?fields=id,${key},${fields.join(",")}&limit=-1`);
    for (const wanted of collections[collection]) {
      const current = existing.find((item) => item[key] === wanted[key]);
      if (current) {
        await fillEmpty(`/items/${collection}/${current.id}`, current, wanted, fields, `${collection} ${wanted[key]}`);
      }
    }
  }
  for (const [collection, fields] of Object.entries(SEO_SINGLETON_FIELDS)) {
    const current = await api("GET", `/items/${collection}?fields=${fields.join(",")}`);
    await fillEmpty(`/items/${collection}`, current, singletons[collection], fields, collection);
  }
}

// Prázdný singleton vrací Directus jako { id: null }. Nastavení webu se zapisuje až nakonec, takže
// jeho existence = seed jednou doběhl a dál už se obsah nezapisuje (ani do kolekcí, které klient vyprázdnil).
const settings = await api("GET", "/items/site_settings?fields=id");
if (settings?.id != null) {
  console.log("Obsah webu už v Directusu je – seed jen doplní prázdná SEO pole a popisy obrázků.");
  await fillSeo();
  process.exit(0);
}

// Kolekce, ve které už něco je, se přeskočí: opakované spuštění po chybě v půlce pokračuje tam, kde
// skončilo (bez duplicit a bez pádu na unikátních adresách), a web nasazený ze starší šablony
// (např. s vlastními články) dostane jen to, co mu chybí.
const pending = {};
for (const [collection, items] of Object.entries(collections)) {
  const [existing] = await api("GET", `/items/${collection}?fields=id&limit=1`);
  if (existing) {
    console.log(`${collection}: už obsahuje položky – přeskočeno`);
  } else {
    pending[collection] = items;
  }
}

// --- Obrázky ("@klíč" → ID souboru) -------------------------------------------------------------
const referenced = new Set();
JSON.stringify({ singletons, pending }, (_key, value) => {
  if (typeof value === "string" && value.startsWith("@")) referenced.add(value.slice(1));
  return value;
});

const imageFiles = new Map();
for (const key of [...referenced].sort()) {
  // Soubor nahraný předchozím (nedokončeným) během se použije znovu
  const { fileName, file: uploaded } = await findFile(key);
  if (uploaded) {
    imageFiles.set(key, uploaded.id);
    continue;
  }
  const form = new FormData();
  form.append("title", images[key]?.title ?? key);
  if (images[key]?.description) form.append("description", images[key].description);
  const type = MIME_TYPES[extname(fileName)];
  form.append("file", new Blob([await readFile(new URL(fileName, IMAGES_DIR))], { type }), fileName);
  const file = await api("POST", "/files", form);
  imageFiles.set(key, file.id);
  console.log(`obrázek ${fileName}`);
}

// --- Odkazy na obrázky a na položky ------------------------------------------------------------------
const createdIds = new Map(); // "pages:/kontakt" → 3

// Přeskočené kolekce: odkazy vedou na položky, které v nich už jsou
for (const [collection, key] of Object.entries(REFERENCE_KEYS)) {
  if (!(collection in pending)) {
    for (const item of await api("GET", `/items/${collection}?fields=id,${key}&limit=-1`)) {
      createdIds.set(`${collection}:${item[key]}`, item.id);
    }
  }
}

function resolve(value) {
  return JSON.parse(
    JSON.stringify(value, (_key, item) => {
      if (typeof item !== "string") return item;
      if (item.startsWith("@")) return imageFiles.get(item.slice(1));
      if (REFERENCE.test(item)) {
        const id = createdIds.get(item.slice(1));
        if (id !== undefined) return id;
        const collection = item.slice(1).split(":")[0];
        // Chyba v content.mjs (překlep, špatné pořadí) – kolekce se právě vytvořila bez té položky
        if (collection in pending) {
          throw new Error(`Odkaz ${item} nevede na žádnou vytvořenou položku (pořadí v content.mjs?)`);
        }
        // Položku v už existující kolekci klient smazal nebo přejmenoval – vazba zůstane prázdná
        console.warn(`Odkaz ${item} v Directusu nenalezen – vazba zůstane prázdná`);
        return null;
      }
      return item;
    }),
  );
}

// Bloky stránky dostanou pořadí (pages_blocks.sort) – bez něj je pořadí neurčené a úprava bloku
// v administraci by ho mohla přesunout jinam na stránce
function withBlockOrder(collection, items) {
  if (collection !== "pages") return items;
  return items.map((page) => ({ ...page, blocks: page.blocks?.map((block, index) => ({ ...block, sort: index + 1 })) }));
}

// --- Kolekce v pořadí z content.mjs (stránky po provozovnách, menu po stránkách) ------------------------
for (const [collection, items] of Object.entries(pending)) {
  const created = await api("POST", `/items/${collection}`, resolve(withBlockOrder(collection, items)));
  const key = REFERENCE_KEYS[collection];
  if (key) {
    for (const item of created) createdIds.set(`${collection}:${item[key]}`, item.id);
  }
  console.log(`${collection}: ${items.length} položek`);
}

// site_settings až nakonec – jeho existence značí dokončený seed (viz kontrola výše)
for (const [collection, item] of Object.entries(singletons)) {
  await api("PATCH", `/items/${collection}`, resolve(item));
  console.log(`${collection}: vyplněno`);
}
await fillSeo();
console.log("Seed hotový.");
