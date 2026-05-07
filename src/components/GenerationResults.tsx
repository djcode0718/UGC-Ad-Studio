"use client";

import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Copy, RefreshCw, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export type Scene = {
  shot: number;
  visual: string;
  audio: string;
  imagePrompt: string;
};

export type GenerationOutput = {
  hook: string;
  script: string;
  storyboard: Scene[];
  thumbnailText: string;
  caption: string;
  hashtags: string[];
  cta: string;
};

interface GenerationResultsProps {
  data: GenerationOutput;
  onRegenerate: () => void;
}

export function GenerationResults({ data, onRegenerate }: GenerationResultsProps) {
  const [copiedStates, setCopiedStates] = useState<Record<string, boolean>>({});

  const handleCopy = (text: any, id: string) => {
    const stringText = typeof text === "object" ? JSON.stringify(text, null, 2) : String(text || "");
    navigator.clipboard.writeText(stringText);
    setCopiedStates((prev) => ({ ...prev, [id]: true }));
    setTimeout(() => {
      setCopiedStates((prev) => ({ ...prev, [id]: false }));
    }, 2000);
  };

  const renderString = (val: any) => typeof val === "object" ? JSON.stringify(val, null, 2) : String(val || "");

  const CopyBtn = ({ text, id }: { text: any; id: string }) => (
    <Button
      variant="ghost"
      size="sm"
      className="text-white/50 hover:text-white"
      onClick={() => handleCopy(text, id)}
    >
      {copiedStates[id] ? <CheckCircle2 className="h-4 w-4 text-green-400" /> : <Copy className="h-4 w-4" />}
    </Button>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-4xl mx-auto mt-8 space-y-6"
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gradient">Your Creative Assets</h2>
        <Button onClick={onRegenerate} variant="outline" className="border-white/10 text-white hover:bg-white/10">
          <RefreshCw className="mr-2 h-4 w-4" />
          Regenerate
        </Button>
      </div>

      <Tabs defaultValue="script" className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-white/5 border border-white/10 p-1 rounded-xl">
          <TabsTrigger value="script" className="rounded-lg data-[state=active]:bg-white/10 data-[state=active]:text-white">Script & Hook</TabsTrigger>
          <TabsTrigger value="storyboard" className="rounded-lg data-[state=active]:bg-white/10 data-[state=active]:text-white">Storyboard</TabsTrigger>
          <TabsTrigger value="metadata" className="rounded-lg data-[state=active]:bg-white/10 data-[state=active]:text-white">Social Copy</TabsTrigger>
          <TabsTrigger value="prompts" className="rounded-lg data-[state=active]:bg-white/10 data-[state=active]:text-white">Image Prompts</TabsTrigger>
        </TabsList>

        {/* Script & Hook Tab */}
        <TabsContent value="script" className="mt-6 space-y-6">
          <Card className="glass border-none">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-xl text-purple-400">Viral Hook</CardTitle>
              <CopyBtn text={data.hook} id="hook" />
            </CardHeader>
            <CardContent>
              <p className="text-2xl font-medium text-white/90 leading-relaxed">
                "{renderString(data.hook)}"
              </p>
            </CardContent>
          </Card>

          <Card className="glass border-none">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-xl text-white">30s UGC Script</CardTitle>
              <CopyBtn text={data.script} id="script" />
            </CardHeader>
            <CardContent>
              <div className="whitespace-pre-wrap text-white/80 text-lg leading-relaxed font-mono bg-black/20 p-6 rounded-xl border border-white/5">
                {renderString(data.script)}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Storyboard Tab */}
        <TabsContent value="storyboard" className="mt-6">
          <div className="space-y-4 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/10 before:to-transparent">
            {data.storyboard.map((scene, i) => (
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                key={scene.shot} 
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-background bg-purple-500 text-white font-bold shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_0_4px_var(--background)]">
                  {scene.shot}
                </div>
                <Card className="glass border-none w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] hover:scale-[1.02] transition-transform overflow-hidden">
                  <div className="w-full h-48 sm:h-56 bg-black/40 relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      src={`https://image.pollinations.ai/prompt/${encodeURIComponent(scene.imagePrompt)}?width=768&height=432&nologo=true`} 
                      alt={`Scene ${scene.shot}`} 
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <CardContent className="p-6 space-y-4">
                    <div>
                      <h4 className="text-sm font-semibold text-purple-400 uppercase tracking-wider mb-2">Visual</h4>
                      <p className="text-white/90">{scene.visual}</p>
                    </div>
                    <div className="h-px bg-white/10" />
                    <div>
                      <h4 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider mb-2">Audio</h4>
                      <p className="text-white/80">{scene.audio}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </TabsContent>

        {/* Metadata Tab */}
        <TabsContent value="metadata" className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="glass border-none">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-white">Caption</CardTitle>
              <CopyBtn text={data.caption} id="caption" />
            </CardHeader>
            <CardContent>
              <p className="text-white/80 whitespace-pre-wrap">{renderString(data.caption)}</p>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="glass border-none">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-white">Thumbnail Text</CardTitle>
                <CopyBtn text={data.thumbnailText} id="thumbnail" />
              </CardHeader>
              <CardContent>
                <h3 className="text-2xl font-black uppercase text-gradient-accent">{renderString(data.thumbnailText)}</h3>
              </CardContent>
            </Card>

            <Card className="glass border-none">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-white">Call to Action (CTA)</CardTitle>
                <CopyBtn text={data.cta} id="cta" />
              </CardHeader>
              <CardContent>
                <p className="text-white/90 font-medium">{renderString(data.cta)}</p>
              </CardContent>
            </Card>

            <Card className="glass border-none">
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-white">Hashtags</CardTitle>
                <CopyBtn text={data.hashtags.join(" ")} id="hashtags" />
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {data.hashtags.map((tag) => (
                    <span key={tag} className="px-3 py-1 bg-white/10 rounded-full text-sm text-purple-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Prompts Tab */}
        <TabsContent value="prompts" className="mt-6 space-y-4">
          {data.storyboard.map((scene) => (
            <Card key={scene.shot} className="glass border-none">
              <CardHeader className="flex flex-row items-center justify-between py-4">
                <CardTitle className="text-base text-white/70">Scene {scene.shot} Image Prompt</CardTitle>
                <CopyBtn text={scene.imagePrompt} id={`prompt-${scene.shot}`} />
              </CardHeader>
              <CardContent className="pb-4">
                <p className="text-white/90 font-mono text-sm">{scene.imagePrompt}</p>
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </motion.div>
  );
}
