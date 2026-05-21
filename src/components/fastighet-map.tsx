"use client";

import { useEffect, useRef } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";

type Props = {
  center?: [number, number];
  zoom?: number;
  geojson?: GeoJSON.Feature | GeoJSON.FeatureCollection | null;
  height?: string;
};

export function FastighetMap({
  center = [15.5, 62.5],
  zoom = 4,
  geojson,
  height = "420px",
}: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = new maplibregl.Map({
      container: containerRef.current,
      style: "https://tiles.openfreemap.org/styles/positron",
      center,
      zoom,
      attributionControl: { compact: true },
    });

    map.addControl(new maplibregl.NavigationControl(), "top-right");

    map.on("load", () => {
      if (geojson) {
        map.addSource("fastighet", { type: "geojson", data: geojson });
        map.addLayer({
          id: "fastighet-fill",
          type: "fill",
          source: "fastighet",
          paint: {
            "fill-color": "#1d4ed8",
            "fill-opacity": 0.18,
          },
        });
        map.addLayer({
          id: "fastighet-line",
          type: "line",
          source: "fastighet",
          paint: {
            "line-color": "#1d4ed8",
            "line-width": 2,
          },
        });
      }
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [center, zoom, geojson]);

  return (
    <div
      ref={containerRef}
      className="w-full overflow-hidden rounded-lg border"
      style={{ height }}
      aria-label="Karta"
    />
  );
}
