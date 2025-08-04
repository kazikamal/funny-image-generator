import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Smile, Zap, Sparkles, Heart, Laugh, Palette } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface EffectGalleryProps {
  image: string;
  onEffectSelect: (effect: string) => void;
}

interface Effect {
  id: string;
  name: string;
  description: string;
  category: string;
  icon: string;
  popular?: boolean;
}

const effects: Effect[] = [
  // Meme Templates
  { id: 'drake-meme', name: 'Drake Pointing', description: 'Classic drake meme template', category: 'memes', icon: '👆' },
  { id: 'distracted-boyfriend', name: 'Distracted Boyfriend', description: 'Popular meme format', category: 'memes', icon: '👀' },
  { id: 'woman-yelling-cat', name: 'Woman Yelling at Cat', description: 'Viral meme template', category: 'memes', icon: '😾', popular: true },
  { id: 'this-is-fine', name: 'This is Fine', description: 'Everything is fine meme', category: 'memes', icon: '🔥' },
  
  // Face Distortions
  { id: 'big-eyes', name: 'Big Eyes', description: 'Cartoonish big eyes effect', category: 'distortion', icon: '👀', popular: true },
  { id: 'fish-eye', name: 'Fish Eye', description: 'Funny fish-eye lens effect', category: 'distortion', icon: '🐟' },
  { id: 'squish-face', name: 'Squish Face', description: 'Compress face horizontally', category: 'distortion', icon: '😵' },
  { id: 'big-smile', name: 'Big Smile', description: 'Exaggerated smile effect', category: 'distortion', icon: '😃' },
  
  // Stickers & Overlays
  { id: 'party-hat', name: 'Party Hat', description: 'Add a festive party hat', category: 'stickers', icon: '🎉' },
  { id: 'sunglasses', name: 'Cool Sunglasses', description: 'Deal with it sunglasses', category: 'stickers', icon: '😎', popular: true },
  { id: 'mustache', name: 'Mustache', description: 'Classic handlebar mustache', category: 'stickers', icon: '👨' },
  { id: 'crown', name: 'Royal Crown', description: 'Majestic golden crown', category: 'stickers', icon: '👑' },
  
  // Artistic Filters
  { id: 'cartoon', name: 'Cartoon Style', description: 'Transform into cartoon', category: 'artistic', icon: '🎨' },
  { id: 'pop-art', name: 'Pop Art', description: 'Andy Warhol style', category: 'artistic', icon: '🎭' },
  { id: 'vintage', name: 'Vintage Filter', description: 'Retro vintage look', category: 'artistic', icon: '📷' },
  { id: 'neon', name: 'Neon Glow', description: 'Cyberpunk neon effect', category: 'artistic', icon: '⚡' },
];

export function EffectGallery({ image, onEffectSelect }: EffectGalleryProps) {
  const [selectedEffect, setSelectedEffect] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Effects', icon: Sparkles },
    { id: 'memes', name: 'Meme Templates', icon: Laugh },
    { id: 'distortion', name: 'Face Distortion', icon: Smile },
    { id: 'stickers', name: 'Stickers & Props', icon: Heart },
    { id: 'artistic', name: 'Artistic Filters', icon: Palette },
  ];

  const filteredEffects = activeCategory === 'all' 
    ? effects 
    : effects.filter(effect => effect.category === activeCategory);

  const handleEffectClick = (effectId: string) => {
    setSelectedEffect(effectId);
  };

  const handleContinue = () => {
    if (selectedEffect) {
      onEffectSelect(selectedEffect);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="mb-4">Choose Your Effect</h1>
        <p className="text-gray-600">
          Select from our collection of hilarious effects to transform your image
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Original Image */}
        <Card className="p-6">
          <h3 className="mb-4">Original Image</h3>
          <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
            <ImageWithFallback
              src={image}
              alt="Original"
              className="w-full h-full object-cover"
            />
          </div>
        </Card>

        {/* Effect Preview */}
        <Card className="p-6">
          <h3 className="mb-4">Preview</h3>
          <div className="aspect-square rounded-lg overflow-hidden bg-gray-100 relative">
            <ImageWithFallback
              src={image}
              alt="Preview"
              className="w-full h-full object-cover"
            />
            {selectedEffect && (
              <div className="absolute inset-0 flex items-center justify-center bg-purple-500/20">
                <div className="text-center text-white">
                  <div className="text-4xl mb-2">
                    {effects.find(e => e.id === selectedEffect)?.icon}
                  </div>
                  <p className="bg-black/50 px-3 py-1 rounded text-sm">
                    {effects.find(e => e.id === selectedEffect)?.name}
                  </p>
                </div>
              </div>
            )}
          </div>
          {selectedEffect && (
            <Button
              onClick={handleContinue}
              className="w-full mt-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
            >
              Continue to Editor →
            </Button>
          )}
        </Card>

        {/* Effect Selection */}
        <Card className="p-6 lg:col-span-1">
          <h3 className="mb-4">Effect Categories</h3>
          <Tabs value={activeCategory} onValueChange={setActiveCategory} className="w-full">
            <TabsList className="grid w-full grid-cols-2 gap-1 h-auto p-1">
              {categories.slice(0, 4).map((category) => {
                const Icon = category.icon;
                return (
                  <TabsTrigger
                    key={category.id}
                    value={category.id}
                    className="flex flex-col p-3 h-auto data-[state=active]:bg-purple-500 data-[state=active]:text-white"
                  >
                    <Icon className="w-5 h-5 mb-1" />
                    <span className="text-xs">{category.name.split(' ')[0]}</span>
                  </TabsTrigger>
                );
              })}
            </TabsList>
          </Tabs>
        </Card>
      </div>

      {/* Effects Grid */}
      <Card className="p-6 mt-8">
        <div className="flex items-center justify-between mb-6">
          <h3>
            {activeCategory === 'all' ? 'All Effects' : 
             categories.find(c => c.id === activeCategory)?.name}
          </h3>
          <Badge variant="secondary">
            {filteredEffects.length} effects
          </Badge>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {filteredEffects.map((effect) => (
            <Card
              key={effect.id}
              className={`p-4 cursor-pointer hover:scale-105 transition-all relative ${
                selectedEffect === effect.id 
                  ? 'ring-2 ring-purple-500 bg-purple-50' 
                  : 'hover:shadow-lg'
              }`}
              onClick={() => handleEffectClick(effect.id)}
            >
              {effect.popular && (
                <Badge className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs">
                  Popular
                </Badge>
              )}
              
              <div className="text-center">
                <div className="text-3xl mb-2">{effect.icon}</div>
                <h4 className="text-sm mb-1">{effect.name}</h4>
                <p className="text-xs text-gray-500">{effect.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </Card>

      {/* Popular Effects Section */}
      <Card className="p-6 mt-8">
        <h3 className="mb-4">🔥 Most Popular Effects</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {effects.filter(effect => effect.popular).map((effect) => (
            <Card
              key={effect.id}
              className={`p-4 cursor-pointer hover:scale-105 transition-all ${
                selectedEffect === effect.id 
                  ? 'ring-2 ring-purple-500 bg-purple-50' 
                  : 'hover:shadow-lg'
              }`}
              onClick={() => handleEffectClick(effect.id)}
            >
              <div className="text-center">
                <div className="text-4xl mb-2">{effect.icon}</div>
                <h4 className="mb-1">{effect.name}</h4>
                <p className="text-sm text-gray-500">{effect.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </Card>
    </div>
  );
}