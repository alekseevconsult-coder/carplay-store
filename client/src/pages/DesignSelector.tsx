import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Link } from "wouter";
import { Palette, Heart, Zap } from "lucide-react";

/**
 * Design Variant Selector
 * Allows user to preview and choose between 3 design variants
 */

export default function DesignSelector() {
  const variants = [
    {
      id: "a",
      name: "Minimalist Premium",
      description: "Clean white design with Swiss typography. Product-focused, professional, and timeless.",
      icon: <Palette className="w-8 h-8" />,
      colors: ["#FFFFFF", "#F8F9FA", "#2563EB", "#1F2937"],
      preview: "/variant-a",
      style: "Minimal, Clean, Professional"
    },
    {
      id: "b",
      name: "Warm Lifestyle",
      description: "Beige tones with emotional storytelling. Lifestyle photography and rounded corners.",
      icon: <Heart className="w-8 h-8" />,
      colors: ["#FAF8F3", "#E8E3D8", "#D97757", "#8B7355"],
      preview: "/variant-b",
      style: "Warm, Emotional, Lifestyle"
    },
    {
      id: "c",
      name: "Bright Tech",
      description: "Vibrant gradients with modern tech-forward approach. Bold CTAs and energetic vibe.",
      icon: <Zap className="w-8 h-8" />,
      colors: ["#FFFFFF", "#3B82F6", "#8B5CF6", "#EC4899"],
      preview: "/variant-c",
      style: "Modern, Bold, Energetic"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-6 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-4 mb-16">
            <h1 className="text-5xl font-bold text-gray-900">
              Choose Your Design Style
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We've created 3 unique design variants for your CarPlay Connect store. 
              Each one is optimized for conversions but with a different aesthetic approach.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {variants.map((variant) => (
              <Card key={variant.id} className="p-8 hover:shadow-2xl transition-all hover:-translate-y-2">
                <div className="space-y-6">
                  <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center text-gray-700">
                    {variant.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">{variant.name}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{variant.description}</p>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-500 mb-2">COLOR PALETTE</div>
                    <div className="flex gap-2">
                      {variant.colors.map((color, index) => (
                        <div
                          key={index}
                          className="w-10 h-10 rounded-lg border border-gray-200"
                          style={{ backgroundColor: color }}
                        ></div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-gray-500 mb-1">STYLE</div>
                    <div className="text-sm text-gray-700">{variant.style}</div>
                  </div>
                  <Link href={variant.preview}>
                    <Button className="w-full bg-gray-900 hover:bg-gray-800 text-white">
                      Preview Design
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-8 text-center">
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Need Help Deciding?
            </h3>
            <p className="text-gray-600 mb-4">
              All three variants include the same features and conversion optimizations. 
              Choose based on which aesthetic best matches your brand vision.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/variant-a">
                <Button variant="outline">View Variant A</Button>
              </Link>
              <Link href="/variant-b">
                <Button variant="outline">View Variant B</Button>
              </Link>
              <Link href="/variant-c">
                <Button variant="outline">View Variant C</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
