import { useState } from "react";
import PharmacistProfileSideBar from "./component/PharmacistProfileSideBar";
import { Outlet } from "react-router-dom";

function PharmaProfile() {

  const [previewProfile, setPreviewProfile] = useState<string | null>(null);
  const [profileImg, setProfileImg] = useState<File | null | string>(null);

  return (
    <div>
      <div className="bg-[#EBF6F9] flex flex-col items-center justify-between min-h-[calc(100vh-80px)]">
        <div className="   sm:w-[80%] w-[100%] grid grid-cols-12 mx-auto py-5  justify-start justify-items-start gap-5 lg:gap-0  m-width-[1200px]">
          <div className="w-[100%] lg:col-span-4 xl:col-span-3 col-span-12  ps-5">
            <div className="lg:w-[100%] w-[95%] bg-white lg:p-5 p-4  hidden lg:flex flex-col gap-3 rounded-lg">
              <PharmacistProfileSideBar 
                  previewProfile={previewProfile}
                  setPreviewProfile={setPreviewProfile}
                  profileImg={profileImg}
                  setProfileImg={setProfileImg}
              />
            </div>
          </div>
          <div className="w-[100%] lg:col-span-8 xl:col-span-9 col-span-12 lg:px-10 px-5">
          <Outlet context={{ profileImg,previewProfile,setProfileImg,setPreviewProfile }} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default PharmaProfile;
