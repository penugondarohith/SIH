import { useEffect, useRef, useState } from "react";
import QRCode from "qrcode";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { toast } from "sonner";

interface BlockchainData {
  productId: string;
  herbName: string;
  farmerName?: string;
  farmerLocation?: string;
  yieldDate: string;
  qualityGrade: string;
  certifications: string[];
  blockHash: string;
  timestamp: string;
  transactionId: string;
}

interface QRCodeGeneratorProps {
  data: BlockchainData;
  size?: number;
  className?: string;
}

export function QRCodeGenerator({ data, size = 200, className = "" }: QRCodeGeneratorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string>("");
  const [showDetails, setShowDetails] = useState(false);

  // Generate verification URL (in real app, this would be your domain)
  const verificationUrl = `https://veritas-verify.com/product/${data.productId}`;

  useEffect(() => {
    const generateQR = async () => {
      if (canvasRef.current) {
        try {
          // Generate QR code with verification URL
          await QRCode.toCanvas(canvasRef.current, verificationUrl, {
            width: size,
            margin: 2,
            color: {
              dark: '#0F172A',
              light: '#FFFFFF'
            }
          });

          // Also generate data URL for download
          const dataUrl = await QRCode.toDataURL(verificationUrl, {
            width: size,
            margin: 2,
            color: {
              dark: '#0F172A',
              light: '#FFFFFF'
            }
          });
          setQrDataUrl(dataUrl);
        } catch (error) {
          console.error('QR Code generation failed:', error);
          toast.error("Failed to generate QR code");
        }
      }
    };

    generateQR();
  }, [verificationUrl, size]);

  const downloadQR = () => {
    if (qrDataUrl) {
      const link = document.createElement('a');
      link.download = `veritas-qr-${data.productId}.png`;
      link.href = qrDataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast.success("QR code downloaded successfully!");
    }
  };

  const copyVerificationUrl = () => {
    navigator.clipboard.writeText(verificationUrl);
    toast.success("Verification URL copied to clipboard!");
  };

  return (
    <Card className={`w-fit ${className}`}>
      <CardHeader className="text-center pb-3">
        <CardTitle className="text-lg flex items-center justify-center gap-2">
          <svg className="h-5 w-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          Product Verification
        </CardTitle>
      </CardHeader>
      <CardContent className="text-center space-y-4">
        <div className="bg-white p-4 rounded-lg border-2 border-gray-200 inline-block">
          <canvas ref={canvasRef} className="block" />
        </div>
        
        <div className="space-y-2">
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
            Product ID: {data.productId.slice(0, 8)}...{data.productId.slice(-8)}
          </Badge>
          <div className="text-xs text-gray-600">
            Scan to verify authenticity and trace origin
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <Button
            onClick={downloadQR}
            variant="outline"
            size="sm"
            className="w-full"
          >
            <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            Download QR Code
          </Button>
          
          <Button
            onClick={copyVerificationUrl}
            variant="outline"
            size="sm"
            className="w-full"
          >
            <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
            Copy Verification URL
          </Button>

          <Button
            onClick={() => setShowDetails(!showDetails)}
            variant="ghost"
            size="sm"
            className="w-full"
          >
            {showDetails ? 'Hide' : 'Show'} Blockchain Details
            <svg className={`h-4 w-4 ml-2 transition-transform ${showDetails ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </Button>
        </div>

        {showDetails && (
          <div className="text-left bg-gray-50 p-3 rounded-lg space-y-2 text-xs">
            <div className="grid grid-cols-1 gap-2">
              <div>
                <span className="font-medium text-gray-700">Block Hash:</span>
                <div className="text-gray-600 break-all font-mono">{data.blockHash}</div>
              </div>
              <div>
                <span className="font-medium text-gray-700">Transaction ID:</span>
                <div className="text-gray-600 break-all font-mono">{data.transactionId}</div>
              </div>
              <div>
                <span className="font-medium text-gray-700">Timestamp:</span>
                <div className="text-gray-600">{new Date(data.timestamp).toLocaleString()}</div>
              </div>
              <div>
                <span className="font-medium text-gray-700">Certifications:</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {data.certifications.map((cert) => (
                    <Badge key={cert} variant="secondary" className="text-xs">{cert}</Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}