import { Outlet } from "react-router-dom";
import AdminProfileSideBar from "./components/AdminProfileSideBar";
import Footer from "../../../components/Footer";
import { useState } from "react";

const ProfilePage = () => {

  const [previewProfile, setPreviewProfile] = useState<string | null>(null);
  const [profileImg, setProfileImg] = useState<File | null | string>(null);

  return (
    <div className="bg-[#EBF6F9] flex flex-col items-center justify-between min-h-[calc(100vh-80px)] pt-5   ">
      <div className=" max-w-[1300px]  sm:w-[80%] w-[100%] grid grid-cols-12 mx-auto py-5  justify-start justify-items-start gap-5 lg:gap-0 ">
        <div className="w-[100%] lg:col-span-4 xl:col-span-3 col-span-12  px-5  lg:px-8">
          <div className="lg:w-[120%] bg-white lg:p-5 p-4 hidden lg:flex flex-col gap-3 rounded-lg">
            <AdminProfileSideBar
              previewProfile={previewProfile}
              setPreviewProfile={setPreviewProfile}
              profileImg={profileImg}
              setProfileImg={setProfileImg}
            />
          </div>
        </div>
        <div className="w-[100%] lg:col-span-8 xl:col-span-9 col-span-12 lg:px-10 px-5">
          <Outlet context={{ previewProfile, setPreviewProfile, setProfileImg, profileImg }} />
        </div>
      </div>
      <div>
        <Footer />
      </div>
    </div>
  );
};

export default ProfilePage;
