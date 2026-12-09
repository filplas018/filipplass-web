// Výchozí obsah webu filipplass.cz (cms/seed/seed.mjs ho nahraje do prázdného Directusu). Po prvním
// nahrání se obsah mění už jen v administraci – tento soubor se pak nepoužije. Výjimkou jsou SEO pole
// (stránky, služby, Nastavení webu) a popisy obrázků: prázdná nebo s textem z outdatedSeo seed doplní při každém běhu.
// "@klíč" = obrázek cms/seed/images/<klíč>.(jpg|svg), seed ho nahraje a nahradí ID souboru.
// "#locations:<název>" / "#pages:<adresa>" = ID už vytvořené provozovny / stránky (vazba M2O).
// Kolekce se vytváří v pořadí tohoto souboru – odkazovaná kolekce musí být výš.

// Kontakt pro formuláře a strukturovaná data (bez provozovny s adresou)
const HQ = "#locations:Filip Plass";

const PHONE = "+420 773 030 015";
const EMAIL = "filipplass@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/filip-plass-5167b0241/";

// Fakturační a povinné údaje podle ARES (IČO 17384451, živnostenský rejstřík, neplátce DPH)
const BILLING = {
  name: "Filip Plass",
  street: "Rumburských hrdinů 821, Arnultovice",
  city: "473 01 Nový Bor",
  ico: "17384451",
};

const LEGAL_TEXT =
  `${BILLING.name} · ${BILLING.street}, ${BILLING.city} · IČO: ${BILLING.ico} · Neplátce DPH · ` +
  "Fyzická osoba zapsaná v živnostenském rejstříku";

// Blok stránky: { collection: "block_…", item: { pole bloku } }
const block = (collection, item) => ({ collection, item });

// Název a popis obrázků v Knihovně souborů Directusu (klíč = soubor v cms/seed/images bez přípony)
export const images = {
  logo: { title: "Logo Filip Plass", description: "Logo Filip Plass – software na míru" },
  "logo-inverted": { title: "Logo Filip Plass (světlé)", description: "Světlé logo Filip Plass pro tmavé pozadí" },
  "hero-home": {
    title: "Notebook se zdrojovým kódem na pracovním stole",
    description: "Notebook s otevřeným zdrojovým kódem na bílém pracovním stole u okna",
  },
  "hero-services": {
    title: "Notebook a káva na dřevěném stole",
    description: "Notebook, šálek kávy, tužky a lepicí papírky na světlém dřevěném stole – pohled shora",
  },
  "hero-about": {
    title: "Zdrojový kód na tmavé obrazovce",
    description: "Detail zdrojového kódu aplikace ve Flutteru na tmavé obrazovce editoru",
  },
  "hero-contact": {
    title: "Ještěd při západu slunce",
    description: "Silueta Ještědu nad Libercem při západu slunce s oranžovými mraky",
  },
  "location-liberec": {
    title: "Ještěd v mracích",
    description: "Vrchol Ještědu s vysílačem v mracích nad lesy u Liberce",
  },
  "about-desk": {
    title: "Pracovní stůl s monitorem v tmavé místnosti",
    description: "Výškově nastavitelný pracovní stůl s monitorem, klávesnicí a rostlinou v tmavé místnosti",
  },
  "custom-workspace": {
    title: "Notebook se zdrojovým kódem a zápisník",
    description: "Notebook se zdrojovým kódem, zápisník, telefon a hrnek na dřevěném stole",
  },
  "feature-workspace": {
    title: "Notebook na dřevěném stole",
    description: "Notebook, reproduktor a rostlina v květináči na světlém dřevěném stole u bílé zdi",
  },
  embedded: {
    title: "Raspberry Pi",
    description: "Jednodeskový počítač Raspberry Pi na tmavém stole",
  },
  "tile-small-business": {
    title: "Výloha malého obchodu",
    description: "Výloha obchodu se svítidly a jízdní kolo zaparkované před vchodem",
  },
  "tile-companies": {
    title: "Regály ve skladu",
    description: "Dlouhá ulička mezi vysokými regály s krabicemi ve velkém skladu",
  },
  "tile-cooperation": {
    title: "Plánovací diář a káva",
    description: "Otevřený měsíční plánovací diář a hrnek kávy na bílém stole",
  },
  "project-vrttech": {
    title: "Vrtná souprava v noci",
    description: "Osvětlená vrtná souprava při práci v noci na okraji lesa",
  },
  "project-isgetera": {
    title: "Topografická mapa s vrstevnicemi",
    description: "Výřez topografické mapy s vrstevnicemi a výškovými kótami",
  },
  "project-javim": {
    title: "Web JAVIM – elektro materiál",
    description: "Úvodní stránka webu JAVIM s nabídkou elektro materiálu v Tyršově ulici",
  },
  "project-coufal": {
    title: "Web Truhlářství Coufal – kuchyně a nábytek na míru",
    description: "Úvodní stránka webu Truhlářství Coufal s fotkou kuchyně na míru",
  },
  "service-apps": {
    title: "Aplikace s grafy na notebooku",
    description: "Notebook s webovou aplikací – přehled čísel a sloupcové grafy",
  },
  "service-digitalization": {
    title: "Hromady papírových dokumentů",
    description: "Vysoké stohy papírových dokumentů a složek v kanceláři",
  },
  "service-automation": {
    title: "Průmyslový robot ve výrobě",
    description: "Modré robotické rameno na automatizované výrobní lince v továrně",
  },
  "service-design": {
    title: "Návrh webu tužkou na papíře",
    description: "Červená tužka na čtverečkovaném papíře s ručně kreslenými návrhy obrazovek webu",
  },
  "service-integration": {
    title: "Síťové kabely v patch panelu",
    description: "Detail síťových kabelů zapojených do očíslovaného patch panelu",
  },
  "service-gis": {
    title: "Letecký pohled na pole a cesty",
    description: "Letecký pohled na zemědělská pole rozdělená křižovatkou polních cest",
  },
  "service-support": {
    title: "Notebook a šálek kávy",
    description: "Notebook, šálek černé kávy, tužky a lepicí papírek na světlém dřevěném stole",
  },
};

