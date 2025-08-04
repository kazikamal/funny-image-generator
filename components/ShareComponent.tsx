import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { 
  Download, 
  Share2, 
  Facebook, 
  Twitter, 
  Instagram, 
  Copy,
  Heart,
  MessageCircle,
  Send,
  Star,
  RefreshCw
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { toast } from 'sonner@2.0.3';

interface ShareComponentProps {
  image: string;
  onStartOver: () => void;
}

export function ShareComponent({ image, onStartOver }: ShareComponentProps) {
  const [downloadFormat, setDownloadFormat] = useState('PNG');
  const [imageTitle, setImageTitle] = useState('My Funny Creation');
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async (format: string) => {
    setIsDownloading(true);
    // Simulate download process
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsDownloading(false);
    toast.success(`Image downloaded as ${format}!`);
  };

  const handleShare = (platform: string) => {
    const shareText = `Check out my funny creation made with FunnyPics! #FunnyPics #AI`;
    const shareUrl = window.location.href;
    
    let url = '';
    switch (platform) {
      case 'twitter':
        url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
        break;
      case 'facebook':
        url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;
        break;
      case 'instagram':
        toast.info('Download the image and share it on Instagram!');
        return;
    }
    
    if (url) {
      window.open(url, '_blank', 'width=600,height=400');
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied to clipboard!');
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="mb-4">🎉 Your Funny Masterpiece is Ready!</h1>
        <p className="text-gray-600">
          Share your creation with the world or download it to your device
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Final Image */}
        <Card className="p-6">
          <h3 className="mb-4">Final Result</h3>
          <div className="aspect-square rounded-lg overflow-hidden bg-gray-100 mb-4">
            <ImageWithFallback
              src={image}
              alt="Final funny image"
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Image Stats */}
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="text-center">
              <div className="flex items-center justify-center space-x-1 text-red-500 mb-1">
                <Heart className="w-4 h-4" />
                <span className="text-sm">248</span>
              </div>
              <p className="text-xs text-gray-500">Likes</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center space-x-1 text-blue-500 mb-1">
                <MessageCircle className="w-4 h-4" />
                <span className="text-sm">32</span>
              </div>
              <p className="text-xs text-gray-500">Comments</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center space-x-1 text-green-500 mb-1">
                <Share2 className="w-4 h-4" />
                <span className="text-sm">89</span>
              </div>
              <p className="text-xs text-gray-500">Shares</p>
            </div>
          </div>

          {/* Image Title */}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">Image Title</label>
            <Input
              value={imageTitle}
              onChange={(e) => setImageTitle(e.target.value)}
              placeholder="Give your creation a name..."
            />
          </div>
        </Card>

        {/* Share & Download Options */}
        <div className="space-y-6">
          {/* Download Section */}
          <Card className="p-6">
            <h3 className="mb-4">Download Your Image</h3>
            
            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Format</label>
              <div className="grid grid-cols-3 gap-2">
                {['PNG', 'JPG', 'WEBP'].map((format) => (
                  <Button
                    key={format}
                    variant={downloadFormat === format ? "default" : "outline"}
                    size="sm"
                    onClick={() => setDownloadFormat(format)}
                  >
                    {format}
                  </Button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Button
                onClick={() => handleDownload(downloadFormat)}
                disabled={isDownloading}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              >
                {isDownloading ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Downloading...
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4 mr-2" />
                    Download {downloadFormat}
                  </>
                )}
              </Button>

              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  onClick={() => handleDownload('HD')}
                  disabled={isDownloading}
                >
                  HD Quality
                </Button>
                <Button
                  variant="outline"
                  onClick={() => handleDownload('4K')}
                  disabled={isDownloading}
                >
                  4K Quality
                </Button>
              </div>
            </div>
          </Card>

          {/* Share Section */}
          <Card className="p-6">
            <h3 className="mb-4">Share Your Creation</h3>
            
            <div className="grid grid-cols-2 gap-3 mb-4">
              <Button
                variant="outline"
                onClick={() => handleShare('twitter')}
                className="flex items-center space-x-2"
              >
                <Twitter className="w-4 h-4 text-blue-400" />
                <span>Twitter</span>
              </Button>
              
              <Button
                variant="outline"
                onClick={() => handleShare('facebook')}
                className="flex items-center space-x-2"
              >
                <Facebook className="w-4 h-4 text-blue-600" />
                <span>Facebook</span>
              </Button>
              
              <Button
                variant="outline"
                onClick={() => handleShare('instagram')}
                className="flex items-center space-x-2"
              >
                <Instagram className="w-4 h-4 text-pink-600" />
                <span>Instagram</span>
              </Button>
              
              <Button
                variant="outline"
                onClick={copyToClipboard}
                className="flex items-center space-x-2"
              >
                <Copy className="w-4 h-4" />
                <span>Copy Link</span>
              </Button>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium mb-2">Share URL</label>
              <div className="flex space-x-2">
                <Input
                  value={`funnypics.com/share/${Math.random().toString(36).substr(2, 9)}`}
                  readOnly
                  className="flex-1"
                />
                <Button variant="outline" size="sm" onClick={copyToClipboard}>
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </Card>

          {/* Actions */}
          <Card className="p-6">
            <h3 className="mb-4">What's Next?</h3>
            
            <div className="space-y-3">
              <Button
                onClick={onStartOver}
                variant="outline"
                className="w-full justify-start"
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Create Another Masterpiece
              </Button>
              
              <Button
                variant="outline"
                className="w-full justify-start"
              >
                <Star className="w-4 h-4 mr-2" />
                Save to My Gallery
              </Button>
              
              <Button
                variant="outline"
                className="w-full justify-start"
              >
                <Send className="w-4 h-4 mr-2" />
                Send to Friends
              </Button>
            </div>
          </Card>

          {/* Achievement Badge */}
          <Card className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
            <div className="text-center">
              <div className="text-4xl mb-2">🏆</div>
              <h4 className="mb-2">Creativity Unlocked!</h4>
              <p className="text-sm text-gray-600 mb-3">
                You've created your first funny masterpiece with FunnyPics!
              </p>
              <Badge className="bg-purple-100 text-purple-700">
                First Creation Achievement
              </Badge>
            </div>
          </Card>
        </div>
      </div>

      {/* Similar Creations */}
      <Card className="p-6 mt-8">
        <h3 className="mb-6">Other Funny Creations You Might Like</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
            "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&crop=face",
            "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
            "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&h=300&fit=crop&crop=face"
          ].map((src, index) => (
            <Card key={index} className="overflow-hidden hover:scale-105 transition-transform cursor-pointer">
              <div className="aspect-square relative">
                <ImageWithFallback
                  src={src}
                  alt={`Creation ${index + 1}`}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-3">
                  <div className="flex items-center space-x-2 text-white text-sm">
                    <Heart className="w-4 h-4" />
                    <span>{Math.floor(Math.random() * 500) + 100}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Card>
    </div>
  );
}