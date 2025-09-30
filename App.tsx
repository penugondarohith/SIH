import { useState } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { LandingPage } from "./components/LandingPage";
import { AuthPage } from "./components/AuthPage";
import { FarmerPortal } from "./components/FarmerPortal";
import { PharmaPortal } from "./components/PharmaPortal";
import { AIAssistant } from "./components/AIAssistant";
import { VoiceFormProvider, useVoiceForm } from "./components/VoiceFormContext";
import { Toaster } from "./components/ui/sonner";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";

// Import Ayurveda components from the original project
import { Hero as AyurvedaHero } from "./components/ayurveda/Hero";
import { Features as AyurvedaFeatures } from "./components/ayurveda/Features";
import { HowItWorks as AyurvedaHowItWorks } from "./components/ayurveda/HowItWorks";
import { ProductVerification as AyurvedaProductVerification } from "./components/ayurveda/ProductVerification";
import { AboutAyurveda } from "./components/ayurveda/AboutAyurveda";

type Page = 'home' | 'about' | 'login' | 'signup' | 'farmer-portal' | 'pharma-portal' | 'ayurveda' | 'veritas';
type UserType = 'farmer' | 'pharma' | null;

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userType, setUserType] = useState<UserType>(null);
  const [signupUserType, setSignupUserType] = useState<'farmer' | 'pharma' | undefined>();
  const { updateFormField } = useVoiceForm();

  const handleNavigate = (page: string, targetUserType?: 'farmer' | 'pharma') => {
    if (page === 'logout') {
      setIsLoggedIn(false);
      setUserType(null);
      setCurrentPage('home');
      return;
    }

    if (page === 'signup' && targetUserType) {
      setSignupUserType(targetUserType);
    }

    setCurrentPage(page as Page);
  };

  const handleLogin = (loginUserType: 'farmer' | 'pharma') => {
    setIsLoggedIn(true);
    setUserType(loginUserType);
  };

  const handleFormFill = (fieldName: string, value: any) => {
    updateFormField(fieldName, value);
  };

  const getFormContext = (): 'farmer' | 'pharma' | 'auth' | null => {
    if (currentPage === 'farmer-portal') return 'farmer';
    if (currentPage === 'pharma-portal') return 'pharma';
    if (currentPage === 'login' || currentPage === 'signup') return 'auth';
    return null;
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <LandingPage onNavigate={handleNavigate} />;
      
      case 'about':
        return (
          <div className="min-h-screen py-20 relative">
            <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/30"></div>
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="text-center mb-16">
                <div className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 border border-blue-200/50 mb-6">
                  <span className="text-sm font-medium text-slate-700">About Our Platform</span>
                </div>
                <h1 className="text-5xl font-bold text-slate-900 mb-6">
                  Redefining <span className="text-gradient">Agricultural Innovation</span>
                </h1>
              </div>
              
              {/* Hero Image Section */}
              <div className="mb-16 relative overflow-hidden rounded-3xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1725306148733-1db40293fbde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMGFncmljdWx0dXJlJTIwaW5ub3ZhdGlvbnxlbnwxfHx8fDE3NTkxNTAxNjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Sustainable agriculture innovation"
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end">
                  <div className="p-8">
                    <h2 className="text-3xl font-bold text-white mb-2">Transforming Agriculture Through Technology</h2>
                    <p className="text-white/90 text-lg">Where innovation meets tradition in agricultural excellence</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                <div className="space-y-6">
                  <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-veritas">
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h3>
                    <p className="text-lg text-slate-600 leading-relaxed">
                      We are pioneering the future of agricultural commerce by creating intelligent connections 
                      between innovative farmers and forward-thinking pharmaceutical companies. We envision a world 
                      where sustainable agriculture meets cutting-edge technology.
                    </p>
                  </div>
                  
                  <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-veritas">
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h3>
                    <p className="text-lg text-slate-600 leading-relaxed">
                      To build the most trusted, transparent, and efficient global marketplace for premium 
                      agricultural products. We empower farmers with advanced tools and connect them directly 
                      with verified pharmaceutical partners through our revolutionary platform.
                    </p>
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-veritas">
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">Innovation First</h3>
                    <p className="text-lg text-slate-600 leading-relaxed">
                      Through AI-powered assistance, real-time quality verification, and blockchain-inspired 
                      transparency, our platform represents the next evolution in agricultural technology and 
                      pharmaceutical sourcing.
                    </p>
                  </div>
                  
                  <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-veritas">
                    <h3 className="text-2xl font-bold text-slate-900 mb-4">Global Impact</h3>
                    <p className="text-lg text-slate-600 leading-relaxed">
                      By eliminating intermediaries and ensuring quality excellence, we're creating sustainable 
                      economic opportunities for farmers while enabling pharmaceutical companies to access 
                      premium ingredients with complete confidence.
                    </p>
                  </div>
                </div>
              </div>

              {/* Platform Showcase */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden shadow-veritas card-hover">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1676994174279-102e0abff98f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZXJiYWwlMjBtZWRpY2luZSUyMGZhcm1pbmd8ZW58MXx8fHwxNzU5MTUwMTYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Herbal medicine farming"
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="font-bold text-slate-900 mb-2">Veritas Platform</h3>
                    <p className="text-slate-600">Advanced agricultural marketplace connecting farmers with pharmaceutical companies</p>
                    <button 
                      onClick={() => setCurrentPage('veritas')}
                      className="mt-4 text-blue-600 hover:text-blue-800 font-medium"
                    >
                      Explore Veritas →
                    </button>
                  </div>
                </div>

                <div className="bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden shadow-veritas card-hover">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1748143175808-712056f80b5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxheXVydmVkYSUyMGhlcmJzJTIwbmF0dXJhbCUyMG1lZGljaW5lfGVufDF8fHx8MTc1OTEyMjc3MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                    alt="Ayurvedic herbs and natural medicine"
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="font-bold text-slate-900 mb-2">Ayurveda Traceability</h3>
                    <p className="text-slate-600">Blockchain-powered traceability for authentic Ayurvedic products</p>
                    <button 
                      onClick={() => setCurrentPage('ayurveda')}
                      className="mt-4 text-green-600 hover:text-green-800 font-medium"
                    >
                      Explore Ayurveda →
                    </button>
                  </div>
                </div>
              </div>
              
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-12 shadow-veritas-lg text-center">
                <h2 className="text-3xl font-bold text-slate-900 mb-6">
                  Building the Future of <span className="text-gradient">Agricultural Commerce</span>
                </h2>
                <p className="text-xl text-slate-600 max-w-4xl mx-auto leading-relaxed">
                  Our platform combines decades of agricultural expertise with cutting-edge technology to create 
                  an ecosystem where quality, sustainability, and innovation converge. Join us in revolutionizing 
                  how the world sources and trades premium agricultural products.
                </p>
              </div>
            </div>
          </div>
        );
      
      case 'ayurveda':
        return (
          <div className="min-h-screen bg-white">
            <AyurvedaHero />
            <AyurvedaFeatures />
            <AyurvedaHowItWorks />
            <AyurvedaProductVerification />
            <AboutAyurveda />
          </div>
        );
      
      case 'veritas':
        return <LandingPage onNavigate={handleNavigate} />;
      
      case 'login':
        return (
          <AuthPage
            mode="login"
            onNavigate={handleNavigate}
            onLogin={handleLogin}
          />
        );
      
      case 'signup':
        return (
          <AuthPage
            mode="signup"
            userType={signupUserType}
            onNavigate={handleNavigate}
            onLogin={handleLogin}
          />
        );
      
      case 'farmer-portal':
        if (!isLoggedIn || userType !== 'farmer') {
          return (
            <AuthPage
              mode="login"
              userType="farmer"
              onNavigate={handleNavigate}
              onLogin={handleLogin}
            />
          );
        }
        return <FarmerPortal />;
      
      case 'pharma-portal':
        if (!isLoggedIn || userType !== 'pharma') {
          return (
            <AuthPage
              mode="login"
              userType="pharma"
              onNavigate={handleNavigate}
              onLogin={handleLogin}
            />
          );
        }
        return <PharmaPortal />;
      
      default:
        return <LandingPage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        isLoggedIn={isLoggedIn}
        userType={userType}
      />
      
      <main className="flex-1">
        {renderPage()}
      </main>
      
      <Footer />
      
      {/* AI Assistant - Always available */}
      <AIAssistant 
        onNavigate={handleNavigate} 
        onFormFill={handleFormFill}
        formContext={getFormContext()}
      />
      
      {/* Toast notifications */}
      <Toaster position="top-right" />
    </div>
  );
}

export default function App() {
  return (
    <VoiceFormProvider>
      <AppContent />
    </VoiceFormProvider>
  );
}