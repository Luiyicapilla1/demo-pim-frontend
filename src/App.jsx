import React, { useMemo, useState } from "react";
import "./App.css";
import Header from "./components/Header.jsx";
import CategoryTabs from "./components/CategoryTabs.jsx";
import Filters from "./components/Filters.jsx";
import ProductGrid from "./components/ProductGrid.jsx";
import { CATEGORIES } from "./config.js";
import { useProducts } from "./hooks/useProducts.js";

export default function App() {
  const [category, setCategory] = useState(CATEGORIES[0].key);
  const [search, setSearch] = useState("");
  const [language, setLanguage] = useState("es");
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [onlyChanged, setOnlyChanged] = useState(false);

  const { products, loading, error, lastSync, stats, refresh } =
    useProducts(category);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();

    return products.filter((p) => {
      if (onlyInStock && !(Number(p.stock) > 0)) return false;
      if (onlyChanged && !p._changeType) return false;

      if (!q) return true;
      const haystack = [
        p[`nombre_${language}`],
        p[`sku_${language}`],
        p[`ean_${language}`],
        p[`descripcion_${language}`],
        p.nombre_es,
        p.sku_es,
        p.ean_es,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [products, search, language, onlyInStock, onlyChanged]);

  return (
    <div className="app">
      <Header
        lastSync={lastSync}
        stats={stats}
        loading={loading}
        onRefresh={() => refresh()}
      />

      <CategoryTabs active={category} onChange={setCategory} />

      <Filters
        search={search}
        onSearchChange={setSearch}
        language={language}
        onLanguageChange={setLanguage}
        onlyInStock={onlyInStock}
        onOnlyInStockChange={setOnlyInStock}
        onlyChanged={onlyChanged}
        onOnlyChangedChange={setOnlyChanged}
        total={products.length}
        visible={filtered.length}
      />

      <main className="main">
        <ProductGrid
          products={filtered}
          language={language}
          loading={loading}
          error={error}
        />
      </main>

      <footer className="app-footer">
        <p>
          <span>Demo PIM</span>
          <span className="sep">/</span>
          <span>React + Vite</span>
          <span className="sep">/</span>
          <span>GraphQL — Pimcore Datahub</span>
        </p>
        <p className="hint">
          Modifica un producto en Pimcore y pulsa <kbd>Sincronizar</kbd> para
          ver el diff aplicado.
        </p>
      </footer>
    </div>
  );
}
