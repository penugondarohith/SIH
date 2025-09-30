import { useState, useEffect, useCallback } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Checkbox } from "./ui/checkbox";
import { Badge } from "./ui/badge";
// SVG icons will be used directly in the component
import { toast } from "sonner";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useVoiceForm } from "./VoiceFormContext";
import { ProductVerification } from "./ProductVerification";
import { createBlockchainData } from "./BlockchainUtils";
import { useDataStore, HerbListing } from "./DataStore";
import { SyncTestComponent } from "./SyncTestComponent";

// Constants moved outside component to prevent recreation on every render
const HERB_TYPES = ['Medicinal', 'Aromatic', 'Culinary', 'Industrial'];
const QUALITY_GRADES = ['A+', 'A', 'B+', 'B', 'C'];
const CERTIFICATION_OPTIONS = ['Organic', 'FSSAI', 'GMP', 'AYUSH', 'ISO'];

// HerbListing interface is now imported from DataStore

export function FarmerPortal() {
  const [activeTab, setActiveTab] = useState<'add' | 'listings'>('add');
  const [formData, setFormData] = useState({
    herbType: '',
    herbName: '',
    quantity: '',
    unit: 'kg',
    yieldStartDate: '',
    yieldEndDate: '',
    components: '',
    qualityGrade: '',
    certifications: [] as string[]
  });

  const { subscribeToVoiceCommands, unsubscribeFromVoiceCommands } = useVoiceForm();
  
  // Use centralized data store with real-time updates
  const { listings, stats, addListing, updateListing, deleteListing, changeListingStatus } = useDataStore();



  // Memoize the voice command handler to prevent recreation
  const handleVoiceCommand = useCallback((fieldName: string, value: any) => {
    // Map field names from voice commands to form fields
    const fieldMapping: { [key: string]: string } = {
      'herbType': 'herbType',
      'herbName': 'herbName',
      'quantity': 'quantity',
      'unit': 'unit',
      'qualityGrade': 'qualityGrade',
      'components': 'components',
      'yieldStartDate': 'yieldStartDate',
      'yieldEndDate': 'yieldEndDate',
      'certifications': 'certifications'
    };

    const mappedField = fieldMapping[fieldName];
    if (mappedField) {
      if (fieldName === 'certifications') {
        // For certifications, add to existing array if not already present
        const newCerts = Array.isArray(value) ? value : [value];
        setFormData(prev => {
          const existingCerts = prev.certifications || [];
          const uniqueCerts = [...new Set([...existingCerts, ...newCerts])];
          return { ...prev, certifications: uniqueCerts };
        });
      } else if (fieldName === 'herbType') {
        // Normalize herb type input
        const normalizedValue = HERB_TYPES.find(type => 
          type.toLowerCase() === value.toString().toLowerCase()
        ) || value;
        setFormData(prev => ({ ...prev, [mappedField]: normalizedValue }));
      } else if (fieldName === 'qualityGrade') {
        // Normalize quality grade input
        const normalizedValue = QUALITY_GRADES.find(grade => 
          grade.toLowerCase() === value.toString().toLowerCase().replace(/\s+/g, '')
        ) || value;
        setFormData(prev => ({ ...prev, [mappedField]: normalizedValue }));
      } else if (fieldName === 'unit') {
        // Normalize unit input
        const unitMapping: { [key: string]: string } = {
          'kilogram': 'kg',
          'kilograms': 'kg',
          'kg': 'kg',
          'gram': 'g',
          'grams': 'g',
          'g': 'g',
          'ton': 'ton',
          'tons': 'ton',
          'quintal': 'quintal',
          'quintals': 'quintal'
        };
        const normalizedUnit = unitMapping[value.toString().toLowerCase()] || value;
        setFormData(prev => ({ ...prev, [mappedField]: normalizedUnit }));
      } else {
        setFormData(prev => ({ ...prev, [mappedField]: value }));
      }
      
      toast.success(`Voice command: ${fieldName} set to "${value}"`);
    }
  }, []);

  // Subscribe to voice commands
  useEffect(() => {
    subscribeToVoiceCommands(handleVoiceCommand);

    return () => {
      unsubscribeFromVoiceCommands();
    };
  }, [subscribeToVoiceCommands, unsubscribeFromVoiceCommands, handleVoiceCommand]);

  const handleInputChange = (field: string, value: string | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleCertificationChange = (certification: string, checked: boolean) => {
    const updatedCertifications = checked
      ? [...formData.certifications, certification]
      : formData.certifications.filter(c => c !== certification);
    handleInputChange('certifications', updatedCertifications);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Create blockchain traceability data
      const herbData = {
        herbType: formData.herbType,
        herbName: formData.herbName,
        quantity: parseInt(formData.quantity),
        unit: formData.unit,
        yieldStartDate: formData.yieldStartDate,
        yieldEndDate: formData.yieldEndDate,
        components: formData.components,
        qualityGrade: formData.qualityGrade,
        certifications: formData.certifications
      };
      
      const blockchainData = createBlockchainData(
        herbData,
        'Current Farmer', // In production, get from user context
        'Farm Location' // In production, get from user profile
      );
      
      // Add listing to centralized store (this will trigger real-time updates)
      const newListing = addListing({
        herbType: formData.herbType,
        herbName: formData.herbName,
        quantity: parseInt(formData.quantity),
        unit: formData.unit,
        yieldStartDate: formData.yieldStartDate,
        yieldEndDate: formData.yieldEndDate,
        components: formData.components,
        qualityGrade: formData.qualityGrade,
        certifications: formData.certifications,
        status: 'active',
        productId: blockchainData.productId,
        blockHash: blockchainData.blockHash,
        transactionId: blockchainData.transactionId,
        blockchainTimestamp: blockchainData.timestamp
      }, 'farmer_portal');

      // Reset form
      setFormData({
        herbType: '',
        herbName: '',
        quantity: '',
        unit: 'kg',
        yieldStartDate: '',
        yieldEndDate: '',
        components: '',
        qualityGrade: '',
        certifications: []
      });
      
      console.log('✅ Farmer Portal: New listing added successfully:', newListing.herbName);
      setActiveTab('listings');
    } catch (error) {
      console.error('❌ Farmer Portal: Error adding listing:', error);
      toast.error('Failed to add herb listing. Please try again.');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'sold': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return (
        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
      case 'pending': return (
        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
      case 'sold': return (
        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      );
      default: return (
        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      {/* Hero Header with Image */}
      <div className="relative bg-gradient-to-r from-green-600 to-emerald-600 py-16 mb-8">
        <div className="absolute inset-0 overflow-hidden">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1684954215462-cad9f3693b41?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMGFncmljdWx0dXJlJTIwZmFybWluZyUyMGZpZWxkfGVufDF8fHx8MTc1OTE0ODc2NHww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Sustainable agriculture farming field"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Farmer Portal</h1>
            <p className="text-xl text-green-100 max-w-2xl mx-auto">Manage your herb listings and connect with pharmaceutical companies through our advanced agricultural platform</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex space-x-1 mb-8 bg-gray-200 p-1 rounded-lg w-fit">
          <button
            onClick={() => setActiveTab('add')}
            className={`px-4 py-2 rounded-md transition-colors ${
              activeTab === 'add' 
                ? 'bg-white text-primary shadow-sm' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <svg className="h-4 w-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Add New Herb
          </button>
          <button
            onClick={() => setActiveTab('listings')}
            className={`px-4 py-2 rounded-md transition-colors ${
              activeTab === 'listings' 
                ? 'bg-white text-primary shadow-sm' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <svg className="h-4 w-4 inline mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
            My Listings ({listings.length})
          </button>
        </div>

        {activeTab === 'add' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Sync Test Component */}
            <div className="lg:col-span-3 mb-6">
              <SyncTestComponent />
            </div>
            
            <Card className="lg:col-span-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Add New Herb Listing</CardTitle>
                    <CardDescription>
                      Fill in the details about your herb to list it on the marketplace
                    </CardDescription>
                  </div>
                  <div className="flex items-center space-x-2 text-xs text-slate-600">
                    <svg className="h-4 w-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                    </svg>
                    <span>Voice commands enabled</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="herbType">Herb Type</Label>
                      <Select value={formData.herbType} onValueChange={(value) => handleInputChange('herbType', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select herb type" />
                        </SelectTrigger>
                        <SelectContent>
                          {HERB_TYPES.map((type) => (
                            <SelectItem key={type} value={type}>{type}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    
                    <div>
                      <Label htmlFor="herbName">Herb Name</Label>
                      <Input
                        id="herbName"
                        placeholder="Enter herb name"
                        value={formData.herbName}
                        onChange={(e) => handleInputChange('herbName', e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="quantity">Quantity</Label>
                      <Input
                        id="quantity"
                        type="number"
                        placeholder="Enter quantity"
                        value={formData.quantity}
                        onChange={(e) => handleInputChange('quantity', e.target.value)}
                        required
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="unit">Unit</Label>
                      <Select value={formData.unit} onValueChange={(value) => handleInputChange('unit', value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="kg">Kilogram (kg)</SelectItem>
                          <SelectItem value="g">Gram (g)</SelectItem>
                          <SelectItem value="ton">Ton</SelectItem>
                          <SelectItem value="quintal">Quintal</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="yieldStartDate">Yield Start Date</Label>
                      <Input
                        id="yieldStartDate"
                        type="date"
                        value={formData.yieldStartDate}
                        onChange={(e) => handleInputChange('yieldStartDate', e.target.value)}
                        required
                      />
                    </div>
                    
                    <div>
                      <Label htmlFor="yieldEndDate">Yield Completion Date</Label>
                      <Input
                        id="yieldEndDate"
                        type="date"
                        value={formData.yieldEndDate}
                        onChange={(e) => handleInputChange('yieldEndDate', e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="components">Components Used</Label>
                    <Textarea
                      id="components"
                      placeholder="List the main components or active compounds (e.g., Withanolides, Alkaloids)"
                      value={formData.components}
                      onChange={(e) => handleInputChange('components', e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="qualityGrade">Quality Grade</Label>
                    <Select value={formData.qualityGrade} onValueChange={(value) => handleInputChange('qualityGrade', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select quality grade" />
                      </SelectTrigger>
                      <SelectContent>
                        {QUALITY_GRADES.map((grade) => (
                          <SelectItem key={grade} value={grade}>{grade}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Certifications</Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mt-2">
                      {CERTIFICATION_OPTIONS.map((cert) => (
                        <div key={cert} className="flex items-center space-x-2">
                          <Checkbox
                            id={cert}
                            checked={formData.certifications.includes(cert)}
                            onCheckedChange={(checked) => handleCertificationChange(cert, checked as boolean)}
                          />
                          <Label htmlFor={cert} className="text-sm font-normal">{cert}</Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                    Submit Herb Details
                  </Button>
                </form>
              </CardContent>
            </Card>
            
            {/* Quality Showcase */}
            <div className="space-y-6">
              <Card className="overflow-hidden">
                <CardContent className="p-0">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1736748580995-1d5faa88ce4d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZXJiYWwlMjBtZWRpY2luZSUyMG5hdHVyYWwlMjBwbGFudHN8ZW58MXx8fHwxNzU5MTQ4NzYzfDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Herbal medicine natural plants"
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="font-semibold text-slate-900 mb-2">Quality Excellence</h3>
                    <p className="text-sm text-slate-600">Showcase premium herbs with proper documentation and certification standards to attract pharmaceutical partners.</p>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="overflow-hidden">
                <CardContent className="p-0">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1758608951432-773ae6a33f56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGZhcm1pbmclMjBpbm5vdmF0aW9uJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NTkxNDg3NjN8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Smart farming innovation technology"
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="font-semibold text-slate-900 mb-2">Smart Technology</h3>
                    <p className="text-sm text-slate-600">Leverage advanced agricultural technologies to optimize yield quality and meet pharmaceutical industry standards.</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'listings' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-4">
                <h2 className="text-2xl font-semibold text-gray-900">My Herb Listings</h2>
                <div className="flex items-center gap-2 text-sm text-green-600">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span>Live sync active</span>
                </div>
              </div>
              <div className="flex space-x-2">
                <Badge variant="outline" className="bg-green-50">
                  <svg className="h-3 w-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {stats.active} Active
                </Badge>
                <Badge variant="outline" className="bg-yellow-50">
                  <svg className="h-3 w-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {stats.pending} Pending
                </Badge>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {listings.map((listing) => (
                <Card key={listing.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg">{listing.herbName}</CardTitle>
                        <CardDescription>{listing.herbType}</CardDescription>
                      </div>
                      <Badge className={`${getStatusColor(listing.status)} border-0`}>
                        {getStatusIcon(listing.status)}
                        <span className="ml-1 capitalize">{listing.status}</span>
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Quantity:</span>
                        <span className="font-medium">{listing.quantity} {listing.unit}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Quality Grade:</span>
                        <Badge variant="outline" className="text-xs">{listing.qualityGrade}</Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Yield Period:</span>
                        <span className="text-xs">{listing.yieldStartDate} to {listing.yieldEndDate}</span>
                      </div>
                      
                      {/* Blockchain Product ID */}
                      {listing.productId && (
                        <div className="bg-blue-50 p-2 rounded-lg border border-blue-200">
                          <div className="flex items-center gap-1 mb-1">
                            <svg className="h-3 w-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                            <span className="text-xs font-medium text-blue-700">Blockchain Verified</span>
                          </div>
                          <div className="text-xs text-blue-600 font-mono">
                            ID: {listing.productId}
                          </div>
                        </div>
                      )}
                      
                      <div>
                        <span className="text-gray-600">Components:</span>
                        <p className="text-xs mt-1 text-gray-800">{listing.components}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Certifications:</span>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {listing.certifications.map((cert) => (
                            <Badge key={cert} variant="secondary" className="text-xs">{cert}</Badge>
                          ))}
                        </div>
                      </div>
                      
                      {/* QR Code Actions */}
                      {listing.productId && (
                        <div className="pt-2 border-t mt-3">
                          <ProductVerification
                            mode="display"
                            productData={{
                              productId: listing.productId,
                              herbName: listing.herbName,
                              farmerName: 'Current Farmer',
                              farmerLocation: 'Farm Location',
                              yieldDate: listing.yieldStartDate,
                              qualityGrade: listing.qualityGrade,
                              certifications: listing.certifications,
                              blockHash: listing.blockHash || '',
                              timestamp: listing.blockchainTimestamp || '',
                              transactionId: listing.transactionId || '',
                              herbType: listing.herbType,
                              quantity: listing.quantity,
                              unit: listing.unit,
                              components: listing.components
                            }}
                            trigger={
                              <Button variant="outline" size="sm" className="w-full">
                                <svg className="h-3 w-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11a9 9 0 11-18 0 9 9 0 0118 0z" />
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 12m-8 0a8 8 0 1016 0 8 8 0 00-16 0z" />
                                </svg>
                                View QR Code
                              </Button>
                            }
                          />
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}