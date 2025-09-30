import { Card, CardContent } from "../ui/card";
import { Sprout, Package, Truck, ShoppingCart, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

const steps = [
  {
    step: "01",
    icon: Sprout,
    title: "Source Verification",
    description: "Herbs and ingredients are verified at origin with GPS coordinates, soil quality, and farming practices recorded on blockchain."
  },
  {
    step: "02",
    icon: Package,
    title: "Processing & Manufacturing",
    description: "Every stage of processing is documented with batch numbers, quality checks, and compliance certifications."
  },
  {
    step: "03",
    icon: Truck,
    title: "Supply Chain Tracking",
    description: "Real-time tracking through distribution networks with temperature monitoring and handling verification."
  },
  {
    step: "04",
    icon: ShoppingCart,
    title: "Consumer Verification",
    description: "End consumers can scan QR codes to view complete product journey and verify authenticity instantly."
  }
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-16 lg:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center bg-blue-100 text-blue-800 px-3 py-1 rounded-full">
            <span className="text-sm">Simple Process</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl text-gray-900">
            How VedaTrace
            <span className="text-blue-600 block">Works</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
            Our four-step process ensures complete transparency and verification 
            throughout the entire Ayurvedic product lifecycle.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            {steps.map((step, index) => (
              <div key={index} className="flex items-start space-x-3 sm:space-x-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-blue-100 rounded-lg">
                    <step.icon className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
                  </div>
                </div>
                <div className="flex-grow min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-3 mb-2">
                    <span className="text-xs sm:text-sm text-blue-600 bg-blue-50 px-2 py-1 rounded w-fit">
                      Step {step.step}
                    </span>
                    <h3 className="text-lg sm:text-xl text-gray-900">{step.title}</h3>
                  </div>
                  <p className="text-sm sm:text-base text-gray-600">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:flex flex-shrink-0 pl-4">
                    <ArrowRight className="h-5 w-5 text-gray-400" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="relative">
            <Card className="overflow-hidden shadow-2xl border-0">
              <CardContent className="p-0">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1645839078449-124db8a049fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibG9ja2NoYWluJTIwdGVjaG5vbG9neSUyMG5ldHdvcmt8ZW58MXx8fHwxNzU5MTUzMTA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Blockchain technology network"
                  className="w-full h-64 object-cover"
                />
                <div className="p-6 bg-white">
                  <h4 className="text-lg text-gray-900 mb-2">Blockchain Technology</h4>
                  <p className="text-gray-600 text-sm">
                    Powered by immutable blockchain records that ensure data integrity 
                    and provide cryptographic proof of authenticity.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-100 rounded-full opacity-50"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-green-100 rounded-full opacity-50"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
