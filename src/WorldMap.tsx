
import React, { useState } from "react";

import type { Country } from "./types/game";

import type {
  WorldMapData,
  CountryMapFeature,
  Position
} from "./types/map";

import {
  createMapEngine,
  selectCountry,
  zoomMap,
  setMapColorMode,
  getCountryMapColor,
  getSelectedCountry,
  type MapEngineState,
  type MapColorMode
} from "./engine/mapEngine";

interface WorldMapProps {
  mapData: WorldMapData;
  countries: Country[];
  onCountrySelect?: (country: Country) => void;
}

const WIDTH = 1000;
const HEIGHT = 500;

function project(
  position: Position,
  state: MapEngineState
): [number, number] {
  const [longitude, latitude] = position;
  const zoom = state.view.zoom;

  const x =
    ((longitude - state.view.center.longitude) / 360) *
      WIDTH * zoom +
    WIDTH / 2;

  const y =
    ((state.view.center.latitude - latitude) / 180) *
      HEIGHT * zoom +
    HEIGHT / 2;

  return [x, y];
}

function ringToPath(
  ring: Position[],
  state: MapEngineState
): string {
  return ring
    .map((position, index) => {
      const [x, y] = project(position, state);

      return `${index === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ") + " Z";
}

function featureToPath(
  feature: CountryMapFeature,
  state: MapEngineState
): string {
  const geometry = feature.geometry;

  if (geometry.type === "Polygon") {
    return geometry.coordinates
      .map(ring => ringToPath(ring, state))
      .join(" ");
  }

  return geometry.coordinates
    .flatMap(polygon =>
      polygon.map(ring => ringToPath(ring, state))
    )
    .join(" ");
}

export default function WorldMap({
  mapData,
  countries,
  onCountrySelect
}: WorldMapProps) {
  const [engine, setEngine] = useState<MapEngineState>(
    () => createMapEngine()
  );

  const selectedCountry = getSelectedCountry(
    engine,
    countries
  );

  function handleSelect(feature: CountryMapFeature) {
    const country = countries.find(
      item =>
        item.id === feature.properties.id ||
        item.id === feature.properties.isoCode
    );

    if (!country) return;

    setEngine(current =>
      selectCountry(current, country.id, countries)
    );

    onCountrySelect?.(country);
  }

  function changeMode(mode: MapColorMode) {
    setEngine(current =>
      setMapColorMode(current, mode)
    );
  }

  function renderCountry(feature: CountryMapFeature) {
    const country = countries.find(
      item =>
        item.id === feature.properties.id ||
        item.id === feature.properties.isoCode
    );

    const selected =
      engine.view.selectedCountryId === country?.id;

    const fill = country
      ? getCountryMapColor(country, engine.colorMode)
      : "#34445c";

    return (
      <path
        key={feature.properties.id}
        d={featureToPath(feature, engine)}
        fill={fill}
        stroke={selected ? "#f5c451" : "#8290a3"}
        strokeWidth={selected ? 1.8 : 0.6}
        vectorEffect="non-scaling-stroke"
        className="world-map-country"
        onClick={() => handleSelect(feature)}
        style={{
          cursor: country ? "pointer" : "default",
          transition: "fill 0.2s"
        }}
      >
        <title>{feature.properties.name}</title>
      </path>
    );
  }

  return (
    <section
      style={{
        background: "#111827",
        color: "#ffffff",
        padding: 16,
        borderRadius: 14,
        width: "100%"
      }}
    >
      <h2>WORLD DOMINION — WORLD MAP</h2>

      <div
        style={{
          display: "flex",
          gap: 8,
          flexWrap: "wrap",
          marginBottom: 12
        }}
      >
        <button
          onClick={() =>
            setEngine(current => zoomMap(current, "in"))
          }
        >
          +
        </button>

        <button
          onClick={() =>
            setEngine(current => zoomMap(current, "out"))
          }
        >
          −
        </button>

        <button onClick={() => changeMode("default")}>
          الوضع العادي
        </button>

        <button onClick={() => changeMode("stability")}>
          الاستقرار
        </button>

        <button onClick={() => changeMode("economy")}>
          الاقتصاد
        </button>

        <button onClick={() => changeMode("technology")}>
          التكنولوجيا
        </button>

        <button onClick={() => changeMode("happiness")}>
          السعادة
        </button>
      </div>

      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="img"
        aria-label="Interactive world map"
        style={{
          width: "100%",
          height: "auto",
          background: "#172b40",
          borderRadius: 10,
          display: "block"
        }}
      >
        {Array.from({ length: 7 }, (_, index) => (
          <line
            key={`longitude-${index}`}
            x1={(index + 1) * 125}
            y1={0}
            x2={(index + 1) * 125}
            y2={HEIGHT}
            stroke="#52647a"
            strokeOpacity={0.25}
          />
        ))}

        {Array.from({ length: 3 }, (_, index) => (
          <line
            key={`latitude-${index}`}
            x1={0}
            y1={(index + 1) * 125}
            x2={WIDTH}
            y2={(index + 1) * 125}
            stroke="#52647a"
            strokeOpacity={0.25}
          />
        ))}

        {mapData.features.map(renderCountry)}
      </svg>

      <div style={{ marginTop: 14 }}>
        {selectedCountry ? (
          <>
            <h3>
              {selectedCountry.flag} {selectedCountry.name}
            </h3>

            <p>
              العاصمة: {selectedCountry.capital}
            </p>

            <p>
              الاستقرار: {selectedCountry.stability}/100
            </p>

            <p>
              الناتج المحلي: {selectedCountry.economic.gdp.toLocaleString()}
            </p>
          </>
        ) : (
          <p>اختر دولة من الخريطة لعرض معلوماتها.</p>
        )}
      </div>
    </section>
  );
}
