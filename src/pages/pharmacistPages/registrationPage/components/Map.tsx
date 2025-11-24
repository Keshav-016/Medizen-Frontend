import pointer from "../../../../assets/images/pointer.svg";
import ReactMapGl, { Marker, MarkerDragEvent } from "react-map-gl";
import React, { useState, useEffect } from "react";

const TOKEN = import.meta.env.VITE_MAPBOX_TOKEN;
interface MapPropsInterface {
  latitude: string;
  longitude: string;
  updateCoordinates: (lat: string, long: string) => void;
}

const Map: React.FC<MapPropsInterface> = ({
  latitude,
  longitude,
  updateCoordinates,
}) => {
  const [viewPort, setViewPort] = useState<markerInterface>({
    latitude: "",
    longitude: "",
  });

  interface markerInterface {
    latitude: string;
    longitude: string;
  }

  const [marker, setMarker] = useState<markerInterface>({
    latitude,
    longitude,
  });

  useEffect(() => {
    setViewPort((oldViewport) => ({
      ...oldViewport,
      latitude,
      longitude,
    }));
  }, [latitude, longitude]);

  const handleMarkerDrag = (event: MarkerDragEvent) => {
    const latitude = event.lngLat.lat;
    const longitude = event.lngLat.lng;
    setMarker({
      latitude: latitude.toString(),
      longitude: longitude.toString(),
    });
    updateCoordinates(latitude.toString(), longitude.toString());
  };

  return (
    <div className=" w-[235px] sm:w-[350px] md:w-[350px] md:h-[350px]  h-[200px]">
      <ReactMapGl
        latitude={Number(viewPort.latitude)}
        longitude={Number(viewPort.longitude)}
        zoom={16}
        mapboxAccessToken={TOKEN}
        mapStyle="mapbox://styles/mapbox/streets-v12"
        onMove={(event) => {
          setViewPort({
            latitude: event.viewState.latitude.toString(),
            longitude: event.viewState.longitude.toString(),
          });
        }}
      >
        <Marker
          latitude={Number(marker.latitude)}
          longitude={Number(marker.longitude)}
          draggable={true}
          onDragEnd={handleMarkerDrag}
        >
          <img src={pointer} className="w-[40px] h-[40px]" />
        </Marker>
      </ReactMapGl>
    </div>
  );
};

export default Map;
