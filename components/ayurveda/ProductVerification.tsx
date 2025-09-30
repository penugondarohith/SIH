import { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { QrCode, Search, CheckCircle, MapPin, Calendar, User } from "lucide-react";

export function ProductVerification() {
  const [productId, setProductId] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationResult, setVerificationResult] = useState(null);

  const handleVerify = async () => {
    if (!productId.trim()) return;
    
    setIsVerifying(true);
    
    // Simulate API call
    setTimeout(() => {
      setVerificationResult({
        productName: "Organic Ashwagandha Capsules",
        batchNumber: "ASH2024-001",
        status: "verified",
        origin: "Kerala, India",
        harvestDate: "2024-01-15",
        manufacturer: "Himalaya Wellness",
        certifications: ["Organic", "GMP Certified", "AYUSH Approved"],
        journey: [
          { stage: "Cultivation", location: "Kerala Farms", date: "2024-01-15", status: "completed" },
          { stage: "Processing", location: "Bangalore Facility", date: "2024-02-01", status: "completed" },
          { stage: "Quality Check", location: "Mumbai Lab", date: "2024-02-05", status: "completed" },
          { stage: "Distribution", location: "Delhi Warehouse", date: "2024-02-10", status: "completed" }
        ]
      });
      setIsVerifying(false);
    }, 2000);
  };

  return (
    <section id="verify" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-16">
          <div className="inline-flex items-center bg-purple-100 text-purple-800 px-3 py-1 rounded-full">
            <QrCode className="h-4 w-4 mr-2" />
            <span className="text-sm">Product Verification</span>
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-5xl text-gray-900">
            Verify Your
            <span className="text-purple-600 block">Ayurvedic Products</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto">
            Enter your product ID or scan the QR code to instantly verify 
            authenticity and view the complete supply chain journey.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="text-center">Product Verification Tool</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col gap-4 mb-6">
                <div className="w-full">
                  <Input
                    placeholder="Enter Product ID or Batch Number"
                    value={productId}
                    onChange={(e) => setProductId(e.target.value)}
                    className="h-12 w-full"
                  />
                </div>
                <Button 
                  onClick={handleVerify}
                  disabled={isVerifying || !productId.trim()}
                  size="lg"
                  className="bg-purple-600 hover:bg-purple-700 w-full sm:w-auto"
                >
                  {isVerifying ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Verifying...
                    </div>
                  ) : (
                    <>
                      <Search className="mr-2 h-4 w-4" />
                      Verify Product
                    </>
                  )}
                </Button>
              </div>
              
              <div className="text-center">
                <Button variant="outline" className="inline-flex items-center">
                  <QrCode className="mr-2 h-4 w-4" />
                  Scan QR Code
                </Button>
              </div>
            </CardContent>
          </Card>

          {verificationResult && (
            <Card className="border-green-200 bg-green-50">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center text-green-800">
                    <CheckCircle className="mr-2 h-5 w-5" />
                    Product Verified
                  </CardTitle>
                  <Badge className="bg-green-600">Authentic</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="text-lg text-gray-900">Product Information</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Product:</span>
                        <span className="text-gray-900">{verificationResult.productName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Batch:</span>
                        <span className="text-gray-900">{verificationResult.batchNumber}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Origin:</span>
                        <span className="text-gray-900 flex items-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {verificationResult.origin}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Harvest:</span>
                        <span className="text-gray-900 flex items-center">
                          <Calendar className="h-4 w-4 mr-1" />
                          {verificationResult.harvestDate}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Manufacturer:</span>
                        <span className="text-gray-900 flex items-center">
                          <User className="h-4 w-4 mr-1" />
                          {verificationResult.manufacturer}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-lg text-gray-900">Certifications</h4>
                    <div className="flex flex-wrap gap-2">
                      {verificationResult.certifications.map((cert, index) => (
                        <Badge key={index} variant="secondary">{cert}</Badge>
                      ))}
                    </div>
                    
                    <h4 className="text-lg text-gray-900 pt-4">Supply Chain Journey</h4>
                    <div className="space-y-3">
                      {verificationResult.journey.map((step, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                          <div className="flex-grow">
                            <div className="flex justify-between items-center">
                              <span className="text-sm text-gray-900">{step.stage}</span>
                              <span className="text-xs text-gray-500">{step.date}</span>
                            </div>
                            <div className="text-xs text-gray-600">{step.location}</div>
                          </div>
                          <CheckCircle className="h-4 w-4 text-green-600" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </section>
  );
}
