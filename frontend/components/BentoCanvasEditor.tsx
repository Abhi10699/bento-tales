'use client';

import { getGridRepresentation, initGrid, spanDownByKey, spanRightByKey } from "@/lib/bento-engine";
import { Popover, PopoverContent } from "@radix-ui/react-popover";
import { Fragment, Ref, useImperativeHandle, useMemo, useRef, useState } from "react"
import { PopoverTrigger } from "./ui/popover";
import { Button } from "./ui/button";
import { toBlob, toPng } from 'html-to-image';
import { PopoverArrow } from "@radix-ui/react-popover";


type BentoCanvasSettings = {
  aspectRatio: "16:9" | "9:16" | "4:3" | "1:1",
  width: number
  padding: number;
  gap: number;
  rows: number;
  cols: number;
}


type TileAction = {
  action: "DOWN" | "RIGHT",
  cell: string
}

export type BentoCanvasEditorRef = {
  takeScreenshot: () => Promise<Blob | null>
  clearLayout: () => void;
}

export function BentoCanvasEditor({ ref, ...props }: BentoCanvasSettings & { ref: Ref<BentoCanvasEditorRef> }) {
  const [actions, setActions] = useState<TileAction[]>([]);
  const elemRef = useRef<HTMLDivElement>(null);

  const gridLayout = useMemo(() => {
    let gridBase = initGrid(props.rows, props.cols);

    // apply actions
    for (let i = 0; i < actions.length; i++) {
      const { cell, action } = actions[i];
      if (action === "DOWN") {
        gridBase = spanDownByKey(gridBase, cell, props.rows, props.cols);
      } else if (action === "RIGHT") {
        gridBase = spanRightByKey(gridBase, cell, props.rows, props.cols);
      }
    }

    const gridRepr = getGridRepresentation(gridBase, props.rows, props.cols);
    return gridRepr;
  }, [props.rows, props.cols, actions]);

  const gridSize = useMemo(() => {
    const [aspectWidth, aspectHeight] = props.aspectRatio.split(":").map(Number);
    return {
      width: props.width,
      height: props.width * (aspectHeight / aspectWidth)
    }
  }, [props.width, props.aspectRatio])


  useImperativeHandle(ref, () => {
    return {
      async takeScreenshot() {
        if (!elemRef.current) return null;
        const pixelsBlob = await toBlob(elemRef.current)
        return pixelsBlob;
      },

      clearLayout() {
        setActions([]);
      }
    }
  })

  return (
    <Fragment>
      <div
        ref={elemRef}
        style={{
          display: 'grid',
          gap: props.gap,
          gridTemplateColumns: `repeat(${props.cols}, 1fr)`,
          gridTemplateRows: `repeat(${props.rows}, 1fr)`,
          gridTemplateAreas: gridLayout.areaString.join("\n"),
          width: props.width + "px",
          padding: props.padding + "px",
          height: gridSize.height + "px",
        }}
      >
        {gridLayout.children.map(item =>
          <Popover key={item}>
            <PopoverTrigger asChild>
              <div
                className="border-2 hover:border-white transition-all border-[#58564d] cursor-pointer capitalize text-white"
                style={{
                  gridArea: item,
                  backgroundColor: "#171715",
                  display: "flex",
                  justifyContent: 'center',
                  alignItems: "center"
                }}
              >{item}</div>
            </PopoverTrigger>

            <PopoverContent
              className="
            !p-4
            bg-[#111111]
            flex flex-col gap-3
            rounded-2xl
            shadow-lg
            border border-gray-800"
              side="right"
            >
              <PopoverArrow
                width={12}
                height={8}
                className="
                  fill-[#1b1b1b]
                  stroke-gray-800
                  stroke-[0.5]
                "
              />
              <Button
                onClick={() => {
                  const newActions = [...actions];
                  newActions.push({ action: "DOWN", cell: item })
                  setActions(newActions);
                }}
                className="
                !p-3
                !bg-[#222222]
                hover:!bg-[#333333]
                !text-white
                !rounded-xl
                !shadow-inner
                transition
                duration-150
                ease-in-out"
              >
                Expand Down
              </Button>
              <Button
                onClick={() => {
                  const newActions = [...actions];
                  newActions.push({ action: "RIGHT", cell: item })
                  setActions(newActions);
                }}
                className="
                !p-3
                !bg-[#222222]
                hover:!bg-[#333333]
                !text-white
                !rounded-xl
                !shadow-inner
                transition
                duration-150
                ease-in-out
              "
              >
                Expand Right
              </Button>
            </PopoverContent>
          </Popover>
        )}
      </div>
    </Fragment>
  )
}