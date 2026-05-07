"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2, Sparkles } from "lucide-react";

export type UGCFormData = {
  productName: string;
  productDescription: string;
  targetAudience: string;
  platform: string;
  tone: string;
  goal: string;
};

interface UGCFormProps {
  onSubmit: (data: UGCFormData) => void;
  isLoading: boolean;
}

export function UGCForm({ onSubmit, isLoading }: UGCFormProps) {
  const [formData, setFormData] = useState<UGCFormData>({
    productName: "",
    productDescription: "",
    targetAudience: "",
    platform: "TikTok",
    tone: "GenZ",
    goal: "Sales",
  });

  const handleChange = (field: keyof UGCFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="glass rounded-3xl p-8 space-y-6 w-full max-w-2xl mx-auto relative overflow-hidden">
      {/* Decorative gradient line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
      
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="productName" className="text-white/80">Product Name</Label>
          <Input 
            id="productName" 
            placeholder="e.g. Lumina Glow Serum" 
            required
            className="bg-white/5 border-white/10 text-white focus:ring-purple-500"
            value={formData.productName}
            onChange={(e) => handleChange("productName", e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="productDescription" className="text-white/80">Product Description</Label>
          <Textarea 
            id="productDescription" 
            placeholder="What does it do? Key benefits?" 
            required
            className="bg-white/5 border-white/10 text-white focus:ring-purple-500 min-h-[100px]"
            value={formData.productDescription}
            onChange={(e) => handleChange("productDescription", e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="targetAudience" className="text-white/80">Target Audience</Label>
            <Input 
              id="targetAudience" 
              placeholder="e.g. GenZ Women, Fitness Enthusiasts" 
              required
              className="bg-white/5 border-white/10 text-white focus:ring-purple-500"
              value={formData.targetAudience}
              onChange={(e) => handleChange("targetAudience", e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label className="text-white/80">Platform</Label>
            <Select value={formData.platform} onValueChange={(v) => handleChange("platform", v || "")}>
              <SelectTrigger className="bg-white/5 border-white/10 text-white focus:ring-purple-500">
                <SelectValue placeholder="Select platform" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="TikTok">TikTok</SelectItem>
                <SelectItem value="Instagram Reels">Instagram Reels</SelectItem>
                <SelectItem value="YouTube Shorts">YouTube Shorts</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-white/80">Tone</Label>
            <Select value={formData.tone} onValueChange={(v) => handleChange("tone", v || "")}>
              <SelectTrigger className="bg-white/5 border-white/10 text-white focus:ring-purple-500">
                <SelectValue placeholder="Select tone" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Funny">Funny</SelectItem>
                <SelectItem value="Emotional">Emotional</SelectItem>
                <SelectItem value="Luxury">Luxury</SelectItem>
                <SelectItem value="Cinematic">Cinematic</SelectItem>
                <SelectItem value="GenZ">GenZ / Trendy</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-white/80">Goal</Label>
            <Select value={formData.goal} onValueChange={(v) => handleChange("goal", v || "")}>
              <SelectTrigger className="bg-white/5 border-white/10 text-white focus:ring-purple-500">
                <SelectValue placeholder="Select goal" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Sales">Drive Sales</SelectItem>
                <SelectItem value="Awareness">Brand Awareness</SelectItem>
                <SelectItem value="Clicks">Website Clicks</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <Button 
        type="submit" 
        className="w-full bg-white text-black hover:bg-white/90 h-14 rounded-xl text-lg font-medium transition-all hover:scale-[1.02]"
        disabled={isLoading}
      >
        {isLoading ? (
          <>
            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
            Generating Magic...
          </>
        ) : (
          <>
            <Sparkles className="mr-2 h-5 w-5 text-purple-600" />
            Generate Viral Ad
          </>
        )}
      </Button>
    </form>
  );
}
