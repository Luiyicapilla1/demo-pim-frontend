import React from 'react';
import { CATEGORIES } from '../config.js';

export default function CategoryTabs({ active, onChange }) {
  return (
    <nav className="category-nav" aria-label="Secciones">
      <ol>
        {CATEGORIES.map((cat, i) => (
          <li key={cat.key}>
            <button
              className={`tab ${active === cat.key ? 'is-active' : ''}`}
              onClick={() => onChange(cat.key)}
              aria-current={active === cat.key ? 'page' : undefined}
            >
              <span className="tab-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="tab-code">{cat.code}</span>
              <span className="tab-label">{cat.label}</span>
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}