// Krátké SEO popisy stránek z dřívějšího seedu: seed je nahradí aktuálními stejně jako prázdné pole
export const outdatedSeo = [
  "Aplikace na míru, digitalizace, automatizace, webové stránky, integrace a provoz – služby Filipa Plasse.",
  "Bc. Filip Plass – softwarový vývojář z Liberce: zkušenosti, vzdělání a technologie.",
  "Kontakt na Filipa Plasse – softwarového vývojáře z Liberce. Telefon, e-mail a formulář.",
  "Postřehy z vývoje softwaru, digitalizace a automatizace.",
  "Jak zpracovávám osobní údaje z kontaktního formuláře.",
];

export const singletons = {
  site_settings: {
    site_name: "Filip Plass",
    tagline: "Software na míru · digitalizace · automatizace",
    logo: "@logo",
    logo_inverted: "@logo-inverted",
    seo_description:
      "Filip Plass – softwarový vývojář z Liberce. Řešení na míru na cokoli: aplikace, digitalizace a automatizace firemních procesů, geodata i webové stránky pro malé i velké projekty.",
    og_image: "@hero-home",
    header_cta_label: "Napište mi",
    header_cta_url: "/kontakt#formular",
    footer_text: "Software na míru na cokoli – digitalizace, automatizace, aplikace i weby pro malé i velké projekty.",
    legal_text: LEGAL_TEXT,
    privacy_page: "#pages:/ochrana-osobnich-udaju",
    service_cta_label: "Mám zájem",
    service_highlights_title: "Co zahrnuje",
    service_other_eyebrow: "Další služby",
    service_other_title: "Mohlo by se vám hodit",
    service_form_eyebrow: "Co dál?",
    service_form_title: "Napište mi",
    service_form_text: "Popište, co potřebujete – stačí pár vět. Ozvu se vám a domluvíme další postup.",
    service_form_location: HQ,
  },
};

