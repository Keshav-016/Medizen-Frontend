import AutoCompleteInput from './AutoCompleteInput';
import { useNavigate } from 'react-router-dom';
import { checkName, checkPhoneNumber } from '../../../validators/validatZod';
import React, { useState } from 'react';
import { notify } from '../../../utils/ToastNotify';
import { AddressMapInterface } from './AddressMap';
import Button from '../../../components/Button';
import { addNewAddress, editAddress } from '../../../features/userAddressSlice';
import { useAppDispatch } from '../../../app/store';
import ROUTES from '../../../utils/routes';

interface DataType {
  address: AddressMapInterface | null;
  setAddress: (address: AddressMapInterface | null) => void;
  isEditable: boolean;
  id: string;
  userName: string;
  userPhone: string;
  userBuilding: string;
  setUserBuilding: (building: string) => void;
  setUserName: (name: string) => void;
  setUserPhone: (phone: string) => void;
  type: string;
  setType: (val: string) => void;
  isLoadingAddress?: boolean;
}

export default function AddressForm({
  address,
  setAddress,
  isEditable,
  id,
  userName,
  userPhone,
  userBuilding,
  setUserBuilding,
  setUserName,
  setUserPhone,
  type,
  setType,
  isLoadingAddress = false,
}: DataType) {
  const dispatch = useAppDispatch();
  const [errorName, setErrorName] = useState<string[]>([]);
  const [errorPhone, setErrorPhone] = useState<string[]>([]);
  const navigate = useNavigate();

  const handleManualInputChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    stateProperty: string
  ) => {
    const newAddress = { ...address };
    switch (stateProperty) {
      case 'place':
        newAddress.place = event.target.value;
        break;
      case 'region':
        newAddress.region = event.target.value;
        break;
      case 'postcode':
        newAddress.postcode = event.target.value;
        break;
      case 'country':
        newAddress.country = event.target.value;
        break;
      case 'streetAndNumber':
        newAddress.streetAndNumber = event.target.value;
        break;
    }
    setAddress(newAddress);
  };

  function checkValues() {
    if (errorName.length !== 0 && errorPhone.length === 0) {
      notify(errorName[0]);
      return false;
    } else if (errorName.length === 0 && errorPhone.length !== 0) {
      notify(errorPhone[0]);
      return false;
    } else if (userName === '' || userPhone === '') {
      notify('Enter name, phone correctly');
      return false;
    } else if (errorName.length === 0 && errorPhone.length === 0) {
      return true;
    }
  }

  const buttonText = isEditable ? 'Edit Address' : 'Save Address';
  const handleFormSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (
      userName === '' ||
      userPhone === '' ||
      userBuilding === '' ||
      address?.country === '' ||
      address?.place === '' ||
      address?.postcode === '' ||
      type === ''
    ) {
      notify('Fill all feilds');
      return;
    }
    const zodValidation = checkValues();
    if (zodValidation) {
      const addressData = {
        phone: userPhone,
        receiverName: userName,
        type: type,
        location: {
          coordinates: [address?.longitude!, address?.latitude!],
          type: 'Point',
        },
        address: {
          building: userBuilding!,
          country: address?.country!,
          city: address?.place!,
          area: address?.streetAndNumber!,
          state: address?.region!,
          pincode: address?.postcode!,
        },
      };
      if (isEditable) {
        dispatch(editAddress({ id, data: addressData })).then(() =>
          navigate(ROUTES.CUSTOMER.PROFILE.ADDRESS)
        );
      } else {
        dispatch(addNewAddress(addressData)).then(() => navigate(ROUTES.CUSTOMER.PROFILE.ADDRESS));
      }
    }
  };

  const handleUserBuildingNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUserBuilding(e.target.value);
  };

  return (
    <div className="relative">
      {isLoadingAddress && (
        <div className="absolute inset-0 bg-white bg-opacity-50 z-10 flex items-center justify-center rounded-md">
          <div className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg shadow-md">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
            <span className="text-sm text-gray-600">Updating address...</span>
          </div>
        </div>
      )}
      <form
        className={`flex flex-col gap-3 ${isLoadingAddress ? 'pointer-events-none opacity-70' : ''}`}
        onSubmit={handleFormSubmit}
      >
        <div className=" grid justify-between items-center grid-cols-12">
          <span className=" ms-1 font-default-font-family text-text-[#212126] text-[0.8rem] md:col-span-4 col-span-12">
            Address Type
          </span>
          <div className=" md:col-span-8 col-span-12">
            <div className=" flex justify-between lg:justify-end md:gap-3 md:p-3  ">
              <button
                type="button"
                onClick={() => setType('home')}
                className={` border-[0.09rem] py-1 px-2 rounded-md text-[0.9rem] ${type === 'home' ? 'text-[#1444ef] border-[#1444ef]' : 'text-[#757575] border-[#757575] '}`}
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => setType('work')}
                className={` border-[0.09rem] py-1 px-2 rounded-md text-[0.9rem] ${type === 'work' ? 'text-[#1444ef] border-[#1444ef]' : 'text-[#757575] border-[#757575] '}`}
              >
                Work
              </button>
              <button
                type="button"
                onClick={() => setType('hotel')}
                className={` border-[0.09rem] py-1 px-2 rounded-md text-[0.9rem] ${type === 'hotel' ? 'text-[#1444ef] border-[#1444ef]' : 'text-[#757575] border-[#757575] '}`}
              >
                Hotel
              </button>
              <button
                type="button"
                onClick={() => setType('other')}
                className={` border-[0.09rem] py-1 px-2 rounded-md text-[0.9rem] ${type === 'other' ? 'text-[#1444ef] border-[#1444ef]' : 'text-[#757575] border-[#757575] '}`}
              >
                Other
              </button>
            </div>
          </div>
        </div>
        <div className=" grid grid-cols-2 gap-4">
          <div className="flex flex-col justify-stretch sm:col-span-1 col-span-2">
            <label
              htmlFor="recieversName"
              className=" ms-1 font-default-font-family text-text-[#212126] text-[0.8rem]"
            >
              Recievers Name
            </label>
            <input
              className="outline-none font-default-font-family placeholder-[#ABABB2] placeholder-font-[0.5rem] bg-[#f5f5f5] lg:p-[0.8rem] p-[0.4rem] text-[0.9rem] font-medium rounded-md w-[100%]"
              type="text"
              placeholder="name"
              value={userName}
              onChange={(e) => {
                const resName = checkName.safeParse({
                  name: e.target.value,
                });
                resName.success
                  ? setErrorName([])
                  : setErrorName(resName.error.issues.map((err) => err.message));
                setUserName(e.target.value);
              }}
            />
          </div>

          <div className="flex flex-col justify-stretch sm:col-span-1 col-span-2">
            <label
              htmlFor="phoneno"
              className=" ms-1 font-default-font-family text-text-[#212126] text-[0.8rem]"
            >
              Phone Number
            </label>
            <input
              className="outline-none font-default-font-family placeholder-[#ABABB2] placeholder-font-[0.5rem] bg-[#f5f5f5] lg:p-[0.8rem] p-[0.4rem] text-[0.9rem] font-medium rounded-md w-[100%]"
              type="text"
              placeholder="phone"
              value={userPhone}
              onChange={(e) => {
                const resPhone = checkPhoneNumber.safeParse({
                  phone: e.target.value,
                });
                resPhone.success
                  ? setErrorPhone([])
                  : setErrorPhone(resPhone.error.issues.map((err) => err.message));
                setUserPhone(e.target.value);
              }}
            />
          </div>
        </div>
        <div className="flex flex-col justify-stretch">
          <label
            htmlFor="building"
            className=" ms-1 font-default-font-family text-text-[#212126] text-[0.8rem]"
          >
            House Number,Building Name
          </label>
          <input
            className="outline-none font-default-font-family placeholder-[#ABABB2] placeholder-font-[0.5rem] bg-[#f5f5f5] lg:p-[0.8rem] p-[0.4rem] text-[0.9rem] font-medium rounded-md w-[100%]"
            type="text"
            placeholder="House Number,Building Name"
            value={userBuilding}
            onChange={handleUserBuildingNameChange}
          />
        </div>

        <div className="flex flex-col gap-0">
          <label
            htmlFor="address"
            className=" ms-1 font-default-font-family text-text-[#212126] text-[0.8rem]"
          >
            Area {isLoadingAddress && <span className="text-blue-500 text-xs">Updating...</span>}
          </label>
          <div className="relative">
            <AutoCompleteInput
              setAddress={setAddress}
              handleManualInputChange={handleManualInputChange}
              streetAndNumber={address?.streetAndNumber}
              address={address}
            />
            {isLoadingAddress && (
              <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col justify-stretch">
          <label
            htmlFor="city"
            className=" ms-1 font-default-font-family text-text-[#212126] text-[0.8rem]"
          >
            City
          </label>
          <input
            className="outline-none font-default-font-family placeholder-[#ABABB2] placeholder-font-[0.5rem] bg-[#f5f5f5] lg:p-[0.8rem] p-[0.4rem] text-[0.9rem] font-medium rounded-md w-[100%]"
            type="text"
            id="city"
            placeholder="City"
            value={address?.place || ''}
            onChange={(event) => handleManualInputChange(event, 'place')}
          />
        </div>

        <label
          htmlFor="state"
          className=" ms-1 font-default-font-family text-text-[#212126] text-[0.8rem]"
        >
          State/Region
        </label>
        <input
          className="outline-none font-default-font-family placeholder-[#ABABB2] placeholder-font-[0.5rem] bg-[#f5f5f5] lg:p-[0.8rem] p-[0.4rem] text-[0.9rem] font-medium rounded-md w-[100%]"
          type="text"
          id="state"
          placeholder="State/Province/Region"
          value={address?.region || ''}
          onChange={(event) => handleManualInputChange(event, 'region')}
        />

        <div className=" grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-0 sm:col-span-1 col-span-2">
            <label
              htmlFor="postcode"
              className=" ms-1 font-default-font-family text-text-[#212126] text-[0.8rem]"
            >
              Postcode
            </label>
            <input
              className="outline-none font-default-font-family placeholder-[#ABABB2] placeholder-font-[0.5rem] bg-[#f5f5f5] lg:p-[0.8rem] p-[0.4rem] text-[0.9rem] font-medium rounded-md w-[100%]"
              type="text"
              id="postcode"
              placeholder="Postcode"
              value={address?.postcode || ''}
              onChange={(event) => handleManualInputChange(event, 'postcode')}
            />
          </div>

          <div className="flex flex-col gap-0 sm:col-span-1 col-span-2">
            <label
              htmlFor="country"
              className=" ms-1 font-default-font-family text-text-[#212126] text-[0.8rem]"
            >
              Country
            </label>
            <input
              className="outline-none font-default-font-family placeholder-[#ABABB2] placeholder-font-[0.5rem] bg-[#f5f5f5] lg:p-[0.8rem] p-[0.4rem] text-[0.9rem] font-medium rounded-md w-[100%]"
              type="text"
              id="country"
              placeholder="Country"
              value={address?.country || ''}
              onChange={(event) => handleManualInputChange(event, 'country')}
            />
          </div>
        </div>

        <div className="flex justify-between mt-3">
          <div className="w-[48%]">
            <button
              type="submit"
              className="w-[100%] bg-[#1444EF] border border-[#1444EF] text-white lg:p-3 p-[0.4rem] font-default-font-family hover:bg-transparent hover:text-[#1444EF] lg:rounded-md rounded-sm lg:text-normal text-[0.8rem]"
            >
              {buttonText}
            </button>
          </div>
          <div className="w-[48%]">
            <Button onClick={() => setAddress(null)}>Reset</Button>
          </div>
        </div>
      </form>
    </div>
  );
}
