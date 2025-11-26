"use client";

import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L, { LatLngExpression } from "leaflet";
import "leaflet/dist/leaflet.css";
import { UseFormSetValue, FieldErrors, UseFormWatch } from "react-hook-form";

interface FormValues {
  latitude: number;
  longitude: number;
  location: string;
  guests: string;
  rentalType: string;
  roomType: string;
  bedsBaths: string;
  rentalPrice: string;
  checkIn: string;
  checkOut: string;
}

interface LeafletMapInputProps {
  setValue: UseFormSetValue<FormValues>;
  watch: UseFormWatch<FormValues>;
  errors?: Partial<FieldErrors<FormValues>>;
}

// Leaflet default icon
const DefaultIcon = new L.Icon({
  iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
  iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

export default function RentalsMap({ setValue, watch, errors = {} }: LeafletMapInputProps) {
  // Watch latitude & longitude
  const watchedLat = watch("latitude") ?? 23.8103;
  const watchedLng = watch("longitude") ?? 90.4125;

  const [position, setPosition] = useState<[number, number]>([watchedLat, watchedLng]);

  useEffect(() => {
    setPosition([watchedLat, watchedLng]);
  }, [watchedLat, watchedLng]);

  function LocationMarker() {
    useMapEvents({
      click(e) {
        const { lat, lng } = e.latlng;
        setPosition([lat, lng]);
        setValue("latitude", lat);
        setValue("longitude", lng);
      },
    });

    return <Marker position={position as LatLngExpression} icon={DefaultIcon} />;
  }

  return (
    <div>
      <div className="h-[300px] sm:h-[400px] md:h-[600px] lg:h-[800px] xl:h-[940px] w-full">
        <MapContainer center={position} zoom={12} className="h-full w-full">
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          <LocationMarker />
        </MapContainer>
      </div>

      <div className="flex gap-4 mt-2">
        <div>
          <p className="text-sm bg-white">Latitude: {position[0].toFixed(6)}</p>
        </div>
        <div>
          <p className="text-sm bg-white">Longitude: {position[1].toFixed(6)}</p>
        </div>
      </div>

      {errors.latitude && <p className="text-red-500 text-xs mt-1">{errors.latitude.message}</p>}
      {errors.longitude && <p className="text-red-500 text-xs mt-1">{errors.longitude.message}</p>}
    </div>
  );
}
