import React from 'react';
import ProductCard from './ProductCard.jsx';

export default function ProductGrid({ products, language, loading, error }) {
  if (error) {
    return (
      <div className="state state-error" role="alert">
        <p className="state-eyebrow">Error al consultar el PIM</p>
        <pre className="state-body">{error}</pre>
        <p className="state-hint">
          Revisa <code>VITE_PIM_GRAPHQL_URL</code> y <code>VITE_PIM_API_KEY</code> en
          tu archivo <code>.env</code>, y que el endpoint Datahub acepte el header <code>apikey</code>.
        </p>
      </div>
    );
  }

  if (loading && products.length === 0) {
    return (
      <div className="state state-loading" aria-busy="true">
        <p className="state-eyebrow">Consultando…</p>
        <p>Cargando productos desde el PIM</p>
      </div>
    );
  }

  if (!loading && products.length === 0) {
    return (
      <div className="state">
        <p className="state-eyebrow">Vacío</p>
        <p>No hay productos para mostrar con los filtros actuales.</p>
      </div>
    );
  }

  return (
    <div className="catalog">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} language={language} />
      ))}
    </div>
  );
}
