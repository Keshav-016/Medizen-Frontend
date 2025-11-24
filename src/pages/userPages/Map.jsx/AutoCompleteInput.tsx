import { useState, useEffect } from 'react';
import getPlaces from '../../../API/getPlaces';
import { AddressMapInterface } from './AddressMap';

interface DataType {
  handleManualInputChange: (e: React.ChangeEvent<HTMLInputElement>, s: string) => void;
  setAddress: (address: AddressMapInterface) => void;
  streetAndNumber?: string;
  address: AddressMapInterface | null;
}

interface SuggestionInterface {
  place_name: string;
  center: number[];
  context: { id: string; short_code: string; wikidata: string; text: string }[];
}

export default function AutoCompleteInput({
  handleManualInputChange,
  setAddress,
  streetAndNumber,
  address,
}: DataType) {
  const [streetNumber, setStreetNumber] = useState<string | undefined>(streetAndNumber);
  const [suggestions, setSuggestions] = useState<SuggestionInterface[]>([]);

  // Sync local state with address changes (e.g., from map dragging)
  useEffect(() => {
    if (address?.streetAndNumber !== undefined) {
      setStreetNumber(address.streetAndNumber);
    }
  }, [address?.streetAndNumber]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setStreetNumber(event.target.value);
    handleManualInputChange(event, 'streetAndNumber');
    handleInputChange(event.target.value);
  };

  const handleInputChange = async (query: string) => {
    const suggesions = await getPlaces(query);
    setSuggestions(suggesions);
  };

  const handleSuggestionClick = (suggestion: SuggestionInterface) => {
    const streetAndNumber = suggestion.place_name.split(',')[0];
    const latitude = suggestion.center[1];
    const longitude = suggestion.center[0];

    const newAddress = {
      streetAndNumber,
      place: '',
      region: '',
      postcode: '',
      country: '',
      latitude,
      longitude,
    };

    setStreetNumber(suggestion.place_name);
    suggestion.context.forEach((element) => {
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
      }
    });

    setAddress(newAddress);
    setSuggestions([]);
  };

  return (
    <div>
      <input
        id="address"
        type="text"
        placeholder="Type to see suggestions"
        value={streetNumber}
        onChange={handleChange}
        className="outline-none font-default-font-family placeholder-[#ABABB2] placeholder-font-[0.5rem] bg-[#f5f5f5] lg:p-[0.8rem] p-[0.4rem] text-[0.9rem] font-medium rounded-md w-[100%]"
      />
      <ul
        className={
          suggestions.length > 0
            ? ` p-3 md:w-[520px] w-[280px] absolute bg-[#d5d4d4] flex flex-col gap-1`
            : ` p-3 md:w-[520px] w-[280px] absolute flex flex-col gap-1`
        }
      >
        {suggestions?.map((suggestion, index) => (
          <li
            className=" hover:bg-[#868585] hover:cursor-pointer "
            key={index}
            onClick={() => handleSuggestionClick(suggestion)}
          >
            <span className=" p-2">{suggestion.place_name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
