import PointerIcon from "../../../assets/images/pointer.svg";
import ReactMapGl, { Marker, MarkerDragEvent } from "react-map-gl";
import { useState, useEffect } from "react";
import { MarkerInterface } from "./AddressMap";

const TOKEN = import.meta.env.VITE_MAPBOX_TOKEN;

interface DataType {
  longitude?: number;
  latitude?: number;
  updateCoordinates: (longitude: number, latitude: number) => void;
  marker: MarkerInterface;
  setMarker: (data: MarkerInterface) => void;
}

function Map({
  longitude,
  latitude,
  updateCoordinates,
  marker,
  setMarker,
}: DataType) {
  const [viewport, setViewport] = useState({
    latitude,
    longitude,
    zoom: 16,
  });

  useEffect(() => {
    setViewport((oldViewport) => ({
      ...oldViewport,
      latitude,
      longitude,
    }));
  }, [latitude, longitude]);

  const handleMarkerDrag = (event: MarkerDragEvent) => {
    const latitude = event.lngLat.lat;
    const longitude = event.lngLat.lng;
    setMarker({ latitude, longitude });
    updateCoordinates(latitude, longitude);
  };

  return (
    <div className="w-[100%] h-[100%]">
      <ReactMapGl
        {...viewport}
        mapboxAccessToken={TOKEN}
        mapStyle="mapbox://styles/mapbox/streets-v12"
        onMove={(event) => {
          setViewport(event.viewState);
        }}
      >
        <Marker
          latitude={marker.latitude!}
          longitude={marker.longitude!}
          draggable={true}
          onDragEnd={handleMarkerDrag}
        >
          <img className="w-[40px] h-[40px]" src={PointerIcon} />
        </Marker>
      </ReactMapGl>
    </div>
  );
}

export default Map;
