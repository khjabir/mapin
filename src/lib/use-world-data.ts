"use client";

import { useEffect, useState } from "react";

// India worldview — the default world dataset.
export const WORLD_GEOJSON = "/data/world-in.geojson";

// Neutral (de facto OSM) variant.
export const WORLD_GEOJSON_NEUTRAL = "/data/world.geojson";

export interface WorldFeatureProperties {
  NAME_LONG: string;
}

export type WorldData = GeoJSON.FeatureCollection<
  GeoJSON.Geometry,
  WorldFeatureProperties
>;

export function useWorldData(url: string = WORLD_GEOJSON): WorldData | null {
  const [data, setData] = useState<WorldData | null>(null);

  useEffect(() => {
    let active = true;
    fetch(url)
      .then((res) => res.json() as Promise<WorldData>)
      .then((world) => {
        if (active) setData(world);
      });
    return () => {
      active = false;
    };
  }, [url]);

  return data;
}
