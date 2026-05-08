# Demo PIM Frontend

Demo en **React vanilla + Vite** que consume directamente el GraphQL del PIM
(Pimcore Datahub) y muestra los productos sincronizados, con detección
visual de cambios entre cargas (productos nuevos, actualizados y eliminados).

## Características

- 5 categorías: Almacenamiento, RAM, CPU, Placa Base y GPU
- Filtros: búsqueda por nombre/SKU/EAN, idioma (ES/EN/FR), solo con stock, solo cambios
- Botón **Refrescar** que vuelve a consultar el PIM y resalta:
  - Productos **nuevos** (verde)
  - Productos **actualizados** (compara `modificationDate`, ámbar)
  - Productos **eliminados** (rojo, queda atenuado hasta el siguiente refresh)
- Multi-idioma con un selector que cambia los campos `*_es / *_en / *_fr`
- Sin frameworks ni librerías UI: solo React + CSS plano (dark theme)

## Estructura

```
demo-pim-frontend/
├── index.html
├── package.json
├── vite.config.js
├── .env.example
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    ├── index.css
    ├── config.js                # categorías + idiomas + URL/API key
    ├── api/
    │   ├── queries.js           # constructor de queries GraphQL
    │   └── graphql.js           # cliente fetch con header X-API-Key
    ├── hooks/
    │   └── useProducts.js       # carga + diff con modificationDate
    └── components/
        ├── Header.jsx
        ├── CategoryTabs.jsx
        ├── Filters.jsx
        ├── ProductGrid.jsx
        └── ProductCard.jsx
```

## Puesta en marcha

```bash
cd demo-pim-frontend
cp .env.example .env
npm install
npm run dev
```

El navegador se abrirá automáticamente en `http://localhost:5173`.

## Variables de entorno

| Variable               | Descripción                                                                                                                            |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------------- |
| `VITE_PIM_GRAPHQL_URL` | URL del endpoint GraphQL del PIM (ej. `http://127.0.0.1:8080/pimcore-graphql-webservices/api`).                                        |
| `VITE_PIM_API_KEY`     | API key. Se envía como query param `?apikey=…` y también como header `apikey` (mismo nombre que usa el cliente PHP/Guzzle del plugin). |

> Vite expone solo las variables que empiezan por `VITE_` al bundle.

## Cómo se detectan los cambios

El hook `useProducts` mantiene un snapshot `{ id -> modificationDate }` de la
carga anterior en una `ref`. Cuando pulsas **Refrescar** vuelve a llamar al
GraphQL y, para cada producto:

1. Si el `id` no estaba en el snapshot → marca `_changeType = 'new'`.
2. Si el `modificationDate` ha cambiado → marca `_changeType = 'updated'`.
3. Los `id` que estaban antes y ya no aparecen suben el contador `removed`.

Las marcas se traducen en bordes coloreados, badge superior y animación
de glow durante 1,6s. Los contadores aparecen en la cabecera como pills.

## Cambiar de polling manual a automático

La demo está en modo manual (botón Refrescar). Si quieres polling
automático, edita `src/App.jsx` y añade:

```jsx
import { useEffect } from "react";

useEffect(() => {
  const id = setInterval(() => refresh({ silent: true }), 5000);
  return () => clearInterval(id);
}, [refresh]);
```

`silent: true` evita que el spinner global se active en cada tick.

## CORS y autenticación (cómo está resuelto)

El servidor built-in de PHP (`php -S`) **no devuelve cabeceras CORS**, así que un
fetch directo del navegador al PIM acaba bloqueado por el preflight. Para evitarlo,
el dev server de Vite tiene un **proxy** configurado en `vite.config.js`:

```
/pim-proxy/* → http://127.0.0.1:8080/*
```

En modo `npm run dev` el cliente JS hace `fetch('/pim-proxy/pimcore-graphql-webservices/api')`,
lo ve el dev server como mismo origen (sin CORS), y Vite reenvía la petición al PIM
server-to-server. El target del proxy se deduce automáticamente de `VITE_PIM_GRAPHQL_URL`.

La API key se envía de dos formas a la vez:

1. Como query param: `…?apikey=<KEY>`
2. Como header HTTP: `apikey: <KEY>` (mismo nombre que usa el cliente PHP/Guzzle del plugin)

> **Importante**: si cambias `vite.config.js` o `.env`, hay que **reiniciar `npm run dev`**.
> Vite carga la config al arrancar, no en caliente.

Para `npm run build` + `npm run preview` (sin proxy de Vite), tendrás que servir el front
desde el mismo dominio que el PIM o configurar CORS en el PIM. Para una demo local con
`npm run dev` esto no aplica.

### Si aun así ves errores

1. **403** después del proxy: la apikey está mal o no tiene permisos. Verifica
   `VITE_PIM_API_KEY` y los permisos en **Pimcore Admin → Datahub → tu endpoint → Security**.
2. **GraphQL error: Cannot query field …**: el nombre de un campo en la query no coincide
   con el de tu clase Producto. Edita `src/api/queries.js` (`SPECIFIC_FIELDS`).
3. **Datos vacíos**: el filtro `{"Tipo": "..."}` no encuentra productos. Comprueba que tu
   class Producto tiene un campo llamado exactamente `Tipo` con esos valores.
