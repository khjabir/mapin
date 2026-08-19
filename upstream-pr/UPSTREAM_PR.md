# Upstream PR — how to open it

## 1. Create the branch from upstream main

```bash
git clone https://github.com/AnmolSaini16/mapcn.git mapcn-upstream
cd mapcn-upstream
git checkout -b feat/border-worldviews
git apply /path/to/upstream-worldview.patch
git add -A
```

## 2. Commit

```
feat(map): add opt-in border worldview rendering (worldview="IN")

Adds a `worldview` prop to <Map> that selects how international
boundaries are rendered. The default is unchanged ("neutral" — CARTO
basemaps with OSM de facto borders). Passing worldview="IN" renders
India's official boundaries on free, keyless OpenFreeMap tiles.

- Add public/styles/india-{light,dark}.json, derived from the
  OpenFreeMap Positron/Dark Matter styles: dispute/claim boundary
  layers filtered via the OpenMapTiles disputed/claimed_by attributes,
  India-adjacent admin-2 tile lines hidden via adm0_l/adm0_r, and the
  official land boundary overlaid from a bundled GeoJSON
  (public/styles/india-boundary.json, derived from the CC-0
  datameet/maps composite dataset). Label zoom thresholds aligned to
  the CARTO defaults.
- Serve the world-countries dataset locally (public/data/world.geojson,
  Natural Earth 50m — removes the jsDelivr CDN dependency and upgrades
  from 110m) and add a matching India-worldview variant
  (world-in.geojson, exported as WORLD_GEOJSON_IN).
- Point use-world-data, analytics-map, analytics-card and
  uptime-monitor at the local dataset.
- Ship the new style/data assets via registry.json so shadcn CLI
  installs include them.
- Document the worldview option in the README and installation docs.
```

## 3. Push and open the PR

```bash
git push -u origin feat/border-worldviews
```

PR description — reference the issue number after you create the issue:

---

Closes #<issue-number>

## What

Adds an opt-in `worldview` prop to `<Map>` controlling how international
boundaries are rendered. **Default behavior is unchanged** — existing
users keep the CARTO basemaps and OSM de facto borders. Passing
`worldview="IN"` renders India's official boundaries (Survey of India
alignment: Jammu & Kashmir, Ladakh, Aksai Chin as part of India) on
free, keyless OpenFreeMap tiles.

## Why

Several countries mandate a specific boundary rendering for locally
published maps; India is the concrete case (see linked issue). Google,
Mapbox and MapTiler all expose worldview settings for this reason, but
none of those are keyless. This implementation keeps mapcn's
zero-config, no-API-key story intact.

## How

- Tiles cannot supply India's claim lines (Planetiler drops
  `boundary=claim` lines that aren't part of an admin relation), so the
  India styles hide the tiles' India-adjacent admin-2 borders
  (`adm0_l`/`adm0_r`) and dispute dashes, and overlay the complete
  official land boundary (~15,000 km, Sir Creek to Arunachal) from a
  bundled GeoJSON derived from the CC-0 datameet/maps composite
  dataset, styled identically to other national borders.
- Label zoom thresholds in the new styles are aligned to the CARTO
  defaults so visual density matches the existing basemaps.
- The world-countries dataset used by choropleth/analytics blocks moves
  from the jsDelivr CDN to a bundled file (upgraded 110m → 50m, which
  also adds small territories like Gaza), with a matching
  `WORLD_GEOJSON_IN` variant whose India/Pakistan/China shapes are
  consistent with the IN worldview (verified: zero overlaps between
  patched shapes and all neighbors).
- All new assets ship through `registry.json` (`registry:file`), so CLI
  installs keep working with no extra setup.

## Testing

- Docs examples and all blocks render unchanged with the default.
- `<Map worldview="IN" center={[76, 34.5]} zoom={5}>` shows the solid
  official boundary at all zooms, light and dark, with no dispute
  dashes and no double lines at the seams (verified at Kashmir,
  Arunachal, Kalapani, Sir Creek, and Sikkim).

## Licensing

- OpenFreeMap tiles: free, keyless, no usage limits (OSM data, ODbL).
- Boundary geometry: datameet/maps `india-composite` (CC-0).
- World dataset: Natural Earth (public domain).
