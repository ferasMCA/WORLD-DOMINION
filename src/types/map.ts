
import type { Country } from "./game";

// Geographic coordinates: [longitude, latitude]
export type Position = [number, number];

export interface MapPoint {
  longitude: number;
  latitude: number;
}

export interface GeoJSONPolygon {
  type: "Polygon";
  coordinates: Position[][];
}

export interface GeoJSONMultiPolygon {
  type: "MultiPolygon";
  coordinates: Position[][][];
}

export type CountryGeometry =
  | GeoJSONPolygon
  | GeoJSONMultiPolygon;

export interface CountryMapFeature {
  type: "Feature";

  properties: {
    id: string;
    name: string;
    isoCode: string;
  };

  geometry: CountryGeometry;
}

export interface WorldMapData {
  type: "FeatureCollection";
  features: CountryMapFeature[];
}

export interface MapViewState {
  center: MapPoint;
  zoom: number;
  selectedCountryId: string | null;
  highlightedCountryId: string | null;
}

export interface MapCountryDisplay {
  countryId: string;
  name: string;
  flag: string;
  continent: string;
  color: string;
}

export const DEFAULT_MAP_VIEW: MapViewState = {
  center: {
    longitude: 15,
    latitude: 20
  },

  zoom: 1,

  selectedCountryId: null,
  highlightedCountryId: null
};

export const MAP_CONFIG = {
  minZoom: 1,
  maxZoom: 8,
  initialZoom: 1,
  enableCountrySelection: true,
  enableZoom: true,
  enablePan: true
} as const;

export function findCountryFeature(
  map: WorldMapData,
  countryId: string
): CountryMapFeature | undefined {
  return map.features.find(
    feature =>
      feature.properties.id === countryId ||
      feature.properties.isoCode === countryId
  );
}

export function getMapCountry(
  countries: Country[],
  countryId: string
): Country | undefined {
  return countries.find(
    country => country.id === countryId
  );
}

export function selectMapCountry(
  view: MapViewState,
  countryId: string | null
): MapViewState {
  return {
    ...view,
    selectedCountryId: countryId,
    highlightedCountryId: countryId
  };
}

export function updateMapZoom(
  view: MapViewState,
  zoom: number
): MapViewState {
  return {
    ...view,
    zoom: Math.max(
      MAP_CONFIG.minZoom,
      Math.min(MAP_CONFIG.maxZoom, zoom)
    )
  };
}
