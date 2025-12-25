'use client';

import { BentoCanvasEditor, BentoCanvasEditorRef } from "@/components/BentoCanvasEditor";
import { Sidebar } from "@/components/SideBar";
import { useRef, useState } from "react";

export default function Home() {
  const [bentoSettings, setBentoSettings] = useState({
    cols: 2,
    gap: 10,
    padding: 10,
    rows: 2,
    width: 400
  })
  const elemRef = useRef<BentoCanvasEditorRef>(null);
  const [outputImage, setOutputImage] = useState<string>("");

  const handleGenerateImage = async (prompt: string) => {
    if (elemRef.current && typeof (prompt) == 'string' && prompt.length) {
      const gridFile = await elemRef.current.takeScreenshot();
      if (!gridFile) return;
      const formData = new FormData();
      formData.set('prompt', prompt);
      formData.set('grid-image', gridFile);

      const response = await fetch('/api/generate-image', {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        console.log("something went wrong");
        return;
      }

      const responseJSON = await response.json() as {
        url: string,
        error: unknown
      };

      if (responseJSON.url && responseJSON.url.length) {
        setOutputImage(responseJSON.url);
      }
    }
  }


  return (
    <div className="flex flex-row w-full h-dvh mx-auto">
      <Sidebar
        onLayoutChangeRequested={(values) => {
          if (elemRef.current) {
            elemRef.current.clearLayout();
            setBentoSettings({
              ...bentoSettings,
              cols: values.cols,
              gap: values.gap,
              padding: values.padding,
              rows: values.rows,
            })
          }
        }}

        onGenerationRequested={handleGenerateImage}
      />
      <div className="grid grid-cols-4 w-full h-full items-center justify-center bg-[#131313] font-sans">

        <div className={`${outputImage.length ? 'col-span-2' : 'col-span-4'} flex justify-center`}>
          <BentoCanvasEditor
            ref={elemRef}
            aspectRatio="9:16"
            cols={bentoSettings.cols}
            gap={bentoSettings.gap}
            padding={bentoSettings.padding}
            rows={bentoSettings.rows}
            width={400}
          />

        </div>
        {outputImage && 
          <div className="col-span-2 flex justify-center">
            <img width={400} src={outputImage} />
          </div>
        }
      </div>
    </div>
  );
}
