import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { QRCodeGenerator } from "./QRCodeGenerator";
import { verifyProductAuthenticity, parseProductId } from "./BlockchainUtils";
import { toast } from "sonner";

interface ProductData {
  productId: string;
  herbName: string;
  farmerName: string;
  farmerLocation: string;
  yieldDate: string;
  qualityGrade: string;
  certifications: string[];
  blockHash: string;
  timestamp: string;
  transactionId: string;
  herbType: string;
  quantity: number;
  unit: string;
  components: string;
}

interface ProductVerificationProps {
  mode?: 'verify' | 'display';
  productData?: ProductData;
  trigger?: React.ReactNode;
}

export function ProductVerification({ mode = 'verify', productData, trigger }: ProductVerificationProps) {
  const [verificationId, setVerificationId] = useState('');
  const [verificationResult, setVerificationResult] = useState<any>(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [mockProductData, setMockProductData] = useState<ProductData | null>(null);

  // Mock product database (in production, this would be fetched from blockchain)
  const mockProducts: { [key: string]: ProductData } = {
    'VRT-ASH-2024-A1B2C3D4': {
      productId: 'VRT-ASH-2024-A1B2C3D4',
      herbName: 'Ashwagandha',
      farmerName: 'Rajesh Kumar',
      farmerLocation: 'Rajasthan, India',
      yieldDate: '2024-01-15',
      qualityGrade: 'A+',
      certifications: ['Organic', 'FSSAI', 'AYUSH'],
      blockHash: '0xa1b2c3d4e5f6789012345678901234567890abcdef',
      timestamp: '2024-01-20T10:30:00.000Z',
      transactionId: 'txn_18f2a5b3_a1b2c3d4',
      herbType: 'Medicinal',
      quantity: 100,
      unit: 'kg',
      components: 'Withanolides, Alkaloids'
    },
    'VRT-TUL-2024-E5F6G7H8': {
      productId: 'VRT-TUL-2024-E5F6G7H8',
      herbName: 'Tulsi',
      farmerName: 'Priya Sharma',
      farmerLocation: 'Uttar Pradesh, India',
      yieldDate: '2024-02-01',
      qualityGrade: 'A',
      certifications: ['Organic', 'AYUSH'],
      blockHash: '0xe5f6g7h8i9j0123456789012345678901234567890',
      timestamp: '2024-02-05T14:15:00.000Z',
      transactionId: 'txn_18f2a5b3_e5f6g7h8',
      herbType: 'Aromatic',
      quantity: 50,
      unit: 'kg',
      components: 'Eugenol, Camphor'
    }
  };

  const handleVerification = async () => {
    if (!verificationId.trim()) {
      toast.error("Please enter a product ID to verify");
      return;
    }

    setIsVerifying(true);
    
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const verification = verifyProductAuthenticity(verificationId);
      const productInfo = parseProductId(verificationId);
      
      if (verification.isValid && mockProducts[verificationId]) {
        const product = mockProducts[verificationId];
        setMockProductData(product);
        setVerificationResult({
          ...verification,
          product
        });
        toast.success("Product verified successfully!");
      } else if (verification.isValid) {
        setVerificationResult({
          ...verification,
          product: null,
          message: "Product ID format is valid but product not found in database"
        });
        toast.warning("Product ID not found in database");
      } else {
        setVerificationResult({
          ...verification,
          product: null,
          message: "Invalid product ID format"
        });
        toast.error("Invalid product ID format");
      }
    } catch (error) {
      toast.error("Verification failed. Please try again.");
    } finally {
      setIsVerifying(false);
    }
  };

  const resetVerification = () => {
    setVerificationId('');
    setVerificationResult(null);
    setMockProductData(null);
  };

  if (mode === 'display' && productData) {
    return (
      <Dialog>
        <DialogTrigger asChild>
          {trigger || (
            <Button variant="outline" size="sm">
              <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              View QR Code
            </Button>
          )}
        </DialogTrigger>
        <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Product Blockchain Verification</DialogTitle>
            <DialogDescription>
              Complete traceability information for this product
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <QRCodeGenerator 
                data={{
                  productId: productData.productId,
                  herbName: productData.herbName,
                  farmerName: productData.farmerName,
                  farmerLocation: productData.farmerLocation,
                  yieldDate: productData.yieldDate,
                  qualityGrade: productData.qualityGrade,
                  certifications: productData.certifications,
                  blockHash: productData.blockHash,
                  timestamp: productData.timestamp,
                  transactionId: productData.transactionId
                }}
                size={250}
                className="mx-auto"
              />
            </div>
            
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Product Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <span className="font-medium text-gray-700">Product ID:</span>
                      <div className="text-gray-900 font-mono text-xs break-all">{productData.productId}</div>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Herb:</span>
                      <div className="text-gray-900">{productData.herbName}</div>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Type:</span>
                      <div className="text-gray-900">{productData.herbType}</div>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Quantity:</span>
                      <div className="text-gray-900">{productData.quantity} {productData.unit}</div>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Quality:</span>
                      <Badge variant="outline" className="ml-1">{productData.qualityGrade}</Badge>
                    </div>
                    <div>
                      <span className="font-medium text-gray-700">Yield Date:</span>
                      <div className="text-gray-900">{new Date(productData.yieldDate).toLocaleDateString()}</div>
                    </div>
                  </div>
                  
                  <div>
                    <span className="font-medium text-gray-700">Components:</span>
                    <div className="text-gray-900 text-sm">{productData.components}</div>
                  </div>
                  
                  <div>
                    <span className="font-medium text-gray-700">Certifications:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {productData.certifications.map((cert) => (
                        <Badge key={cert} variant="secondary" className="text-xs">{cert}</Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Farmer Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div>
                    <span className="font-medium text-gray-700">Name:</span>
                    <div className="text-gray-900">{productData.farmerName}</div>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Location:</span>
                    <div className="text-gray-900">{productData.farmerLocation}</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        {trigger || (
          <Button variant="outline">
            <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            Verify Product
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Product Verification</DialogTitle>
          <DialogDescription>
            Enter a product ID to verify its authenticity and view traceability information
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="verification-id">Product ID</Label>
            <div className="flex gap-2">
              <Input
                id="verification-id"
                placeholder="Enter product ID (e.g., VRT-ASH-2024-A1B2C3D4)"
                value={verificationId}
                onChange={(e) => setVerificationId(e.target.value)}
                className="font-mono"
              />
              <Button 
                onClick={handleVerification} 
                disabled={isVerifying}
                className="shrink-0"
              >
                {isVerifying ? (
                  <svg className="h-4 w-4 animate-spin mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                ) : (
                  <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                )}
                Verify
              </Button>
            </div>
          </div>
          
          {verificationResult && (
            <Card className={`${verificationResult.isValid ? 'border-green-200 bg-green-50' : 'border-red-200 bg-red-50'}`}>
              <CardHeader>
                <CardTitle className={`text-lg flex items-center gap-2 ${verificationResult.isValid ? 'text-green-800' : 'text-red-800'}`}>
                  {verificationResult.isValid ? (
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  ) : (
                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  )}
                  {verificationResult.isValid ? 'Product Verified' : 'Verification Failed'}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-sm space-y-2">
                  <div className="flex justify-between">
                    <span className="font-medium">Confidence Score:</span>
                    <Badge variant={verificationResult.confidence > 0.8 ? "default" : "destructive"}>
                      {Math.round(verificationResult.confidence * 100)}%
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Network:</span>
                    <span className="text-gray-600">{verificationResult.blockchainNetwork}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Verified At:</span>
                    <span className="text-gray-600">{new Date(verificationResult.verificationTime).toLocaleString()}</span>
                  </div>
                </div>
                
                {verificationResult.message && (
                  <div className="text-sm text-gray-600 mt-2">
                    {verificationResult.message}
                  </div>
                )}
                
                {mockProductData && (
                  <div className="border-t pt-3 mt-3">
                    <h4 className="font-medium text-gray-900 mb-2">Product Details</h4>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <span className="font-medium text-gray-700">Herb:</span>
                        <div className="text-gray-900">{mockProductData.herbName}</div>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">Farmer:</span>
                        <div className="text-gray-900">{mockProductData.farmerName}</div>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">Location:</span>
                        <div className="text-gray-900">{mockProductData.farmerLocation}</div>
                      </div>
                      <div>
                        <span className="font-medium text-gray-700">Quality:</span>
                        <Badge variant="outline">{mockProductData.qualityGrade}</Badge>
                      </div>
                    </div>
                    
                    <div className="mt-2">
                      <span className="font-medium text-gray-700">Certifications:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {mockProductData.certifications.map((cert) => (
                          <Badge key={cert} variant="secondary" className="text-xs">{cert}</Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          )}
          
          <div className="flex justify-between">
            <Button variant="outline" onClick={resetVerification}>
              Reset
            </Button>
            <div className="text-xs text-gray-500">
              Try: VRT-ASH-2024-A1B2C3D4 or VRT-TUL-2024-E5F6G7H8
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}