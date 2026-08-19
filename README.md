<h1 align="center">mapcn</h1>

<p align="center">
  Free & open-source, ready-to-use, customizable map components for React.<br/>
  Zero config. One command setup. Built on <a href="https://maplibre.org/">MapLibre GL</a>, styled with <a href="https://tailwindcss.com/">Tailwind</a>, works seamlessly with <a href="https://ui.shadcn.com/">shadcn/ui</a>.
</p>

<p align="center">
  <a href="https://mapcn.dev/docs">Get Started</a> ·
  <a href="https://mapcn.dev/docs/installation">Installation</a> ·
  <a href="https://mapcn.dev/docs/basic-map">Components</a>
</p>

<br />

<p align="center">
  <a href="https://vercel.com/oss">
    <img alt="Vercel OSS Program" src="https://vercel.com/oss/program-badge.svg" />
  </a>
</p>

<p align="center">
  <img src="public/banner.png" alt="mapcn banner" />
</p>

## Features

- 🎨 **Theme-aware** — Automatically adapts to light/dark mode
- 🎯 **Zero config** — Works out of the box with sensible defaults
- 📦 **shadcn/ui compatible** — Uses the same patterns and styling conventions
- 🗺️ **MapLibre GL powered** — Full access to MapLibre's powerful mapping capabilities
- 🧩 **Composable** — Build complex map UIs with simple, declarative components
- 📍 **Markers & Popups** — Rich marker system with popups, tooltips, and labels
- 🛤️ **Routes** — Draw routes and paths on your maps
- 🎮 **Controls** — Zoom, compass, locate, and fullscreen controls

## Basemap & Borders

By default, maps use free, keyless [OpenFreeMap](https://openfreemap.org/) tiles (OpenStreetMap data) with bundled styles (`public/styles/`) that render **India's official boundaries** — Jammu & Kashmir, Ladakh and Aksai Chin shown as part of India. No API key, no signup, no usage limits.

- **Neutral borders**: Pass `worldview="neutral"` on `<Map>` to use [CARTO Basemaps](https://docs.carto.com/faqs/carto-basemaps) with OSM's de facto borders instead. Note that CARTO's free tier is for [non-commercial use](https://carto.com/legal/bmap) only.
- **Custom tiles**: Use the `styles` prop with any MapLibre-compatible style URL (MapTiler, Stadia Maps, self-hosted, etc).
- **World datasets**: The bundled world-countries GeoJSON ships in two variants — `WORLD_GEOJSON` (India worldview, `public/data/world-in.geojson`, the default used everywhere) and `WORLD_GEOJSON_NEUTRAL` (de facto OSM view, `public/data/world.geojson`).

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - see the [LICENSE](LICENSE) file for details.
