
import type { Country } from "../types/game";
import {
  DEFAULT_MAP_VIEW,
  MAP_CONFIG,
  type MapViewState,
  type MapPoint
} from "../types/map";

export type MapColorMode =
  | "default"
  | "stability"
  | "economy"
  | "technology"
  | "happiness";

export interface MapEngineState {
  view: MapViewState;
  colorMode: MapColorMode;
}

export function createMapEngine(): MapEngineState {
  return {
    view: { ...DEFAULT_MAP_VIEW },
    colorMode: "default"
  };
}

export function selectCountry(
  state: MapEngineState,
  countryId: string | null,
  countries: Country[]
): MapEngineState {
  if (
    countryId !== null &&
    !countries.some(country => country.id === countryId)
  ) {
    return state;
  }

  return {
    ...state,
    view: {
      ...state.view,
      selectedCountryId: countryId,
      highlightedCountryId: countryId
    }
  };
}

export function zoomMap(
  state: MapEngineState,
  direction: "in" | "out"
): MapEngineState {
  const step = 0.5;

  const nextZoom =
    state.view.zoom +
    (direction === "in" ? step : -step);

  return {
    ...state,
    view: {
      ...state.view,
      zoom: Math.max(
        MAP_CONFIG.minZoom,
        Math.min(MAP_CONFIG.maxZoom, nextZoom)
      )
    }
  };
}

export function moveMap(
  state: MapEngineState,
  longitudeChange: number,
  latitudeChange: number
): MapEngineState {
  const center: MapPoint = {
    longitude: Math.max(
      -180,
      Math.min(180,
        state.view.center.longitude + longitudeChange
      )
    ),
    latitude: Math.max(
      -85,
      Math.min(85,
        state.view.center.latitude + latitudeChange
      )
    )
  };

  return {
    ...state,
    view: {
      ...state.view,
      center
    }
  };
}

export function setMapColorMode(
  state: MapEngineState,
  mode: MapColorMode
): MapEngineState {
  return {
    ...state,
    colorMode: mode
  };
}

export function getCountryMapColor(
  country: Country,
  mode: MapColorMode
): string {
  if (mode === "default") return "#34445c";

  let value = 0;

  switch (mode) {
    case "stability":
      value = country.stability;
      break;

    case "economy":
      value = Math.min(
        100,
        Math.max(0, country.economic.gdp / 1_000_000_000)
      );
      break;

    case "technology":
      value = country.technologyLevel;
      break;

    case "happiness":
      value = country.happiness;
      break;
  }

  if (value >= 75) return "#16a36a";
  if (value >= 50) return "#c5a33b";
  if (value >= 25) return "#d47a36";

  return "#b94343";
}

export function getSelectedCountry(
  state: MapEngineState,
  countries: Country[]
): Country | undefined {
  if (!state.view.selectedCountryId) return undefined;

  return countries.find(
    country => country.id === state.view.selectedCountryId
  );
}

export function resetMapView(): MapEngineState {
  return createMapEngine();
}
