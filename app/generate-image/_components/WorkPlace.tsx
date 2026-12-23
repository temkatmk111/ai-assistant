"use client";
import { generateAssistantImage } from "@/app/action";
import { createContext, PropsWithChildren, useContext, useState } from "react";
import { usePathname } from "next/navigation";

const WorkPlaceContext = createContext<Workspace | null>(null);
export const useWorkPlaceContext = () => {
  const context = useContext(WorkPlaceContext);
  if (!context) {
    throw new Error("");
  }
  return context;
};

export const WorkPlace = ({ children }: PropsWithChildren) => {
  const isImagePage = usePathname() === "/generate-image";
  const [isGeneratingImage, setisGeneratingImage] = useState<boolean>(false);
  const [image, setImage] = useState<GenerateImage | null>(null);
  const send = async (prompt: string) => {
    if (isImagePage) {
      setisGeneratingImage(true);
      const generateImage = await generateAssistantImage(prompt);
      setisGeneratingImage(false);
      setImage(generateImage);
    } else {
      console.log("chat");
    }
  };
  return (
    <WorkPlaceContext.Provider
      value={{
        error: "",
        image,
        pending: isGeneratingImage,
        send
      }}
    >
      {children}
    </WorkPlaceContext.Provider>
  );
};
