import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Slider } from './ui/slider';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { 
  RotateCw, 
  Crop, 
  Type, 
  Palette, 
  Download,
  Undo,
  Redo,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ImageEditorProps {
  image: string;
  effect: string;
  onImageEdit: (editedImage: string) => void;
}

export function ImageEditor({ image, effect, onImageEdit }: ImageEditorProps) {
  const [rotation, setRotation] = useState(0);
  const [zoom, setZoom] = useState(100);
  const [textOverlay, setTextOverlay] = useState('');
  const [textSize, setTextSize] = useState(24);
  const [textColor, setTextColor] = useState('#ffffff');
  const [textPosition, setTextPosition] = useState({ x: 50, y: 20 });
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturation, setSaturation] = useState(100);

  const handleRotate = () => {
    setRotation(prev => (prev + 90) % 360);
  };

  const handleFinishEditing = () => {
    // In a real app, this would apply all the edits and return the edited image
    onImageEdit(image);
  };

  const resetAll = () => {
    setRotation(0);
    setZoom(100);
    setTextOverlay('');
    setTextSize(24);
    setTextColor('#ffffff');
    setTextPosition({ x: 50, y: 20 });
    setBrightness(100);
    setContrast(100);
    setSaturation(100);
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="mb-4">Edit Your Funny Image</h1>
        <p className="text-gray-600">
          Fine-tune your image with our editing tools
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Image Preview */}
        <div className="lg:col-span-2">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3>Preview</h3>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <Undo className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <Redo className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm" onClick={resetAll}>
                  Reset All
                </Button>
              </div>
            </div>

            <div className="relative bg-gray-100 rounded-lg overflow-hidden" style={{ aspectRatio: '1' }}>
              <div 
                className="w-full h-full relative"
                style={{
                  transform: `rotate(${rotation}deg) scale(${zoom / 100})`,
                  filter: `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%)`,
                  transition: 'transform 0.3s ease, filter 0.3s ease'
                }}
              >
                <ImageWithFallback
                  src={image}
                  alt="Editing preview"
                  className="w-full h-full object-cover"
                />
                
                {/* Effect Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-purple-500/10">
                  <div className="text-6xl opacity-50">
                    {effect === 'big-eyes' && '👀'}
                    {effect === 'sunglasses' && '😎'}
                    {effect === 'party-hat' && '🎉'}
                    {effect === 'woman-yelling-cat' && '😾'}
                    {effect === 'big-smile' && '😃'}
                  </div>
                </div>

                {/* Text Overlay */}
                {textOverlay && (
                  <div
                    className="absolute pointer-events-none"
                    style={{
                      left: `${textPosition.x}%`,
                      top: `${textPosition.y}%`,
                      transform: 'translate(-50%, -50%)',
                      fontSize: `${textSize}px`,
                      color: textColor,
                      textShadow: '2px 2px 4px rgba(0,0,0,0.8)',
                      fontWeight: 'bold',
                      textAlign: 'center'
                    }}
                  >
                    {textOverlay}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between mt-4">
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <ZoomOut className="w-4 h-4" />
                </Button>
                <span className="text-sm text-gray-500">{zoom}%</span>
                <Button variant="outline" size="sm">
                  <ZoomIn className="w-4 h-4" />
                </Button>
              </div>
              
              <Button
                onClick={handleFinishEditing}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              >
                Finish Editing →
              </Button>
            </div>
          </Card>
        </div>

        {/* Editing Tools */}
        <div className="space-y-6">
          <Card className="p-6">
            <Tabs defaultValue="transform" className="w-full">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="transform" className="text-xs">
                  <Crop className="w-4 h-4 mr-1" />
                  Transform
                </TabsTrigger>
                <TabsTrigger value="text" className="text-xs">
                  <Type className="w-4 h-4 mr-1" />
                  Text
                </TabsTrigger>
                <TabsTrigger value="filters" className="text-xs">
                  <Palette className="w-4 h-4 mr-1" />
                  Filters
                </TabsTrigger>
              </TabsList>

              <TabsContent value="transform" className="space-y-4 mt-4">
                <div>
                  <Label className="text-sm">Rotation</Label>
                  <div className="flex items-center space-x-3 mt-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleRotate}
                      className="flex-shrink-0"
                    >
                      <RotateCw className="w-4 h-4" />
                    </Button>
                    <span className="text-sm text-gray-500 min-w-0">{rotation}°</span>
                  </div>
                </div>

                <div>
                  <Label className="text-sm">Zoom</Label>
                  <div className="mt-2">
                    <Slider
                      value={[zoom]}
                      onValueChange={(value) => setZoom(value[0])}
                      min={50}
                      max={200}
                      step={5}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>50%</span>
                      <span>200%</span>
                    </div>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="text" className="space-y-4 mt-4">
                <div>
                  <Label htmlFor="text-input" className="text-sm">Text Content</Label>
                  <Input
                    id="text-input"
                    placeholder="Enter your text..."
                    value={textOverlay}
                    onChange={(e) => setTextOverlay(e.target.value)}
                    className="mt-2"
                  />
                </div>

                <div>
                  <Label className="text-sm">Text Size</Label>
                  <div className="mt-2">
                    <Slider
                      value={[textSize]}
                      onValueChange={(value) => setTextSize(value[0])}
                      min={12}
                      max={48}
                      step={2}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>12px</span>
                      <span>48px</span>
                    </div>
                  </div>
                </div>

                <div>
                  <Label htmlFor="text-color" className="text-sm">Text Color</Label>
                  <div className="flex items-center space-x-2 mt-2">
                    <input
                      id="text-color"
                      type="color"
                      value={textColor}
                      onChange={(e) => setTextColor(e.target.value)}
                      className="w-10 h-8 rounded border"
                    />
                    <span className="text-sm text-gray-500">{textColor}</span>
                  </div>
                </div>

                <div>
                  <Label className="text-sm">Position</Label>
                  <div className="grid grid-cols-3 gap-2 mt-2">
                    {[
                      { label: 'Top', x: 50, y: 15 },
                      { label: 'Center', x: 50, y: 50 },
                      { label: 'Bottom', x: 50, y: 85 },
                    ].map((pos) => (
                      <Button
                        key={pos.label}
                        variant={textPosition.x === pos.x && textPosition.y === pos.y ? "default" : "outline"}
                        size="sm"
                        onClick={() => setTextPosition({ x: pos.x, y: pos.y })}
                        className="text-xs"
                      >
                        {pos.label}
                      </Button>
                    ))}
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="filters" className="space-y-4 mt-4">
                <div>
                  <Label className="text-sm">Brightness</Label>
                  <div className="mt-2">
                    <Slider
                      value={[brightness]}
                      onValueChange={(value) => setBrightness(value[0])}
                      min={50}
                      max={150}
                      step={5}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>Dark</span>
                      <span>Bright</span>
                    </div>
                  </div>
                </div>

                <div>
                  <Label className="text-sm">Contrast</Label>
                  <div className="mt-2">
                    <Slider
                      value={[contrast]}
                      onValueChange={(value) => setContrast(value[0])}
                      min={50}
                      max={150}
                      step={5}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>Low</span>
                      <span>High</span>
                    </div>
                  </div>
                </div>

                <div>
                  <Label className="text-sm">Saturation</Label>
                  <div className="mt-2">
                    <Slider
                      value={[saturation]}
                      onValueChange={(value) => setSaturation(value[0])}
                      min={0}
                      max={200}
                      step={10}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                      <span>B&W</span>
                      <span>Vivid</span>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </Card>

          {/* Quick Actions */}
          <Card className="p-6">
            <h4 className="mb-4">Quick Actions</h4>
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start">
                <Download className="w-4 h-4 mr-2" />
                Save Draft
              </Button>
              <Button variant="outline" className="w-full justify-start" onClick={resetAll}>
                <Undo className="w-4 h-4 mr-2" />
                Reset All Changes
              </Button>
            </div>
          </Card>

          {/* Effect Info */}
          <Card className="p-6">
            <h4 className="mb-2">Current Effect</h4>
            <Badge className="mb-3 bg-purple-100 text-purple-700">
              {effect.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}
            </Badge>
            <p className="text-sm text-gray-600">
              You can add text, adjust colors, and transform your image while keeping the funny effect applied.
            </p>
          </Card>
        </div>
      </div>
    </div>
  );
}