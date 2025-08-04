import React, { useState } from 'react';
import { ImageUpload } from './components/ImageUpload';
import { EffectGallery } from './components/EffectGallery';
import { ImageEditor } from './components/ImageEditor';
import { ShareComponent } from './components/ShareComponent';
import { SignIn } from './components/SignIn';
import { SignUp } from './components/SignUp';
import { Button } from './components/ui/button';
import { Card } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Upload, Zap, Edit3, Share2, User, Menu, X, LogOut } from 'lucide-react';

export default function App() {
  const [currentStep, setCurrentStep] = useState('landing');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [selectedEffect, setSelectedEffect] = useState<string | null>(null);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userProfile, setUserProfile] = useState<{name: string; email: string} | null>(null);

  const handleImageUpload = (imageUrl: string) => {
    setUploadedImage(imageUrl);
    setCurrentStep('effects');
  };

  const handleEffectSelect = (effect: string) => {
    setSelectedEffect(effect);
    setCurrentStep('editor');
  };

  const handleImageEdit = (editedImageUrl: string) => {
    setEditedImage(editedImageUrl);
    setCurrentStep('share');
  };

  const resetToStart = () => {
    setCurrentStep('landing');
    setUploadedImage(null);
    setSelectedEffect(null);
    setEditedImage(null);
  };

  const handleSignInSuccess = () => {
    setIsAuthenticated(true);
    setUserProfile({ name: 'John Doe', email: 'john@example.com' });
    setCurrentStep('landing');
  };

  const handleSignUpSuccess = () => {
    setIsAuthenticated(true);
    setUserProfile({ name: 'New User', email: 'user@example.com' });
    setCurrentStep('landing');
  };

  const handleSignOut = () => {
    setIsAuthenticated(false);
    setUserProfile(null);
    resetToStart();
  };

  const renderNavigation = () => (
    <nav className="border-b bg-white/95 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold">FunnyPics</span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Button variant="ghost" onClick={resetToStart}>Home</Button>
            <Button variant="ghost">Gallery</Button>
            <Button variant="ghost">How it Works</Button>
            
            {isAuthenticated ? (
              <div className="flex items-center space-x-4">
                <span className="text-sm text-gray-600">
                  Welcome, {userProfile?.name}!
                </span>
                <Button variant="outline" onClick={handleSignOut} className="space-x-2">
                  <LogOut className="w-4 h-4" />
                  <span>Sign Out</span>
                </Button>
              </div>
            ) : (
              <Button 
                variant="outline" 
                onClick={() => setCurrentStep('signin')}
                className="space-x-2"
              >
                <User className="w-4 h-4" />
                <span>Sign In</span>
              </Button>
            )}
          </div>

          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t bg-white py-4">
            <div className="flex flex-col space-y-2">
              <Button variant="ghost" className="justify-start" onClick={resetToStart}>Home</Button>
              <Button variant="ghost" className="justify-start">Gallery</Button>
              <Button variant="ghost" className="justify-start">How it Works</Button>
              
              {isAuthenticated ? (
                <>
                  <div className="px-4 py-2 text-sm text-gray-600">
                    Welcome, {userProfile?.name}!
                  </div>
                  <Button 
                    variant="outline" 
                    className="justify-start space-x-2" 
                    onClick={handleSignOut}
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </Button>
                </>
              ) : (
                <Button 
                  variant="outline" 
                  className="justify-start space-x-2"
                  onClick={() => setCurrentStep('signin')}
                >
                  <User className="w-4 h-4" />
                  <span>Sign In</span>
                </Button>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );

  const renderLandingPage = () => (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50">
      {renderNavigation()}
      
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
        <div className="text-center mb-12">
          <Badge className="mb-4 bg-purple-100 text-purple-700 border-purple-200">
            AI-Powered Image Magic ✨
          </Badge>
          <h1 className="text-4xl lg:text-6xl mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Transform Your Photos Into
            <br />
            Hilarious Masterpieces
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Upload any image and watch as our AI transforms it with funny effects, meme templates, 
            face distortions, and creative filters. Perfect for social media and sharing laughs!
          </p>
          
          {isAuthenticated ? (
            <Button 
              size="lg" 
              onClick={() => setCurrentStep('upload')}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4"
            >
              <Upload className="w-5 h-5 mr-2" />
              Start Creating Magic
            </Button>
          ) : (
            <div className="space-y-4">
              <Button 
                size="lg" 
                onClick={() => setCurrentStep('signin')}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4"
              >
                <User className="w-5 h-5 mr-2" />
                Sign In to Get Started
              </Button>
              <div className="text-sm text-gray-500">
                or{' '}
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={() => setCurrentStep('signup')}
                  className="text-purple-600 hover:text-purple-700 p-0 h-auto"
                >
                  create a free account
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Upload className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="mb-2">Easy Upload</h3>
            <p className="text-gray-600">Upload from your device or take a photo directly with your camera</p>
          </Card>
          
          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Zap className="w-6 h-6 text-pink-600" />
            </div>
            <h3 className="mb-2">AI Effects</h3>
            <p className="text-gray-600">Choose from dozens of funny effects, meme templates, and distortions</p>
          </Card>
          
          <Card className="p-6 text-center hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Share2 className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="mb-2">Share Instantly</h3>
            <p className="text-gray-600">Download or share directly to social media platforms</p>
          </Card>
        </div>

        {/* Sample Gallery */}
        <div className="text-center mb-8">
          <h2 className="mb-8">See What Others Have Created</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <Card key={i} className="overflow-hidden hover:scale-105 transition-transform">
                <div className="aspect-square bg-gradient-to-br from-purple-200 to-pink-200 flex items-center justify-center">
                  <span className="text-gray-500">Sample {i}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section for non-authenticated users */}
        {!isAuthenticated && (
          <Card className="p-8 text-center bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
            <h3 className="mb-4">Ready to Create Something Amazing?</h3>
            <p className="text-gray-600 mb-6">
              Join thousands of creators making hilarious content with FunnyPics AI
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => setCurrentStep('signup')}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
              >
                Create Free Account
              </Button>
              <Button 
                variant="outline" 
                onClick={() => setCurrentStep('signin')}
              >
                I Already Have an Account
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  );

  const renderProgressIndicator = () => {
    const steps = [
      { key: 'upload', label: 'Upload', icon: Upload },
      { key: 'effects', label: 'Effects', icon: Zap },
      { key: 'editor', label: 'Edit', icon: Edit3 },
      { key: 'share', label: 'Share', icon: Share2 },
    ];

    return (
      <div className="bg-white border-b sticky top-16 z-40">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isActive = currentStep === step.key;
              const isCompleted = steps.findIndex(s => s.key === currentStep) > index;
              
              return (
                <div key={step.key} className="flex items-center">
                  <div className={`flex items-center space-x-2 ${
                    isActive ? 'text-purple-600' : isCompleted ? 'text-green-600' : 'text-gray-400'
                  }`}>
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                      isActive ? 'border-purple-600 bg-purple-50' : 
                      isCompleted ? 'border-green-600 bg-green-50' : 'border-gray-300'
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="hidden sm:block font-medium">{step.label}</span>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`w-8 h-px mx-4 ${
                      isCompleted ? 'bg-green-600' : 'bg-gray-300'
                    }`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  // Authentication flows
  if (currentStep === 'signin') {
    return (
      <SignIn
        onSignInSuccess={handleSignInSuccess}
        onSwitchToSignUp={() => setCurrentStep('signup')}
        onBackToHome={() => setCurrentStep('landing')}
      />
    );
  }

  if (currentStep === 'signup') {
    return (
      <SignUp
        onSignUpSuccess={handleSignUpSuccess}
        onSwitchToSignIn={() => setCurrentStep('signin')}
        onBackToHome={() => setCurrentStep('landing')}
      />
    );
  }

  if (currentStep === 'landing') {
    return renderLandingPage();
  }

  // Redirect to sign in if not authenticated and trying to access app features
  if (!isAuthenticated && ['upload', 'effects', 'editor', 'share'].includes(currentStep)) {
    return (
      <SignIn
        onSignInSuccess={handleSignInSuccess}
        onSwitchToSignUp={() => setCurrentStep('signup')}
        onBackToHome={() => setCurrentStep('landing')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {renderNavigation()}
      {renderProgressIndicator()}
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <Button variant="outline" onClick={resetToStart} className="mb-4">
            ← Back to Home
          </Button>
        </div>

        {currentStep === 'upload' && (
          <ImageUpload onImageUpload={handleImageUpload} />
        )}
        
        {currentStep === 'effects' && uploadedImage && (
          <EffectGallery 
            image={uploadedImage} 
            onEffectSelect={handleEffectSelect}
          />
        )}
        
        {currentStep === 'editor' && uploadedImage && selectedEffect && (
          <ImageEditor 
            image={uploadedImage}
            effect={selectedEffect}
            onImageEdit={handleImageEdit}
          />
        )}
        
        {currentStep === 'share' && editedImage && (
          <ShareComponent 
            image={editedImage}
            onStartOver={resetToStart}
          />
        )}
      </div>
    </div>
  );
}