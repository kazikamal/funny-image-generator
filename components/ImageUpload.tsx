import React, { useState, useRef } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Upload, Camera, Image as ImageIcon } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ImageUploadProps {
  onImageUpload: (imageUrl: string) => void;
}

export function ImageUpload({ onImageUpload }: ImageUploadProps) {
  const [dragOver, setDragOver] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string;
        setPreviewImage(imageUrl);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    handleFileSelect(file);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const simulateCamera = () => {
    // Simulate camera capture with a sample image
    const sampleImage = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop&crop=face";
    setPreviewImage(sampleImage);
  };

  const handleContinue = () => {
    if (previewImage) {
      onImageUpload(previewImage);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="mb-4">Upload Your Image</h1>
        <p className="text-gray-600">
          Choose an image from your device or take a photo to get started with the magic!
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Upload Section */}
        <Card className="p-8">
          <div
            className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
              dragOver ? 'border-purple-500 bg-purple-50' : 'border-gray-300'
            }`}
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
          >
            <div className="mb-4">
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="mb-2">Drag & Drop Your Image</h3>
              <p className="text-gray-500 mb-4">
                or click to browse your files
              </p>
            </div>

            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileInput}
              accept="image/*"
              className="hidden"
            />

            <div className="space-y-3">
              <Button
                onClick={() => fileInputRef.current?.click()}
                className="w-full"
                variant="outline"
              >
                <ImageIcon className="w-4 h-4 mr-2" />
                Choose from Gallery
              </Button>

              <Button
                onClick={simulateCamera}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              >
                <Camera className="w-4 h-4 mr-2" />
                Take Photo
              </Button>
            </div>

            <p className="text-xs text-gray-400 mt-4">
              Supports: JPG, PNG, WEBP (Max 10MB)
            </p>
          </div>
        </Card>

        {/* Preview Section */}
        <Card className="p-8">
          <h3 className="mb-4">Preview</h3>
          {previewImage ? (
            <div className="space-y-4">
              <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
                <ImageWithFallback
                  src={previewImage}
                  alt="Preview"
                  className="w-full h-full object-cover"
                />
              </div>
              <Button
                onClick={handleContinue}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              >
                Continue to Effects →
              </Button>
            </div>
          ) : (
            <div className="aspect-square rounded-lg bg-gray-100 flex items-center justify-center">
              <div className="text-center text-gray-400">
                <ImageIcon className="w-16 h-16 mx-auto mb-4" />
                <p>Your image preview will appear here</p>
              </div>
            </div>
          )}
        </Card>
      </div>

      {/* Sample Images */}
      <div className="mt-12">
        <h3 className="text-center mb-6">Or try with sample images</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
            "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
            "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
            "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&h=300&fit=crop&crop=face"
          ].map((src, index) => (
            <Card
              key={index}
              className="overflow-hidden cursor-pointer hover:scale-105 transition-transform"
              onClick={() => setPreviewImage(src)}
            >
              <div className="aspect-square">
                <ImageWithFallback
                  src={src}
                  alt={`Sample ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}