"use client";

import { useEffect, useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import type { Listing } from "@/types/listing";
import { MAP_DEFAULT_ZOOM } from "@/lib/constants";
import { getListingsMapCenter, isValidLatLng } from "@/lib/geo";
import { formatRub } from "@/lib/pricing";
import Link from "next/link";
import "leaflet/dist/leaflet.css";

const defaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const activeIcon = L.icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

function MapResizeObserver() {
  const map = useMap();

  useEffect(() => {
    const onResize = () => {
      map.invalidateSize({ animate: false });
    };
    onResize();

    const target = map.getContainer().parentElement ?? map.getContainer();
    const observer = new ResizeObserver(onResize);
    observer.observe(target);
    window.addEventListener("resize", onResize);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [map]);

  return null;
}

function MapController({
  highlightedId,
  listings,
}: {
  highlightedId: string | null;
  listings: Listing[];
}) {
  const map = useMap();

  useEffect(() => {
    if (!highlightedId) return;

    const listing = listings.find((l) => l.id === highlightedId);
    if (!listing || !isValidLatLng(listing.lat, listing.lng)) return;

    const target: [number, number] = [listing.lat, listing.lng];

    const moveToListing = () => {
      const size = map.getSize();
      if (size.x <= 0 || size.y <= 0) return;

      if (map.getZoom() < 1) {
        map.setView(target, 14);
        return;
      }

      map.flyTo(target, Math.max(map.getZoom(), 14), { duration: 0.5 });
    };

    if (map.getContainer().offsetParent === null) return;

    map.whenReady(moveToListing);
  }, [highlightedId, listings, map]);

  return null;
}

type ListingMapProps = {
  listings: Listing[];
  highlightedId: string | null;
  onMarkerClick: (id: string) => void;
  onMarkerHover: (id: string | null) => void;
  searchQuery?: string;
};

export function ListingMap({
  listings,
  highlightedId,
  onMarkerClick,
  onMarkerHover,
  searchQuery = "",
}: ListingMapProps) {
  const validListings = useMemo(
    () => listings.filter((l) => isValidLatLng(l.lat, l.lng)),
    [listings],
  );

  const center = useMemo(
    () => getListingsMapCenter(validListings),
    [validListings],
  );

  const mapKey = useMemo(
    () => validListings.map((l) => l.id).join(",") || "empty",
    [validListings],
  );

  return (
    <MapContainer
      key={mapKey}
      center={center}
      zoom={MAP_DEFAULT_ZOOM}
      className="h-full w-full rounded-none lg:rounded-l-2xl z-0"
      scrollWheelZoom
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <MapResizeObserver />
      <MapController highlightedId={highlightedId} listings={validListings} />
      {validListings.map((listing) => (
        <Marker
          key={listing.id}
          position={[listing.lat, listing.lng]}
          icon={highlightedId === listing.id ? activeIcon : defaultIcon}
          eventHandlers={{
            click: () => onMarkerClick(listing.id),
            mouseover: () => onMarkerHover(listing.id),
            mouseout: () => onMarkerHover(null),
          }}
        >
          <Popup>
            <div className="min-w-[140px] space-y-1">
              <p className="font-semibold text-sm">{listing.title}</p>
              <p className="text-sm">
                {formatRub(listing.pricePerNight)} / ночь
              </p>
              <Link
                href={`/listing/${listing.id}${searchQuery ? `?${searchQuery}` : ""}`}
                className="text-sm text-teal-700 underline"
              >
                Подробнее
              </Link>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
