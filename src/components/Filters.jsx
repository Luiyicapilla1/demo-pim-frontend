import React from 'react';
import { LANGUAGES } from '../config.js';

export default function Filters({
  search,
  onSearchChange,
  language,
  onLanguageChange,
  onlyInStock,
  onOnlyInStockChange,
  onlyChanged,
  onOnlyChangedChange,
  total,
  visible,
}) {
  return (
    <section className="filterbar" aria-label="Filtros">
      <div className="field field-grow">
        <label htmlFor="search">Búsqueda</label>
        <input
          id="search"
          type="search"
          placeholder="nombre · sku · ean"
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="field">
        <label htmlFor="lang">Idioma</label>
        <select
          id="lang"
          value={language}
          onChange={(e) => onLanguageChange(e.target.value)}
        >
          {LANGUAGES.map((l) => (
            <option key={l.code} value={l.code}>
              {l.label}
            </option>
          ))}
        </select>
      </div>

      <div className="field field-checks">
        <label className="check">
          <input
            type="checkbox"
            checked={onlyInStock}
            onChange={(e) => onOnlyInStockChange(e.target.checked)}
          />
          <span>con stock</span>
        </label>
        <label className="check">
          <input
            type="checkbox"
            checked={onlyChanged}
            onChange={(e) => onOnlyChangedChange(e.target.checked)}
          />
          <span>solo cambios</span>
        </label>
      </div>

      <p className="result-count" aria-live="polite">
        <span className="num">{visible}</span>
        <span className="sep">/</span>
        <span className="total">{total}</span>
        <span className="unit">resultados</span>
      </p>
    </section>
  );
}