export const collections = {
  locations: [
    {
      sort: 1,
      name: "Filip Plass",
      street: null,
      city: "Liberec",
      map_url: null,
      phone: PHONE,
      email: EMAIL,
      opening_hours: [],
      note: "Pracuji na dálku po celé republice, osobně se rád potkám v Liberci a okolí.",
      cta_title: null,
      cta_text: null,
      cta_label: null,
      cta_url: null,
    },
  ],

  services: [
    {
      sort: 1,
      status: "published",
      title: "Aplikace na míru",
      slug: "aplikace-na-miru",
      icon: "code",
      summary: "Interní systémy, evidence zakázek, CRM a ERP – přesně podle toho, jak vaše firma pracuje.",
      image: "@service-apps",
      intro:
        "Krabicový software umí spoustu věcí, které nepotřebujete, a zrovna tu jednu důležitou ne. Aplikace na míru dělá přesně to, co vaše firma potřebuje.",
      content: [
        "## Co můžu postavit",
        "",
        "- systém pro řízení zakázek od poptávky po fakturaci,",
        "- evidenci zákazníků, kontaktů a obchodních případů (CRM),",
        "- plánování lidí, strojů a termínů s kalendářem a mapou,",
        "- sklad, dokumenty, fotogalerie a schvalování,",
        "- klientský portál, přes který zákazníci sledují stav své zakázky.",
        "",
        "## Jak takovou aplikaci stavím",
        "",
        "Aplikace běží v prohlížeči – na počítači, tabletu i telefonu, bez instalace. Každý uživatel vidí a smí " +
          "jen to, co mu dovolí jeho role. Vyvíjím po etapách: první použitelná verze je brzy a další funkce " +
          "přidáváme podle toho, co se v provozu ukáže jako potřebné.",
      ].join("\n"),
      highlights: [
        { text: "Webová aplikace pro počítač, tablet i telefon" },
        { text: "Role a oprávnění pro každého uživatele" },
        { text: "Vývoj po etapách s průběžnými ukázkami" },
      ],
      seo_description: "Vývoj aplikací na míru: interní systémy, evidence zakázek, CRM a ERP pro malé i větší firmy.",
    },
    {
      sort: 2,
      status: "published",
      title: "Digitalizace",
      slug: "digitalizace",
      icon: "trending-up",
      summary: "Papíry, tabulky v Excelu a přepisování údajů nahradím přehlednou aplikací.",
      image: "@service-digitalization",
      intro:
        "Když se stejné údaje přepisují z papíru do Excelu a z Excelu do e-mailu, ztrácí se čas i přehled. Digitalizace dá všechno na jedno místo.",
      content: [
        "## Typické situace",
        "",
        "- formuláře a protokoly se vyplňují ručně a pak přepisují,",
        "- přehled o zakázkách je ve sdílené tabulce, kterou umí jen jeden člověk,",
        "- dokumenty a fotky jsou roztroušené v e-mailech a na discích,",
        "- technické zprávy a smlouvy se pokaždé skládají ručně ve Wordu.",
        "",
        "## Jak postupuji",
        "",
        "Nejdřív projdeme, jak dnes práce skutečně probíhá a kde se zdržuje. Pak navrhnu aplikaci, do které " +
          "se údaje zadají jednou – a dokumenty jako zprávy nebo protokoly z nich vzniknou samy, třeba ve formátu " +
          "Word nebo PDF. Stávající data z tabulek do nové aplikace převedu.",
      ].join("\n"),
      highlights: [
        { text: "Rozbor toho, jak dnes práce probíhá" },
        { text: "Převod dat z tabulek a papírů" },
        { text: "Dokumenty generované z údajů v aplikaci" },
      ],
      seo_description: "Digitalizace firemních procesů: z papírů a Excelu do přehledné aplikace s generováním dokumentů.",
    },
    {
      sort: 3,
      status: "published",
      title: "Automatizace",
      slug: "automatizace",
      icon: "settings",
      summary: "Opakující se práci, připomínky a hlídání termínů za vás udělá počítač.",
      image: "@service-automation",
      intro: "Spoustu rutinní práce zvládne počítač sám – spolehlivě, včas a bez únavy.",
      content: [
        "## Co se dá automatizovat",
        "",
        "- upozornění e-mailem nebo v aplikaci, když se blíží termín nebo končí platnost,",
        "- denní připomínky lidem, kteří ještě něco nevyplnili,",
        "- pravidelné přehledy a exporty, které dnes někdo ručně skládá,",
        "- přenos dat mezi systémy, které spolu samy nemluví,",
        "- zpracování souborů a dokumentů ve velkém.",
        "",
        "## Malé i velké automatizace",
        "",
        "Někdy stačí skript, který jednou týdně ušetří hodinu práce. Jindy je automatizace součástí celého " +
          "systému – plánovač hlídá termíny techniky a správcům sám posílá upozornění.",
      ].join("\n"),
      highlights: [
        { text: "Upozornění a připomínky e-mailem i v aplikaci" },
        { text: "Pravidelné přehledy a exporty" },
        { text: "Přenos dat mezi systémy" },
      ],
      seo_description: "Automatizace rutinní práce: upozornění, připomínky, přehledy, exporty a přenos dat mezi systémy.",
    },
    {
      sort: 4,
      status: "published",
      title: "Webové stránky",
      slug: "webove-stranky",
      icon: "pen-tool",
      summary: "Rychlý a bezpečný web, jehož obsah si spravujete sami v přehledné administraci.",
      image: "@service-design",
      intro:
        "Web, který dobře vypadá na telefonu, rychle se načítá a kvůli změně textu nemusíte nikomu volat.",
      content: [
        "## Co dostanete",
        "",
        "- web s vlastním vzhledem v barvách vaší firmy,",
        "- administraci, ve které měníte texty, fotky, stránky, menu i články,",
        "- kontaktní formulář s ochranou proti spamu, poptávky chodí do vaší schránky,",
        "- základy SEO: popisky stránek, mapu webu a strukturovaná data pro vyhledávače,",
        "- cookie lištu a stránku o ochraně osobních údajů.",
        "",
        "## Provoz",
        "",
        "Web běží na serveru v České republice, každý den se zálohuje a každá úprava kódu před nasazením projde " +
          "automatickými testy.",
      ].join("\n"),
      highlights: [
        { text: "Administrace pro správu obsahu" },
        { text: "Kontaktní formulář s ochranou proti spamu" },
        { text: "Hosting v ČR a denní zálohy" },
      ],
      seo_description: "Webové stránky s administrací obsahu, kontaktním formulářem, SEO a provozem v ČR.",
    },
    {
      sort: 5,
      status: "published",
      title: "Napojení a integrace",
      slug: "napojeni-a-integrace",
      icon: "handshake",
      summary: "Propojím aplikace, které už používáte, aby si údaje předávaly samy.",
      image: "@service-integration",
      intro: "Účetnictví, e-shop, CRM, mapy, e-maily – když si systémy předávají data samy, nikdo je nemusí přepisovat.",
      content: [
        "## Příklady",
        "",
        "- načtení dat z veřejných API – katastr nemovitostí, RÚIAN, mapové služby ČGS nebo AOPK – i z firemních systémů,",
        "- odesílání e-mailů a dokumentů přímo z aplikace,",
        "- synchronizace zákazníků nebo objednávek mezi dvěma systémy,",
        "- napojení nové aplikace na systém, který už ve firmě běží.",
        "",
        "## Na co dbám",
        "",
        "Integrace musí počítat s tím, že druhá strana občas nefunguje. Chyby proto aplikace zachytí, " +
          "zopakuje nebo na ně upozorní – data se neztratí potichu.",
      ].join("\n"),
      highlights: [
        { text: "Napojení na API a stávající systémy" },
        { text: "Odesílání e-mailů a dokumentů" },
        { text: "Ošetření výpadků druhé strany" },
      ],
      seo_description: "Napojení a integrace systémů: API, synchronizace dat a propojení se stávajícím softwarem.",
    },
    {
      sort: 6,
      status: "published",
      title: "Mapy a geodata",
      slug: "mapy-a-geodata",
      icon: "map",
      summary: "Katastr, výškopis, geologie a další veřejná geodata – načtená a vyhodnocená automaticky.",
      image: "@service-gis",
      intro:
        "Místo ručního proklikávání mapových portálů načte aplikace údaje o pozemku sama – z katastru, výškopisu, " +
        "geologických a vodohospodářských map – a rovnou z nich spočítá, co potřebujete.",
      content: [
        "## S jakými daty pracuji",
        "",
        "- katastr nemovitostí přes KN API ČÚZK a hranice parcel z RÚIAN,",
        "- digitální model reliéfu DMR5G – nadmořská výška, sklon a směr spádu terénu,",
        "- mapové služby ArcGIS REST: AOPK (geomorfologie, chráněná území, Natura 2000), ČGS (hydrogeologické " +
          "rajony, sesuvy, poddolovaná území, vrty Geofondu), ISVS-VODA a VÚV TGM (záplavová území, CHOPAV, " +
          "odběry podzemních vod, povodí a toky z DIBAVOD),",
        "- klimatická data ERA5-Land z Copernicus Climate Data Store a návrhové srážky podle ČSN 75 9010 a PERUN,",
        "- prostorové dotazy v PostgreSQL s PostGIS a mapy v prohlížeči (Leaflet, OpenStreetMap).",
        "",
        "## Co z nich může vzniknout",
        "",
        "Rešerše pozemku na jedno kliknutí, kontrola střetů s ochrannými pásmy na celé ploše parcely, výpočty " +
          "podle norem nebo hotový dokument – posudek, zpráva či protokol ve Wordu a PDF.",
        "",
        "## Data, kterým se dá věřit",
        "",
        "Veřejné služby občas neodpoví. Aplikace se proto pokusí znovu, a když údaj nezíská, žádnou hodnotu si " +
          "nevymyslí – místo ní jasně označí, co je potřeba doplnit ručně.",
      ].join("\n"),
      highlights: [
        { text: "Katastr, RÚIAN a výškopis DMR5G" },
        { text: "Mapové služby ČGS, AOPK a VÚV TGM" },
        { text: "Prostorové výpočty v PostGIS" },
      ],
      seo_description:
        "Aplikace nad veřejnými geodaty: katastr (KN API ČÚZK, RÚIAN), výškopis DMR5G, mapové služby ArcGIS ČGS, AOPK a VÚV TGM, PostGIS.",
    },
    {
      sort: 7,
      status: "published",
      title: "Provoz a podpora",
      slug: "provoz-a-podpora",
      icon: "shield-check",
      summary: "Po předání se postarám o server, zálohy, aktualizace i další rozvoj.",
      image: "@service-support",
      intro: "Aplikace předáním nekončí. Aby fungovala i za rok, potřebuje aktualizace, zálohy a občas úpravu.",
      content: [
        "## Co zajistím",
        "",
        "- provoz na serveru v České republice,",
        "- denní zálohy databáze i souborů mimo server a pravidelnou kontrolu obnovy,",
        "- bezpečnostní aktualizace knihoven a systému,",
        "- drobné úpravy a další rozvoj podle potřeb provozu.",
        "",
        "## Spolupráce na delší dobu",
        "",
        "Většina aplikací se po spuštění dál vyvíjí – přibývají uživatelé, funkce i data. Rád zůstanu " +
          "u projektu a budu ho rozvíjet s vámi.",
      ].join("\n"),
      highlights: [
        { text: "Server v ČR a denní zálohy" },
        { text: "Bezpečnostní aktualizace" },
        { text: "Úpravy a další rozvoj" },
      ],
      seo_description: "Provoz a podpora aplikací a webů: server v ČR, zálohy, aktualizace a další rozvoj.",
    },
  ],

  pages: [
    {
      sort: 1,
      status: "published",
      title: "Úvod",
      permalink: "/",
      seo_title: "Software na míru, digitalizace a automatizace",
      seo_description:
        "Filip Plass, softwarový vývojář z Liberce: aplikace na míru, digitalizace a automatizace firemních " +
        "procesů, napojení systémů, geodata i webové stránky.",
      seo_image: "@hero-home",
      blocks: [
        block("block_hero", {
          title: "Software na míru, který vám ušetří čas",
          text:
            "Jsem programátor a postavím řešení na míru úplně na cokoli – od malého nástroje po systém pro celou " +
            "firmu. Navrhnu, naprogramuji a postarám se o provoz.",
          image: "@hero-home",
          size: "full",
          buttons: [
            { label: "Co umím", url: "/sluzby", variant: "primary" },
            { label: "Reference", url: "/reference", variant: "outline" },
          ],
        }),
        block("block_stats", {
          eyebrow: "Kdo jsem",
          title: "Jeden vývojář od zadání po provoz",
          text:
            "Jmenuji se Filip Plass a jsem softwarový vývojář z Liberce. Vyvíjím interní aplikace, CRM a ERP " +
            "systémy, aplikace nad mapovými daty i webové stránky. Se mnou mluvíte přímo s tím, kdo vaše řešení " +
            "programuje.",
          button_label: "Více o mně",
          button_url: "/o-mne",
          stats: [
            { value: "4 roky", label: "profesionální praxe ve vývoji softwaru – od CRM a ERP po interní systémy" },
            { value: "A–Z", label: "návrh, vývoj, nasazení i provoz v jedněch rukou" },
            { value: "TUL", label: "Bc. z aplikované informatiky, teď navazující studium softwarového inženýrství" },
            { value: "CZ", label: "weby provozuji na vlastním serveru v Česku s denní zálohou" },
          ],
        }),
        block("block_services", {
          eyebrow: "Co dělám",
          title: "Služby",
          text: "Nejčastější oblasti, se kterými pomáhám. Nenajdete tu svou? Nevadí – udělám i cokoli jiného.",
          background: "white",
        }),
        block("block_feature_band", {
          eyebrow: "Cokoli na míru",
          title: "Nejsem omezený nabídkou ani technologií",
          text:
            "Jsem programátor, takže vám postavím jakékoli řešení na míru – na cokoli a pro jakýkoli obor. " +
            "Služby výše jsou jen nejčastější příklady. Popište mi, co potřebujete vyřešit, technologii vyberu já.",
          image: "@embedded",
          points: [
            { text: "Webové, desktopové i mobilní aplikace" },
            { text: "Automatizace a skripty, které ušetří rutinu" },
            { text: "Napojení libovolných systémů a API" },
            { text: "Zpracování dat, dokumentů a map" },
            { text: "Software pro zařízení a elektroniku (Raspberry Pi, Arduino)" },
            { text: "…a cokoli dalšího, co vás napadne" },
          ],
        }),
        block("block_tiles", {
          eyebrow: "Malé i velké projekty",
          title: "Jednoduchý nástroj i celý systém",
          text: "Rozsah přizpůsobím tomu, co opravdu potřebujete.",
          variant: "cards",
          background: "white",
          tiles: [
            {
              sort: 1,
              title: "Malé projekty",
              text: "Web pro živnostníka, formulář, export nebo skript, který každý týden ušetří hodiny práce.",
              image: "@tile-small-business",
            },
            {
              sort: 2,
              title: "Velké projekty",
              text: "Interní systém pro celou firmu – zakázky, role, dokumenty, finance i sklad.",
              image: "@tile-companies",
            },
            {
              sort: 3,
              title: "Dlouhodobá spolupráce",
              text: "Provoz, zálohy a další rozvoj podle toho, jak vaše firma roste.",
              image: "@tile-cooperation",
            },
          ],
        }),
        block("block_image_text", {
          eyebrow: "Reference",
          title: "Systém pro řízení zakázek na vrty a studny",
          text:
            "Pro firmu VRT-TECH jsem vyvinul aplikaci, která vede zakázky od poptávky po fakturaci – s mapou, " +
            "plánováním vrtací techniky, technickými zprávami, fotkami a skladem.",
          image: "@project-vrttech",
          image_position: "left",
          background: "surface",
          button_label: "Všechny reference",
          button_url: "/reference",
        }),
        block("block_cta", {
          title: "Máte ve firmě něco, co by šlo dělat rychleji?",
          text: "Napište mi pár vět o tom, co vás zdržuje. Ozvu se a probereme, jak to vyřešit.",
          button_label: "Napsat zprávu",
          button_url: "/kontakt#formular",
        }),
      ],
    },
    {
      sort: 2,
      status: "published",
      title: "Služby",
      permalink: "/sluzby",
      seo_title: "Služby – aplikace, digitalizace, automatizace a weby",
      seo_description:
        "Aplikace na míru, digitalizace, automatizace, webové stránky, napojení systémů, geodata a provoz – " +
        "služby Filipa Plasse od konzultace po podporu.",
      seo_image: "@hero-services",
      blocks: [
        block("block_hero", {
          title: "Služby",
          text: "Od první konzultace po provoz hotového řešení.",
          image: "@hero-services",
          size: "page",
          buttons: [{ label: "Napsat zprávu", url: "#formular", variant: "primary" }],
        }),
        block("block_image_text", {
          eyebrow: "Co nabízím",
          title: "Řešení na míru místo kompromisů",
          text:
            "Krabicový software často umí moc věcí, které nepotřebujete, a zrovna tu jednu důležitou ne. " +
            "Aplikaci na míru postavím podle toho, jak vaše firma skutečně pracuje – a když se způsob práce " +
            "změní, upravím ji. A nejsem omezený na služby z tohoto přehledu: jako programátor udělám řešení " +
            "na míru úplně na cokoli, od webové aplikace po software pro zařízení a elektroniku.",
          image: "@custom-workspace",
          image_position: "right",
          background: "white",
          button_label: null,
          button_url: null,
        }),
        block("block_services", { eyebrow: "Přehled", title: "Čemu se věnuji", text: null, background: "white" }),
        block("block_feature_band", {
          eyebrow: "Proč se mnou",
          title: "Spolehlivě a bez zbytečností",
          text: "Píšu software, který se dá dlouhodobě udržovat a rozvíjet.",
          image: "@feature-workspace",
          points: [
            { text: "Mluvíte přímo s vývojářem, bez prostředníků" },
            { text: "Práce po etapách – výsledek vidíte průběžně" },
            { text: "Automatické testy a zálohy jako standard" },
            { text: "Provoz na serveru v České republice" },
            { text: "Srozumitelné vysvětlení bez technického žargonu" },
            { text: "Podpora a další rozvoj i po předání" },
          ],
        }),
        block("block_steps", {
          eyebrow: "Jak to probíhá",
          title: "Tři kroky k hotovému řešení",
          text: "Víte, co vás čeká a kolik to bude stát – ještě než začneme.",
          steps: [
            {
              title: "Konzultace",
              text: "Probereme, co vás zdržuje a čeho chcete dosáhnout. Navrhnu řešení a odhadnu cenu.",
            },
            {
              title: "Vývoj po etapách",
              text: "Pracuji po menších celcích. Každý hned vyzkoušíte a řeknete, co upravit.",
            },
            {
              title: "Předání a provoz",
              text: "Nasadím, zaškolím a postarám se o zálohy, aktualizace i další rozvoj.",
            },
          ],
        }),
        block("block_faq", {
          eyebrow: "Máte otázku?",
          title: "Časté dotazy",
          items: [
            {
              question: "Uděláte i něco, co v přehledu služeb není?",
              answer:
                "Ano, cokoli. Jsem programátor a služby na webu jsou jen nejčastější příklady. Postavím webovou, desktopovou " +
                "i mobilní aplikaci, automatizaci, napojení na jakýkoli systém nebo software pro zařízení – stačí popsat, co potřebujete.",
            },
            {
              question: "Děláte i malé zakázky?",
              answer: "Ano. I malý nástroj nebo automatizace jedné úlohy dokáže ušetřit spoustu času – velikost projektu nehraje roli.",
            },
            {
              question: "Kolik to bude stát?",
              answer:
                "Záleží na rozsahu. Po úvodní konzultaci připravím odhad; větší projekty dělím na etapy a každou naceňuji předem.",
            },
            {
              question: "Umíte navázat na systém, který už používáme?",
              answer:
                "Ano. Stávající systém můžu napojit na novou aplikaci, rozšířit ho nebo postupně nahradit – podle toho, co dává smysl.",
            },
            {
              question: "Pracujete i na dálku?",
              answer: "Ano, spolupráci i schůzky zvládneme online. Osobně se rád potkám v Liberci a okolí.",
            },
          ],
        }),
        block("block_form", {
          location: HQ,
          anchor: "formular",
          eyebrow: "Co dál?",
          title: "Napište mi",
          text: singletons.site_settings.service_form_text,
        }),
      ],
    },
    {
      sort: 3,
      status: "published",
      title: "Reference",
      permalink: "/reference",
      seo_title: "Reference – realizované projekty",
      seo_description:
        "Reference Filipa Plasse: systém pro řízení zakázek VRT-TECH, generátor hydrogeologických posudků nad veřejnými geodaty a weby JAVIM a Truhlářství Coufal.",
      seo_image: "@project-vrttech",
      blocks: [
        block("block_hero", {
          title: "Reference",
          text: "Výběr projektů, na kterých jsem pracoval – od webů pro řemeslníky po interní systém pro celou firmu.",
          image: "@project-isgetera",
          size: "page",
          buttons: [],
        }),
        block("block_image_text", {
          eyebrow: "Interní systém · velký projekt",
          title: "VRT-TECH – řízení zakázek na vrty a studny",
          text:
            "Webová aplikace, ve které firma vede zakázky na geotermální vrty a vrtané studny od poptávky po předání. " +
            "Každá zakázka má workflow od terénní prohlídky po závěrečnou zprávu, místo na mapě, plán vrtací " +
            "techniky, technické zprávy a tlakové zkoušky s exportem do Wordu, dokumenty, fotogalerie, faktury " +
            "a sklad. Práva rolí nastavuje správce a aplikace sama připomíná termíny i technické kontroly souprav. " +
            "Postaveno na Djangu, Reactu a PostgreSQL.",
          image: "@project-vrttech",
          image_position: "left",
          background: "white",
          button_label: null,
          button_url: null,
        }),
        block("block_image_text", {
          eyebrow: "Webová aplikace · geodata",
          title: "Generátor hydrogeologických posudků",
          text:
            "Aplikace pro hydrogeologickou firmu, která z čísla parcely sestaví posudek pro vsakování srážkových vod " +
            "nebo vypouštění předčištěných odpadních vod. Sama načte údaje z katastru (KN API ČÚZK, RÚIAN), " +
            "výškopisu DMR5G a mapových služeb ArcGIS (ČGS, AOPK, ISVS-VODA, VÚV TGM), klimatická data ERA5-Land " +
            "a návrhové srážky ČSN 75 9010 a PERUN, spočítá vsakovací zařízení podle normy a vygeneruje posudek " +
            "ve Wordu a PDF. Postaveno na Djangu, Reactu a PostgreSQL s PostGIS.",
          image: "@project-isgetera",
          image_position: "right",
          background: "surface",
          button_label: null,
          button_url: null,
        }),
        block("block_image_text", {
          eyebrow: "Web · elektro firma",
          title: "JAVIM – elektro firma a prodejna z Hlinska",
          text:
            "Web firmy, která dělá elektroinstalace, revize a rozvaděče a provozuje prodejnu elektra. Obsah si " +
            "firma spravuje sama v administraci – stránky skládá z bloků, přidává aktuality a bannery. Poptávky " +
            "z webu ukládá vlastní backend a posílá je e-mailem.",
          image: "@project-javim",
          image_position: "left",
          background: "white",
          button_label: "Prohlédnout web",
          button_url: "https://ja-vim.com",
        }),
        block("block_image_text", {
          eyebrow: "Web · truhlářství",
          title: "Truhlářství Coufal – kuchyně a nábytek na míru",
          text:
            "Nový web pro truhláře z Včelákova u Hlinska, který nahradil starou prezentaci. Ukazuje, co truhlářství " +
            "vyrábí, galerii realizací a formulář pro nezávaznou poptávku. Texty i fotky si majitel mění sám " +
            "v administraci.",
          image: "@project-coufal",
          image_position: "right",
          background: "surface",
          button_label: "Prohlédnout web",
          button_url: "https://coufal.filipplass.cz",
        }),
        block("block_cta", {
          title: "Chcete podobné řešení?",
          text: "Napište mi, co potřebujete. Rád vám ukážu, jak by to mohlo fungovat u vás.",
          button_label: "Napsat zprávu",
          button_url: "/kontakt#formular",
        }),
      ],
    },
    {
      sort: 4,
      status: "published",
      title: "O mně",
      permalink: "/o-mne",
      seo_title: "O mně – softwarový vývojář z Liberce",
      seo_description:
        "Bc. Filip Plass – softwarový vývojář z Liberce. Zkušenosti z vývoje firemních aplikací, vzdělání " +
        "a technologie, se kterými pracuji.",
      seo_image: "@hero-about",
      blocks: [
        block("block_hero", {
          title: "O mně",
          text: "Jsem Filip Plass, softwarový vývojář z Liberce. Stavím aplikace, které firmám šetří čas.",
          image: "@hero-about",
          size: "page",
          buttons: [],
        }),
        block("block_image_text", {
          eyebrow: "Kdo jsem",
          title: "Vývojář, který rozumí provozu",
          text:
            "Software vyvíjím profesionálně od roku 2022 – od firemního CRM a ERP přes webové stránky až po " +
            "interní aplikace ve výrobní firmě a aplikaci, která z katastru, výškopisu a geologických map sestaví " +
            "odborný posudek. Nejvíc mě baví najít místo, kde se ve firmě ztrácí čas, a nahradit ho aplikací, " +
            "která práci udělá za lidi. Tři roky jsem učil programování děti a mládež, takže umím technické věci " +
            "vysvětlit srozumitelně i lidem mimo IT.",
          image: "@about-desk",
          image_position: "left",
          background: "white",
          button_label: "Profil na LinkedInu",
          button_url: LINKEDIN,
        }),
        block("block_text", {
          eyebrow: "Praxe",
          title: "Zkušenosti",
          text: [
            "- **Knorr-Bremse** · od 2025 – fullstack programátor, vývoj interních aplikací",
            "- **Evento** · 2023–2024 – frontend developer, tvorba webových stránek a komponent",
            "- **Effectix** · 2022–2023 – junior softwarový vývojář, vývoj firemního CRM a ERP",
            "- **Algorithmics Česko** · 2021–2024 – lektor, výuka programovacího jazyka Python",
          ].join("\n"),
          layout: "split",
          background: "surface",
        }),
        block("block_text", {
          eyebrow: "Studium",
          title: "Vzdělání",
          text: [
            "- **Technická univerzita v Liberci**, Fakulta mechatroniky, informatiky a mezioborových studií · od 2026 – " +
              "navazující magisterské studium, Softwarové inženýrství",
            "- **Technická univerzita v Liberci**, Fakulta mechatroniky, informatiky a mezioborových studií · 2022–2026 – " +
              "Bc., Aplikovaná informatika",
            "- **SPŠSE a VOŠ Liberec** · 2018–2022 – maturita, Informační technologie",
          ].join("\n"),
          layout: "split",
          background: "white",
        }),
        block("block_text", {
          eyebrow: "Nástroje",
          title: "Technologie",
          text: [
            "- **Web a aplikace:** TypeScript, JavaScript, React, Next.js, Svelte, Tailwind CSS",
            "- **Backend:** Python (Django, FastAPI), C# a .NET (MAUI, WPF), Java",
            "- **Databáze:** PostgreSQL, Microsoft SQL Server",
            "- **Provoz:** Docker, Linux, Git, CI/CD",
            "- **Geodata a mapy:** PostGIS, ArcGIS REST služby, KN API ČÚZK, RÚIAN, DMR5G, Copernicus ERA5-Land, Leaflet",
            "- **Dokumenty:** generování Wordu a PDF ze šablon (docxtpl, python-docx, LibreOffice)",
            "- **Embedded:** C, C++, Raspberry Pi, Arduino, Yocto",
            "",
            "Domluvím se česky, anglicky a německy.",
          ].join("\n"),
          layout: "split",
          background: "surface",
        }),
        block("block_cta", {
          title: "Pojďme se domluvit",
          text: "Napište mi, s čím potřebujete pomoct, a probereme to.",
          button_label: "Napsat zprávu",
          button_url: "/kontakt#formular",
        }),
      ],
    },
    {
      sort: 5,
      status: "published",
      title: "Kontakt",
      permalink: "/kontakt",
      seo_title: "Kontakt – napište nebo zavolejte",
      seo_description:
        "Kontakt na Filipa Plasse – softwarového vývojáře z Liberce. Telefon, e-mail a formulář; pracuji na " +
        "dálku po celé ČR.",
      seo_image: "@hero-contact",
      blocks: [
        block("block_hero", {
          title: "Kontakt",
          text: "Napište mi nebo zavolejte – rád proberu, s čím potřebujete pomoct.",
          image: "@hero-contact",
          size: "page",
          buttons: [],
        }),
        block("block_contacts", {
          eyebrow: null,
          title: "S kým budete mluvit",
          text: null,
          background: "white",
          // Bez fotky – siluetu nahradí fotka nahraná v bloku
          contacts: [
            { sort: 1, name: "Bc. Filip Plass", position: "Softwarový vývojář", phone: PHONE, email: EMAIL, silhouette: "male" },
          ],
        }),
        block("block_text", {
          eyebrow: "Fakturace",
          title: "Fakturační údaje",
          text: [
            `**${BILLING.name}**  `,
            `${BILLING.street}  `,
            BILLING.city,
            "",
            `IČO: ${BILLING.ico}  `,
            "Neplátce DPH  ",
            "Fyzická osoba zapsaná v živnostenském rejstříku",
          ].join("\n"),
          layout: "split",
          background: "surface",
        }),
        block("block_image_text", {
          eyebrow: "Liberec",
          title: "Z Liberce pro celou republiku",
          text:
            "Pracuji z Liberce pod Ještědem. Spolupráci i schůzky zvládneme online odkudkoli, osobně se rád " +
            "potkám v Liberci a okolí.",
          image: "@location-liberec",
          image_position: "right",
          background: "white",
          button_label: "Najdete mě i na LinkedInu",
          button_url: LINKEDIN,
        }),
        block("block_form", {
          location: HQ,
          anchor: "formular",
          eyebrow: "Formulář",
          title: "Napište mi",
          text: "Popište, co potřebujete – stačí pár vět.",
        }),
      ],
    },
    {
      sort: 6,
      status: "published",
      title: "Blog",
      permalink: "/blog",
      seo_title: "Blog o vývoji softwaru a digitalizaci",
      seo_description:
        "Blog Filipa Plasse: postřehy z vývoje softwaru, digitalizace a automatizace firemních procesů, " +
        "geodata a weby.",
      seo_image: "@feature-workspace",
      blocks: [
        block("block_hero", {
          title: "Blog",
          text: "Postřehy z vývoje softwaru, digitalizace a automatizace.",
          image: null,
          size: "compact",
          buttons: [],
        }),
        block("block_articles", { eyebrow: null, title: null, limit: null, empty_text: "Zatím tu nejsou žádné články." }),
      ],
    },
    {
      sort: 7,
      status: "published",
      title: "Ochrana osobních údajů",
      permalink: "/ochrana-osobnich-udaju",
      seo_title: "Ochrana osobních údajů",
      seo_description:
        "Jak Filip Plass zpracovává osobní údaje z kontaktního formuláře: účel, právní základ, doba uložení " +
        "a vaše práva.",
      seo_image: "@hero-home",
      blocks: [
        block("block_text", {
          eyebrow: null,
          title: null,
          layout: "stacked",
          background: "white",
          text: [
            `Správcem osobních údajů je **${BILLING.name}**, IČO ${BILLING.ico}, se sídlem ${BILLING.street}, ` +
              `${BILLING.city} (e-mail [${EMAIL}](mailto:${EMAIL})).`,
            "",
            "## Jaké údaje zpracovávám a proč",
            "",
            "Když mi pošlete zprávu přes formulář, zpracovávám jméno, e-mail, telefon a text zprávy. " +
              "Údaje používám jen k tomu, abych vám odpověděl (jednání o smlouvě, čl. 6 odst. 1 písm. b) GDPR).",
            "",
            "## Jak dlouho",
            "",
            "Web zprávy z formuláře neukládá – rovnou je e-mailem předá do mé schránky. V ní zprávy uchovávám " +
              "po dobu nezbytnou k vyřízení dotazu, nejdéle 3 roky.",
            "",
            "## Kdo s údaji pracuje",
            "",
            "Zprávy z formuláře čtu jen já. Údaje neprodávám ani nepoužívám k marketingu. " +
              "Podle mých pokynů s nimi při provozu webu pracují tito zpracovatelé:",
            "",
            "- INTERNET CZ, a.s. (Forpsi) – server v České republice, na kterém web běží,",
            "- Brevo (Francie) – doručení zprávy z formuláře e-mailem,",
            "- Cloudflare, Inc. – úložiště záloh webu a ochrana formulářů proti spamu (viz níže),",
            "- Google Ireland Limited – e-mailová schránka (Gmail), do které zprávy přicházejí.",
            "",
            "## Vaše práva",
            "",
            "Máte právo na přístup k údajům, jejich opravu nebo výmaz, omezení zpracování a vznést námitku. " +
              "Stížnost můžete podat u Úřadu pro ochranu osobních údajů (www.uoou.cz).",
            "",
            "## Ochrana formulářů proti spamu",
            "",
            "Formuláře chráním službou Cloudflare Turnstile (Cloudflare, Inc.). Když začnete formulář " +
              "vyplňovat, načte se z jejích serverů skript, který z údajů o prohlížeči a IP adresy ověří, že " +
              "zprávu neposílá robot. Cloudflare tyto údaje zpracovává jako můj zpracovatel jen k rozpoznání " +
              "robotů, nepoužívá je k profilování ani reklamě (jako samostatný správce je využívá ke zlepšování " +
              "rozpoznávání robotů). Právním základem je můj oprávněný zájem na ochraně před spamem (čl. 6 " +
              "odst. 1 písm. f) GDPR); data jsou nezbytná pro bezpečnost formuláře, proto se na ně neptám v cookie " +
              "liště. Cloudflare je certifikovaný v rámci EU-US Data Privacy Framework. Podrobnosti: " +
              "[Turnstile Privacy Addendum](https://www.cloudflare.com/turnstile-privacy-policy/).",
          ].join("\n"),
        }),
      ],
    },
  ],

  menu_items: [
    { sort: 1, menu: "header", visible: true, label: "Služby", page: "#pages:/sluzby", url: null },
    { sort: 2, menu: "header", visible: true, label: "Reference", page: "#pages:/reference", url: null },
    { sort: 3, menu: "header", visible: true, label: "O mně", page: "#pages:/o-mne", url: null },
    { sort: 4, menu: "header", visible: true, label: "Kontakt", page: "#pages:/kontakt", url: null },
    { sort: 5, menu: "footer", visible: true, label: "Služby", page: "#pages:/sluzby", url: null },
    { sort: 6, menu: "footer", visible: true, label: "Reference", page: "#pages:/reference", url: null },
    { sort: 7, menu: "footer", visible: true, label: "O mně", page: "#pages:/o-mne", url: null },
    { sort: 8, menu: "footer", visible: true, label: "Blog", page: "#pages:/blog", url: null },
    { sort: 9, menu: "footer", visible: true, label: "Kontakt", page: "#pages:/kontakt", url: null },
    { sort: 10, menu: "footer", visible: true, label: "LinkedIn", page: null, url: LINKEDIN },
    { sort: 11, menu: "footer", visible: true, label: "Ochrana osobních údajů", page: "#pages:/ochrana-osobnich-udaju", url: null },
  ],

  articles: [
    {
      status: "published",
      title: "Co se dá o pozemku zjistit automaticky z veřejných dat",
      slug: "verejna-geodata-o-pozemku",
      published_at: "2026-12-07T09:00:00.000Z",
      perex:
        "Katastr, výškopis, geologie, záplavová území i srážky – v Česku je spousta veřejných geodat. Jak je aplikace " +
        "načte, propojí a co si s nimi musí pohlídat.",
      cover: "@service-gis",
      content: [
        "Pro hydrogeologickou firmu jsem vyvíjel aplikaci, která z čísla parcely sestaví odborný posudek. Většinu " +
          "podkladů, které by jinak někdo ručně hledal v mapových portálech, si načte sama z veřejných služeb. " +
          "Tady je přehled, odkud se data dají vzít.",
        "",
        "## Katastr a hranice parcely",
        "",
        "Výměru, druh pozemku, číslo listu vlastnictví a definiční bod parcely vrací **KN API ČÚZK** (potřebuje " +
          "přístupový klíč od ČÚZK). Přesnou hranici parcely nabízí prohlížecí služba **RÚIAN**. " +
          "Aplikace si ověří, že jde o stejné katastrální území a číslo parcely jako v katastru.",
        "",
        "## Výškopis DMR5G",
        "",
        "Digitální model reliéfu 5. generace je dostupný jako ArcGIS ImageServer. Z něj se dá zjistit nadmořská " +
          "výška v bodě a ze čtyř okolních výšek (20 m na sever, jih, východ a západ) i sklon a směr spádu terénu.",
        "",
        "## Geologie a ochrana přírody",
        "",
        "Mapové služby **České geologické služby** obsahují hydrogeologické rajony, sesuvy, důlní díla, poddolovaná " +
          "území, chráněná ložisková území i evidované vrty a studny. **AOPK ČR** nabízí geomorfologické členění " +
          "a chráněná území včetně Natury 2000 a památných stromů.",
        "",
        "## Voda",
        "",
        "Záplavová území, chráněné oblasti přirozené akumulace vod (CHOPAV) a evidované odběry podzemních vod jsou " +
          "ve službách **ISVS-VODA** a **VÚV TGM**. Povodí a vodní toky z databáze **DIBAVOD** se vyplatí mít " +
          "uložené přímo v databázi aplikace (PostGIS) – dotaz je pak okamžitý.",
        "",
        "## Klima a srážky",
        "",
        "Měsíční srážky, teploty a výpar pokrývá reanalýza **ERA5-Land** z Copernicus Climate Data Store. Návrhové " +
          "srážky pro dimenzování vsakování jsou v normě **ČSN 75 9010** (21 stanic) a v projektu **PERUN** ČHMÚ " +
          "(164 stanic).",
        "",
        "## Celá parcela, ne jeden bod",
        "",
        "Střety s ochrannými pásmy, záplavovým územím nebo chráněnými územími je potřeba ověřovat na celé ploše " +
          "pozemku, ne jen v jeho středu. Okruhy pro hledání studní a odběrů v okolí se měří od hranice parcely.",
        "",
        "## Když služba neodpoví",
        "",
        "Veřejné mapové služby občas vypadnou. Aplikace se pokusí znovu, a když údaj ani tak nezíská, nesmí si nic " +
          "domyslet ani napsat „nic nenalezeno“. Místo chybějící hodnoty dá do textu jasnou značku a upozorní " +
          "na ni – odpovědnost za výsledek tak zůstává u odborníka, který posudek podepisuje.",
      ].join("\n"),
    },
    {
      status: "published",
      title: "Jak stavím weby: obsah spravujete sami, o techniku se starám já",
      slug: "jak-stavim-weby",
      published_at: "2026-12-08T09:00:00.000Z",
      perex:
        "Na čem běží tento web i weby mých klientů – a proč kvůli změně textu nemusíte volat programátora.",
      cover: "@service-design",
      content: [
        "Tenhle web běží na stejném základu jako weby, které dělám pro klienty. Je postavený tak, aby obsah " +
          "spravoval majitel webu sám a technika fungovala bez starostí.",
        "",
        "## Obsah v administraci",
        "",
        "Texty, fotky, stránky, menu i články se mění v administraci Directusu. Stránky se skládají z bloků – " +
          "úvodní fotka, text, čísla, služby, fotodlaždice, kroky, časté dotazy nebo formulář. Novou stránku tak " +
          "založíte bez programátora.",
        "",
        "## Rychlý a bezpečný web",
        "",
        "Samotný web je postavený na Next.js. Stránky se posílají už vykreslené, takže se načítají rychle a dobře " +
          "jim rozumí vyhledávače. Formuláře chrání před spamem Cloudflare Turnstile a server posílá bezpečnostní " +
          "hlavičky, které brání třeba vložení webu do cizí stránky.",
        "",
        "## Testy a nasazení bez ruční práce",
        "",
        "Každá změna kódu projde automatickými testy – od jednotlivých komponent po proklikání celého webu " +
          "v prohlížeči. Teprve potom se sama nasadí na server v České republice.",
        "",
        "## Zálohy",
        "",
        "Databáze i nahrané fotky se každý den zálohují mimo server a obnova ze zálohy se pravidelně automaticky " +
          "zkouší. Když se něco pokazí, data jsou v bezpečí.",
      ].join("\n"),
    },
  ],
};
