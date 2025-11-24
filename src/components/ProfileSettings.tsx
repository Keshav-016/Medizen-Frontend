import { Outlet } from "react-router-dom";
import UserProfileSideBar from "./UserProfileSideBar";
import Footer from "./Footer";
import { useState } from "react";

const ProfileSettings = () => {

  const [profileImg, setProfileImg] = useState<File | null | string>(null);
  const [previewProfile, setPreviewProfile] = useState<string | null>(null);

  return (
    <div className="bg-[#EBF6F9] flex flex-col items-center justify-between min-h-[calc(100vh-85px)]  ">
      <div className="  max-w-[1200px] sm:w-[80%] w-[100%] grid grid-cols-12 mx-auto py-5  justify-start justify-items-start gap-5 lg:gap-0 ">
        <div className="w-[100%] lg:col-span-4 xl:col-span-3 col-span-12 lg:py-0 lg:px-10 ">
          <div className="lg:w-[120%] xxl:w-[100%]  bg-white lg:p-5 hidden lg:flex flex-col gap-3 rounded-lg">
            <UserProfileSideBar profileImg={profileImg} setProfileImg={setProfileImg} previewProfile={previewProfile} setPreviewProfile={setPreviewProfile} />
          </div>
        </div>
        <div className="w-[100%] lg:col-span-8 xl:col-span-9 col-span-12 lg:px-10 px-5">
          <Outlet context={{ profileImg,previewProfile,setProfileImg,setPreviewProfile }}/>
        </div>
      </div>
      <div>
        <Footer />
      </div>
    </div>
  );
};

export default ProfileSettings;
