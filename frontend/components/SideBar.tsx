'use client';

import { ArrowUpIcon, Hamburger, LoaderCircle, LucideHamburger, Menu } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";

import { useForm } from 'react-hook-form';
import { Fragment, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type BentoLayoutForm = {
  rows: number;
  cols: number;
  gap: number;
  padding: number;

  prompt: string;
}


type SideBarProps = {
  onLayoutChangeRequested: (values: BentoLayoutForm) => void
  onGenerationRequested: (prompt: string) => Promise<void>;
}
export function Sidebar(props: SideBarProps) {

  const { register, handleSubmit } = useForm<BentoLayoutForm>({
    values: {
      cols: 2,
      gap: 10,
      padding: 10,
      rows: 2,
      prompt: ""
    }
  });

  const [menuOpen, setMenuOpen] = useState(true);
  const [isGenerating, setIsGenerating] = useState(false);


  const handleLayoutFormSubmit = (values: BentoLayoutForm) => {
    if (!values.cols || !values.gap || !values.padding || !values.rows) return;
    props.onLayoutChangeRequested(values);
  }

  const handlePromptSubmit = async (values: BentoLayoutForm) => {
    if (!values.prompt) return;
    setIsGenerating(true)
    await props.onGenerationRequested(values.prompt);
    setIsGenerating(false)
  }

  return (
    <div className="relative">
      <Button
        variant="outline"
        size="icon"
        aria-label="Submit"
        className="fixed m-5 z-10"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <Menu />
      </Button>

      <AnimatePresence>
        {menuOpen &&
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{
              duration: 0.25,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="bg-black p-5! min-w-72 max-w-md h-dvh flex flex-col pt-20! fixed"
          >
            <div className="flex flex-col gap-2.5 text-white">
              <div className="space-y-2.5">
                <Label>Rows</Label>
                <Input placeholder="2" {...register('rows', { valueAsNumber: true })} />
              </div>

              <div className="space-y-2.5">
                <Label>Columns</Label>
                <Input placeholder="2" {...register('cols', { valueAsNumber: true })} />
              </div>

              <div className="space-y-2.5">
                <Label>Gap</Label>
                <Input placeholder="2" {...register('gap', { valueAsNumber: true })} />
              </div>

              <div className="space-y-2.5">
                <Label>Padding</Label>
                <Input placeholder="2" {...register('padding', { valueAsNumber: true })} />
              </div>

              <div className="w-full">
                <Button
                  onClick={handleSubmit(handleLayoutFormSubmit)}
                  size="lg"
                  className="w-full"
                  variant={"secondary"}>
                  Update Layout
                </Button>
              </div>

              <div className="space-y-2.5">
                <Label>Prompt</Label>
                <Textarea placeholder="Enter Prompt" className="text-white" {...register('prompt')} />
              </div>

            </div>
            <div className="grow"></div>
            <div className="w-full">
              <Button
                size="lg"
                disabled={isGenerating}
                className="w-full"
                variant={"secondary"}
                onClick={handleSubmit(handlePromptSubmit)}>
                {isGenerating ? <LoaderCircle className="animate-spin" /> : " Generate"}
              </Button>
            </div>
          </motion.div>
        }
      </AnimatePresence>
    </div>
  )
}