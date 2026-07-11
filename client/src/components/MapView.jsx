import { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";

import SearchBar from "./SearchBar";

function FlyToLocation({ selectedLocation }) {
  const map = useMap();

  useEffect(() => {
    if (!selectedLocation) return;

    map.flyTo(
      [selectedLocation.lat, selectedLocation.lng],
      15,
      {
        animate: true,
        duration: 2,
      }
    );
  }, [selectedLocation, map]);

  return null;
}

export default function MapView({
  selectedLocation,
  setSelectedLocation,
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "700px",
        position: "relative",
      }}
    >
      <SearchBar
        onSearch={(location) => {
          setSelectedLocation(location);
        }}
      />

      <MapContainer
        center={[
          selectedLocation.lat,
          selectedLocation.lng,
        ]}
        zoom={15}
        scrollWheelZoom
        style={{
          width: "100%",
          height: "100%",
          borderRadius: "20px",
        }}
      >
        <TileLayer
          attribution="© OpenStreetMap"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <FlyToLocation
          selectedLocation={selectedLocation}
        />

        <Marker
          position={[
            selectedLocation.lat,
            selectedLocation.lng,
          ]}
        >
          <Popup>
            <h3>{selectedLocation.name}</h3>
            <p>Mumbai Digital Twin AI</p>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}