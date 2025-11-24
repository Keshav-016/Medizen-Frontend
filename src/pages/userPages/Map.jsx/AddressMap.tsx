import AddressForm from './AddressForm';
import Map from './Map';
import 'mapbox-gl/dist/mapbox-gl.css';
import { useState, useEffect } from 'react';
import { UserApplicationClient } from '../../../config/axiosInstance';

export interface AddressMapInterface {
  streetAndNumber?: string;
  place?: string;
  region?: string;
  postcode?: string;
  country?: string;
  latitude?: number;
  longitude?: number;
}
export interface MarkerInterface {
  longitude?: number;
  latitude?: number;
}

const AddressMap = () => {
  const [isEditable, setIsEditable] = useState<boolean>(false);
  const [address, setAddress] = useState<AddressMapInterface | null>(null);
  const [marker, setMarker] = useState<MarkerInterface>({
    latitude: address?.latitude,
    longitude: address?.longitude,
  });
  const [id, setId] = useState<string>('');
  const [userName, setUserName] = useState<string>('');
  const [userPhone, setUserPhone] = useState<string>('');
  const [userBuilding, setUserBuilding] = useState<string>('');
  const [type, setType] = useState<string>('home');
  const [isLoadingAddress, setIsLoadingAddress] = useState<boolean>(false);

  const updateCoordinates = async (latitude: number, longitude: number) => {
    setIsLoadingAddress(true);

    if (!address) {
      setAddress({ latitude, longitude });
    } else {
      setAddress({ ...address, latitude, longitude });
    }

    // Reverse geocode to get address from coordinates
    try {
      const response = await fetch(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${longitude},${latitude}.json?types=address,poi&access_token=${import.meta.env.VITE_MAPBOX_TOKEN}`
      );
      const data = await response.json();

      if (data.features && data.features.length > 0) {
        const feature = data.features[0];
        console.log('Reverse geocoding response:', feature);

        const newAddress = {
          streetAndNumber: '',
          place: '',
          region: '',
          postcode: '',
          country: '',
          latitude,
          longitude,
        };

        if (feature.properties?.address) {
          newAddress.streetAndNumber = feature.properties.address;
        } else if (feature.text) {
          newAddress.streetAndNumber = feature.text;
        } else {
          const addressParts = feature.place_name.split(',');
          newAddress.streetAndNumber = addressParts[0] || '';
        }

        if (feature.context) {
          feature.context.forEach((element: any) => {
            const identifier = element.id.split('.')[0];
            switch (identifier) {
              case 'place':
                newAddress.place = element.text;
                break;
              case 'region':
                newAddress.region = element.text;
                break;
              case 'postcode':
                newAddress.postcode = element.text;
                break;
              case 'country':
                newAddress.country = element.text;
                break;
              case 'address':
                // Sometimes the address is in the context
                if (!newAddress.streetAndNumber) {
                  newAddress.streetAndNumber = element.text;
                }
                break;
            }
          });
        }

        // If we still don't have a street address, try alternative approaches
        if (!newAddress.streetAndNumber) {
          if (feature.place_type?.includes('address')) {
            newAddress.streetAndNumber = feature.place_name.split(',')[0];
          } else {
            // Look for neighborhood, locality, or poi in context
            const fallbackContext = feature.context?.find((element: any) =>
              ['neighborhood', 'locality', 'poi'].includes(element.id.split('.')[0])
            );
            if (fallbackContext) {
              newAddress.streetAndNumber = fallbackContext.text;
            } else {
              // Last resort: use the feature text or a generic area description
              newAddress.streetAndNumber =
                feature.text || `Area near ${newAddress.place || 'selected location'}`;
            }
          }
        }

        console.log('Parsed address:', newAddress);
        setAddress(newAddress);
      }
    } catch (error) {
      console.error('Error reverse geocoding:', error);
      // If reverse geocoding fails, just update coordinates
      if (!address) {
        setAddress({ latitude, longitude });
      } else {
        setAddress({ ...address, latitude, longitude });
      }
    } finally {
      setIsLoadingAddress(false);
    }
  };

  const getEditableAddress = async (id: string) => {
    const rawData = await UserApplicationClient.get(`/user-address/get-single-address?id=${id}`);
    const { receiverName, phone, type, location, address } = rawData.data.data;
    setUserName(receiverName);
    setUserPhone(phone);
    setUserBuilding(address.building);
    setAddress({
      streetAndNumber: address.area,
      place: address.city,
      region: address.state,
      postcode: address.pincode,
      country: address.country,
      latitude: location.coordinates[1], // GeoJSON format: [longitude, latitude]
      longitude: location.coordinates[0], // So we need to swap these
    });
    setType(type);
  };

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const addressId = params.get('item');
    if (addressId) {
      setIsEditable(true);
      getEditableAddress(addressId);
      setMarker({ latitude: address?.latitude, longitude: address?.longitude });
    }
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const addressId = params.get('item');
    setId(addressId!);
    if (address?.longitude !== undefined) {
      setMarker({ latitude: address.latitude, longitude: address.longitude });
    } else {
      navigator.geolocation.getCurrentPosition(function (position) {
        setMarker({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setAddress({
          ...address,
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
      });
    }
  }, [address?.longitude, address?.latitude]);

  return (
    <div className="bg-[#EBF6F9] min-h-[calc(100vh-80px)] p-7">
      <div className="max-w-[1200px] h-[100%] bg-[#fff] mx-auto grid grid-cols-12 p-5  gap-4 rounded-lg ">
        <div className="col-span-12  md:col-span-6 ">
          <AddressForm
            address={address}
            setAddress={setAddress}
            isEditable={isEditable}
            id={id}
            userName={userName}
            userPhone={userPhone}
            userBuilding={userBuilding}
            setUserBuilding={setUserBuilding}
            setUserName={setUserName}
            setUserPhone={setUserPhone}
            type={type}
            setType={setType}
            isLoadingAddress={isLoadingAddress}
          />
        </div>

        <div className="col-span-12 h-[300px] md:h-[100%] md:col-span-6 ">
          {address?.longitude && address?.latitude && (
            <Map
              longitude={marker.longitude}
              latitude={marker.latitude}
              updateCoordinates={updateCoordinates}
              setMarker={setMarker}
              marker={marker}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default AddressMap;
