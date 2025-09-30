import { Card, CardContent } from "../ui/card";
import { Shield, Eye, Leaf, Lock, Globe, Users } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Authenticity Guarantee",
    description: "Blockchain-verified authenticity ensures every product is genuine and untampered."
  },
  {
    icon: Eye,
    title: "Full Transparency",
    description: "Track the complete journey from herb cultivation to final product delivery."
  },
  {
    icon: Leaf,
    title: "Sustainable Sourcing",
    description: "Verify sustainable and ethical sourcing practices for all Ayurvedic ingredients."
  },
  {
    icon: Lock,
    title: "Immutable Records",
    description: "Tamper-proof blockchain technology ensures data integrity and trust."
  },
  {
    icon: Globe,
    title: "Global Tracking",
    description: "Monitor products across international supply chains with real-time updates."
  },
  {
    icon: Users,
    title: "Multi-Stakeholder",
    description: "Connect farmers, manufacturers, distributors, and consumers in one ecosystem."
  }
];

export function Features() {
  return (
    <section id="features" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center bg-green-100 text-green-800 px-3 py-1 rounded-full">
            <span className="text-sm">Why Choose VedaTrace</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl text-gray-900">
            Advanced Features for
            <span className="text-green-600 block">Complete Traceability</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
            Our comprehensive platform provides end-to-end visibility and verification 
            for the entire Ayurvedic supply chain ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 border-0 shadow-md hover:-translate-y-1">
              <CardContent className="p-8">
                <div className="space-y-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-lg group-hover:bg-green-600 transition-colors">
                    <feature.icon className="h-6 w-6 text-green-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl text-gray-900">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">
                    {feature.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-6 sm:space-y-0 sm:space-x-8 bg-gray-50 rounded-lg p-6">
            <div className="text-center">
              <div className="text-xl sm:text-2xl text-green-600">10,000+</div>
              <div className="text-xs sm:text-sm text-gray-600">Products Tracked</div>
            </div>
            <div className="hidden sm:block h-8 w-px bg-gray-300"></div>
            <div className="text-center">
              <div className="text-xl sm:text-2xl text-green-600">500+</div>
              <div className="text-xs sm:text-sm text-gray-600">Verified Suppliers</div>
            </div>
            <div className="hidden sm:block h-8 w-px bg-gray-300"></div>
            <div className="text-center">
              <div className="text-xl sm:text-2xl text-green-600">99.9%</div>
              <div className="text-xs sm:text-sm text-gray-600">Accuracy Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
