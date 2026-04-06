"use client";

import { Map, AdvancedMarker, Pin } from "@vis.gl/react-google-maps";

type Listing = {
  id: number;
  lat: number;
  lng: number;
  title: string;
};

type ListingsMapProps = {
  listings: Listing[];
};

export default function ListingsMap({ listings }: ListingsMapProps) {
  const position = { lat: 34.0522, lng: -118.2437 };

  return (
    <div style={{ height: "100%", width: "100%" }}>
      <Map
        defaultCenter={position}
        defaultZoom={11}
        mapId="SURPLUS_TO_SERVE_MAP"
        gestureHandling={'greedy'}
        disableDefaultUI={true}
      >
        {listings.map((listing) => (
          <AdvancedMarker key={listing.id} position={{ lat: listing.lat, lng: listing.lng }} title={listing.title}>
            <Pin
              background={"hsl(var(--primary))"}
              borderColor={"hsl(var(--primary))"}
              glyphColor={"hsl(var(--primary-foreground))"}
            />
          </AdvancedMarker>
        ))}
      </Map>
    </div>
  );
}
