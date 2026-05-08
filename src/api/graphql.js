import { PIM_GRAPHQL_URL, PIM_API_KEY } from "../config.js";
import { buildQuery } from "./queries.js";

function buildUrl() {
  if (!PIM_GRAPHQL_URL) return "";

  let baseUrl = PIM_GRAPHQL_URL;
  if (import.meta.env.DEV) {
    try {
      const u = new URL(PIM_GRAPHQL_URL);
      baseUrl = "/pim-proxy" + u.pathname + u.search;
    } catch {}
  }

  if (!PIM_API_KEY) return baseUrl;
  const sep = baseUrl.includes("?") ? "&" : "?";
  return baseUrl + sep + "apikey=" + encodeURIComponent(PIM_API_KEY);
}

export async function gqlFetch(query, variables = {}) {
  if (!PIM_GRAPHQL_URL) {
    throw new Error(
      "VITE_PIM_GRAPHQL_URL no esta definido. Copia .env.example a .env y rellena los valores.",
    );
  }
  if (!PIM_API_KEY) {
    throw new Error(
      "VITE_PIM_API_KEY no esta definido. Anyadelo a tu archivo .env y reinicia el servidor de Vite.",
    );
  }

  const url = buildUrl();

  if (import.meta.env.DEV) {
    console.groupCollapsed("[PIM] POST", url);
    console.log("query:", query.trim());
    console.log("variables:", variables);
    console.groupEnd();
  }

  let res;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: PIM_API_KEY,
      },
      body: JSON.stringify({ query, variables }),
    });
  } catch (networkErr) {
    throw new Error(
      "No se ha podido conectar con el PIM (" +
        networkErr.message +
        "). Comprueba que el dev server esta arrancado y el endpoint es accesible.",
    );
  }

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    const snippet = body ? " - " + body.slice(0, 200) : "";
    if (res.status === 403 || res.status === 401) {
      throw new Error(
        "HTTP " +
          res.status +
          ": la apikey ha sido rechazada. Verifica VITE_PIM_API_KEY y los permisos del endpoint en Datahub > Security." +
          snippet,
      );
    }
    throw new Error("HTTP " + res.status + " " + res.statusText + snippet);
  }

  const json = await res.json();

  if (import.meta.env.DEV) {
    console.log("[PIM] response", json);
  }

  if (json.errors && json.errors.length) {
    const msg = json.errors.map((e) => e.message).join(" | ");
    throw new Error("GraphQL error: " + msg);
  }
  if (!json.data) {
    throw new Error(
      'La respuesta del PIM no contiene "data". Revisa la consola (F12) para ver el JSON crudo y verifica permisos del endpoint Datahub.',
    );
  }
  return json.data;
}

export async function fetchCategory(categoryKey) {
  const query = buildQuery(categoryKey);
  const data = await gqlFetch(query);
  const edges = data?.getProductoListing?.edges ?? [];
  return edges.map((e) => ({ ...e.node, _category: categoryKey }));
}
