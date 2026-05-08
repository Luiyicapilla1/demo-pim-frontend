import React from "react";

function specsFor(p) {
  const cat = p._category;
  const items = [];
  const push = (label, value) => {
    if (value !== null && value !== undefined && value !== "") {
      items.push([label, value]);
    }
  };

  switch (cat) {
    case "almacenamiento":
      push("Tipo", p.tipo_almacenamiento);
      push("Interfaz", p.interface);
      push("Capacidad", p.capacity);
      push("Lectura", p.readspeed);
      push("Escritura", p.writespeed);
      break;
    case "ram":
      push("Tipo", p.ramtype);
      push("Capacidad", p.capacity);
      push("Módulos", p.modules);
      push("Velocidad", p.speed);
      push("Latencia", p.latency);
      push("Form factor", p.formfactor);
      break;
    case "cpu":
      push("Socket", p.socket);
      push("Núcleos", p.cores);
      push("Hilos", p.threads);
      push("Base", p.baseclock);
      push("Boost", p.boostclock);
      push("TDP", p.tdp);
      push("Arquitectura", p.architecture);
      break;
    case "placa_base":
      push("Socket", p.socket);
      push("Chipset", p.chipset);
      push("Form factor", p.form_factor);
      push("RAM", p.ramtype);
      push("Slots RAM", p.ramslots);
      push("Slots M.2", p.m2slots);
      break;
    case "gpu":
      push("Chipset", p.chipset);
      push("VRAM", p.vram);
      push("Tipo VRAM", p.vramtype);
      push("TDP", p.tdp);
      break;
    default:
      break;
  }
  return items;
}

function localized(p, field, lang) {
  return p[`${field}_${lang}`] || p[`${field}_es`] || "";
}

function imageUrl(fullpath) {
  if (!fullpath) return null;
  if (/^https?:\/\//i.test(fullpath)) return fullpath;
  try {
    const url = new URL(import.meta.env.VITE_PIM_GRAPHQL_URL || "");
    return `${url.origin}${fullpath}`;
  } catch {
    return fullpath;
  }
}

const CHANGE_LABEL = {
  new: "NEW",
  updated: "MOD",
  removed: "RM",
};

export default function ProductCard({ product, language }) {
  const name = localized(product, "nombre", language) || `#${product.id}`;
  const sku = localized(product, "sku", language);
  const ean = localized(product, "ean", language);
  const desc = localized(product, "descripcion", language);

  const img = imageUrl(product.imagen?.fullpath);
  const specs = specsFor(product);

  const change = product._changeType;

  return (
    <article className={`item ${change ? `item-${change}` : ""}`}>
      {change && (
        <span
          className={`item-flag flag-${change}`}
          aria-label={CHANGE_LABEL[change]}
        >
          {CHANGE_LABEL[change]}
        </span>
      )}

      <div className="item-figure">
        {img ? (
          <img
            src={img}
            alt={name}
            loading="lazy"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <span className="item-figure-empty" aria-hidden="true">
            /* sin imagen */
          </span>
        )}
      </div>

      <div className="item-body">
        <p className="item-id">Ref. {product.id}</p>
        <h3 className="item-title" title={name}>
          {name}
        </h3>

        <dl className="item-codes">
          {sku && (
            <>
              <dt>SKU</dt>
              <dd>{sku}</dd>
            </>
          )}
          {ean && (
            <>
              <dt>EAN</dt>
              <dd>{ean}</dd>
            </>
          )}
        </dl>

        {specs.length > 0 && (
          <table className="item-specs">
            <tbody>
              {specs.map(([k, v]) => (
                <tr key={k}>
                  <th scope="row">{k}</th>
                  <td>{String(v)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {desc && <p className="item-desc">{desc}</p>}

        <footer className="item-foot">
          <span
            className={`stock ${Number(product.stock) > 0 ? "stock-in" : "stock-out"}`}
          >
            {Number(product.stock) > 0
              ? `${product.stock} en stock`
              : "Agotado"}
          </span>
          {product.iva !== null && product.iva !== undefined && (
            <span className="iva">IVA {product.iva}%</span>
          )}
        </footer>
      </div>
    </article>
  );
}
