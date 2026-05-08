const COMMON_FIELDS = `
  id
  modificationDate
  sku_es: sku(language: "es")
  sku_en: sku(language: "en")
  sku_fr: sku(language: "fr")
  ean_es: ean(language: "es")
  ean_en: ean(language: "en")
  ean_fr: ean(language: "fr")
  nombre_es: nombre(language: "es")
  nombre_en: nombre(language: "en")
  nombre_fr: nombre(language: "fr")
  slug_es: slug(language: "es")
  slug_en: slug(language: "en")
  slug_fr: slug(language: "fr")
  iva
  stock
  imagen { fullpath }
  galeria { image { fullpath } }
  descripcion_es: descripcion(language: "es")
  descripcion_en: descripcion(language: "en")
  descripcion_fr: descripcion(language: "fr")
  titulo_seo_es: titulo_seo(language: "es")
  titulo_seo_en: titulo_seo(language: "en")
  titulo_seo_fr: titulo_seo(language: "fr")
  descripcion_seo_es: descripcion_seo(language: "es")
  descripcion_seo_en: descripcion_seo(language: "en")
  descripcion_seo_fr: descripcion_seo(language: "fr")
`;

const SPECIFIC_FIELDS = {
  almacenamiento: `
    tipo_almacenamiento
    interface
    capacity
    writespeed
    readspeed
  `,
  ram: `
    ramtype
    capacity
    modules
    speed
    latency
    formfactor
  `,
  cpu: `
    socket
    cores
    threads
    baseclock
    boostclock
    tdp
    architecture
  `,
  placa_base: `
    socket
    chipset
    form_factor
    ramtype
    ramslots
    m2slots
  `,
  gpu: `
    chipset
    vram
    vramtype
    tdp
  `,
};

const CATEGORY_TIPO = {
  almacenamiento: "disco duro",
  ram: "memoria",
  cpu: "cpu",
  placa_base: "placa base",
  gpu: "grafica",
};

export function buildQuery(categoryKey) {
  const tipo = CATEGORY_TIPO[categoryKey];
  const specific = SPECIFIC_FIELDS[categoryKey] || "";

  const filter = `{\\"Tipo\\": \\"${tipo}\\"}`;

  return `
    query {
      getProductoListing(defaultLanguage: "es", filter: "${filter}") {
        edges {
          node {
            ${COMMON_FIELDS}
            ${specific}
          }
        }
      }
    }
  `;
}

export { CATEGORY_TIPO };
