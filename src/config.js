export const PIM_GRAPHQL_URL = import.meta.env.VITE_PIM_GRAPHQL_URL || "";

export const PIM_API_KEY = import.meta.env.VITE_PIM_API_KEY || "";

export const LANGUAGES = [
  { code: "es", label: "Español" },
  { code: "en", label: "English" },
  { code: "fr", label: "Français" },
];

export const CATEGORIES = [
  {
    key: "almacenamiento",
    code: "AL",
    label: "Almacenamiento",
    filter: "disco duro",
  },
  { key: "ram", code: "RA", label: "Memoria", filter: "memoria" },
  { key: "cpu", code: "CP", label: "Procesadores", filter: "cpu" },
  { key: "placa_base", code: "PB", label: "Placas base", filter: "placa base" },
  { key: "gpu", code: "GP", label: "Graficas", filter: "grafica" },
];
