"use client";

import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L, { LatLngExpression } from "leaflet";
import "leaflet/dist/leaflet.css";

interface LeafletMapInputProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  register: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setValue: (name: string, value: any) => void;
  errors?: {
    latitude?: { message?: string };
    longitude?: { message?: string };
  };
}

delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
});

export default function RentalsMap({
  register,
  setValue,
  errors = {},
}: LeafletMapInputProps) {
  const initialLat: number = Number(register?.latitude?.value) || 23.8103;
  const initialLng: number = Number(register?.longitude?.value) || 90.4125;

  const [position, setPosition] = useState<[number, number]>([
    initialLat,
    initialLng,
  ]);

  // Marker & Map Click Event
  function LocationMarker() {
    useMapEvents({
      click(e) {
        const { lat, lng } = e.latlng;
        setPosition([lat, lng]);
        setValue("latitude", lat);
        setValue("longitude", lng);
      },
    });

    return <Marker position={position as LatLngExpression} />;
  }

  return (
    <div className="">
      <div className="h-[300px] sm:h-[400px] md:h-[600px] lg:h-[800px] xl:h-[940px] w-full">
        <MapContainer center={position} zoom={12} className="h-full w-full">
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <LocationMarker />
        </MapContainer>
      </div>
     

      {/* Show Latitude / Longitude */}
      <div className="flex gap-4 mt-2 ">
        <div>
          <p className="text-sm bg-white">Latitude: {position[0].toFixed(6)}</p>
        </div>
        <div>
          <p className="text-sm bg-white">
            Longitude: {position[1].toFixed(6)}
          </p>
        </div>
      </div>

      {/* Validation Errors */}
      {errors.latitude && (
        <p className="text-red-500 text-xs mt-1">{errors.latitude.message}</p>
      )}
      {errors.longitude && (
        <p className="text-red-500 text-xs mt-1">{errors.longitude.message}</p>
      )}
    </div>
  );
}
