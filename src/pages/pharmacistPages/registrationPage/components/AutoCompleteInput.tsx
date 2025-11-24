import React, { useState } from "react";
import getPlaces from "../../../../API/getPlaces";

export interface PharmaAddressInterface {
  streetAndNumber: string;
  area: string;
  city: string;
  pincode: string;
  state: string;
  country: string;
  latitude: string;
  longitude: string;
}

interface SuggestionInterface {
  place_name: string;
  center: number[];
  context: {
    id: string;
    short_code: string;
    wikidata: string;
    text: string;
  }[];
}
interface DataTypeInterface {
  handleManualInputChange: (
    event: React.ChangeEvent<HTMLInputElement>,
    stateProperty: string,
  ) => void;
  setAddress: React.Dispatch<React.SetStateAction<PharmaAddressInterface>>;
  streetAndNumber: string;
}

export const AutoCompleteInput: React.FC<DataTypeInterface> = ({
  handleManualInputChange,
  setAddress,
  streetAndNumber,
}) => {
  const [suggestions, setSuggestions] = useState<SuggestionInterface[]>([]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    handleManualInputChange(event, "streetAndNumber");
    handleInputChange(event.target.value);
  };

  const handleInputChange = async (query: string) => {
    const suggesions = await getPlaces(query);
    setSuggestions(suggesions);
  };

  const handleSuggestionClick = (suggestion: SuggestionInterface) => {

    const streetAndNumber = suggestion.place_name.split(",")[0];
    const latitude = suggestion.center[1].toString();
    const longitude = suggestion.center[0].toString();

    const newAddress = {
      streetAndNumber,
      area: "",
      city: "",
      state:"",
      pincode: "",
      country: "",
      latitude,
      longitude,
    };
    suggestion.context.forEach((element) => {
      const identifier = element.id.split(".")[0];
      switch (identifier) {
        case "place": 
        newAddress.city = element.text
        break
        case "locality":
          newAddress.area = element.text;
          break;
        case "region":
          newAddress.state = element.text
          break;
        case "postcode":
          newAddress.pincode = element.text;
          break;
        case "country":
          newAddress.country = element.text;
          break;
      }
    });

    setAddress(newAddress);

    setAddress((prev) => ({...prev, newAddress}));
    setSuggestions([]);
  };

  return (
    <div>
      <div className=" outline-none font-default-font-family placeholder-[#ABABB2] placeholder-font-[0.5rem] border-[0.1rem] border-[#C0CAD4] p-[0.4rem] text-[0.9rem] font-medium rounded-md">
        <input
          id="address"
          type="text"
          className="w-[100%] outline-none"
          placeholder="Address"
          value={streetAndNumber}
          onChange={handleChange}
        />
        <ul className="absolute w-[200px] md:w-[400px] z-10 ">
          {suggestions?.map((suggestion, index) => (
            <li
              className="bg-[#e1e1e1] p-2 hover:bg-[#f5f5f5]"
              key={index}
              onClick={() => handleSuggestionClick(suggestion)}
            >
              {suggestion.place_name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
