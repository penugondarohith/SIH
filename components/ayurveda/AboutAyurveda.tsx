import { Card, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { Heart, Brain, Leaf, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "../figma/ImageWithFallback";

const benefits = [
  {
    icon: Heart,
    title: "Holistic Wellness",
    description: "Ayurveda treats the whole person, not just symptoms, promoting overall health and balance."
  },
  {
    icon: Brain,
    title: "Natural Healing",
    description: "Uses natural herbs and remedies that work in harmony with your body's natural processes."
  },
  {
    icon: Leaf,
    title: "Sustainable Practice",
    description: "Ancient wisdom meets modern sustainability for environmentally conscious healthcare."
  }
];

export function AboutAyurveda() {
  return (
    <section id="about" className="py-16 lg:py-24 bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center bg-green-100 text-green-800 px-3 py-1 rounded-full">
                <Leaf className="h-4 w-4 mr-2" />
                <span className="text-sm">Ancient Wisdom</span>
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-5xl text-gray-900">
                Why Ayurveda
                <span className="text-green-600 block">Matters Today</span>
              </h2>
              <p className="text-base sm:text-lg text-gray-600">
                Ayurveda, the world's oldest healthcare system, offers time-tested 
                solutions for modern wellness challenges. Our traceability system 
                ensures you receive authentic Ayurvedic products with verified origins.
              </p>
            </div>

            <div className="space-y-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start space-x-3 sm:space-x-4">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 bg-green-100 rounded-lg">
                      <benefit.icon className="h-4 w-4 sm:h-5 sm:w-5 text-green-600" />
                    </div>
                  </div>
                  <div className="space-y-1 min-w-0">
                    <h3 className="text-base sm:text-lg text-gray-900">{benefit.title}</h3>
                    <p className="text-sm sm:text-base text-gray-600">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <Button size="lg" className="bg-green-600 hover:bg-green-700">
                Learn More About Ayurveda
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="space-y-6">
            <Card className="overflow-hidden shadow-lg border-0">
              <CardContent className="p-0">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1729324738509-7935838d5ef9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwd2VsbG5lc3MlMjBzcGElMjBwcm9kdWN0c3xlbnwxfHx8fDE3NTkxNTMxMTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Natural wellness and spa products"
                  className="w-full h-64 object-cover"
                />
                <div className="p-6 bg-white">
                  <h4 className="text-lg text-gray-900 mb-2">Pure & Natural</h4>
                  <p className="text-gray-600 text-sm">
                    Every product in our ecosystem is sourced from verified organic farms 
                    and processed using traditional Ayurvedic methods.
                  </p>
                </div>
              </CardContent>
            </Card>

            <Card className="overflow-hidden shadow-lg border-0">
              <CardContent className="p-0">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758543102397-e14b5dfdd8bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXBwbHklMjBjaGFpbiUyMGxvZ2lzdGljcyUyMHRyYWNraW5nfGVufDF8fHx8MTc1OTE1MzEwN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Supply chain and logistics tracking"
                  className="w-full h-48 object-cover"
                />
                <div className="p-6 bg-white">
                  <h4 className="text-lg text-gray-900 mb-2">Transparent Supply Chain</h4>
                  <p className="text-gray-600 text-sm">
                    Track every step from seed to shelf with our advanced 
                    blockchain-powered traceability system.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mt-16 bg-white rounded-2xl p-6 sm:p-8 shadow-lg border">
          <div className="text-center space-y-4">
            <h3 className="text-xl sm:text-2xl text-gray-900">
              Join the Ayurveda Revolution
            </h3>
            <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
              Be part of a growing community that values authentic, traceable, 
              and sustainable Ayurvedic products. Start your wellness journey today.
            </p>
            <div className="pt-4">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 w-full sm:w-auto">
                Get Started Now
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
