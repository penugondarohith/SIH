import { Button } from "../ui/button";
import { ArrowRight, Shield, Leaf, QrCode } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-gradient-to-br from-green-50 to-blue-50 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center bg-green-100 text-green-800 px-3 py-1 rounded-full">
                <Leaf className="h-4 w-4 mr-2" />
                <span className="text-sm">Blockchain-Powered Ayurveda Traceability</span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-6xl leading-tight text-gray-900">
                <span className="text-green-600">VedaTrace</span>
              </h1>
              <p className="text-base sm:text-lg text-gray-600 max-w-xl">
                Track your Ayurvedic products from source to shelf. Ensure authenticity, 
                quality, and transparency with blockchain-powered traceability technology.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-green-600 hover:bg-green-700">
                Start Tracking
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg">
                <QrCode className="mr-2 h-4 w-4" />
                Verify Product
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-8 pt-4">
              <div className="flex items-center">
                <Shield className="h-4 w-4 sm:h-5 sm:w-5 text-green-600 mr-2" />
                <span className="text-xs sm:text-sm text-gray-600">100% Authentic</span>
              </div>
              <div className="flex items-center">
                <div className="h-4 w-4 sm:h-5 sm:w-5 bg-blue-600 rounded mr-2"></div>
                <span className="text-xs sm:text-sm text-gray-600">Blockchain Secured</span>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-square relative rounded-2xl overflow-hidden bg-gradient-to-br from-green-100 to-blue-100">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1748143175808-712056f80b5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxheXVydmVkYSUyMGhlcmJzJTIwbmF0dXJhbCUyMG1lZGljaW5lfGVufDF8fHx8MTc1OTEyMjc3MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Ayurvedic herbs and natural medicine"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            
            {/* Floating cards */}
            <div className="absolute -top-4 -right-4 bg-white rounded-lg shadow-lg p-3 border">
              <div className="flex items-center space-x-2">
                <div className="h-2 w-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs text-gray-600">Live Tracking</span>
              </div>
            </div>
            
            <div className="absolute -bottom-4 -left-4 bg-white rounded-lg shadow-lg p-3 border">
              <div className="flex items-center space-x-2">
                <Shield className="h-4 w-4 text-blue-600" />
                <span className="text-xs text-gray-600">Verified Origin</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
