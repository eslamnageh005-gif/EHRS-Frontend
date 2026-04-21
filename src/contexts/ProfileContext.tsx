import { createContext, useContext, useState, ReactNode } from "react";
import doctorImg from "@/assets/doctor-profile.jpg";

interface ProfileContextType {
  profileImage: string;
  setProfileImage: (img: string) => void;
}

const ProfileContext = createContext<ProfileContextType>({
  profileImage: doctorImg,
  setProfileImage: () => {},
});

export function ProfileProvider({ children }: { children: ReactNode }) {
  const [profileImage, setProfileImage] = useState<string>(doctorImg);
  return (
    <ProfileContext.Provider value={{ profileImage, setProfileImage }}>
      {children}
    </ProfileContext.Provider>
  );
}

export const useProfile = () => useContext(ProfileContext);
