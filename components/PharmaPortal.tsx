import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Badge } from "./ui/badge";
import { Slider } from "./ui/slider";
// SVG icons will be used directly in the component
import { toast } from "sonner";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ProductVerification } from "./ProductVerification";
import { useDataStore, HerbListing } from "./DataStore";
import { SyncTestComponent } from "./SyncTestComponent";

// HerbListing interface is now imported from DataStore

interface PurchaseRequest {
  listingId: string;
  requestedQuantity: number;
  companyName: string;
  contactPerson: string;
  deliveryAddress: string;
  urgency: 'normal' | 'urgent' | 'immediate';
}

export function PharmaPortal() {
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedListing, setSelectedListing] = useState<HerbListing | null>(null);
  const [purchaseDialogOpen, setPurchaseDialogOpen] = useState(false);
  
  const [filters, setFilters] = useState({
    herbType: '',
    qualityGrade: '',
    certifications: [] as string[],
    priceRange: [0, 1000] as number[],
    yieldDateRange: { start: '', end: '' }
  });

  const [purchaseForm, setPurchaseForm] = useState({
    requestedQuantity: 0,
    companyName: '',
    contactPerson: '',
    deliveryAddress: '',
    urgency: 'normal' as 'normal' | 'urgent' | 'immediate'
  });

  // Use centralized data store with real-time updates
  const { listings, stats } = useDataStore();

  // Filter listings based on search and filters
  const filteredListings = listings.filter(listing => {
    const matchesSearch = listing.herbName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         listing.components.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         listing.farmerName.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = !filters.herbType || listing.herbType === filters.herbType;
    const matchesGrade = !filters.qualityGrade || listing.qualityGrade === filters.qualityGrade;
    const matchesPrice = listing.price >= filters.priceRange[0] && listing.price <= filters.priceRange[1];
    
    return matchesSearch && matchesType && matchesGrade && matchesPrice;
  });

  const handlePurchaseRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedListing) return;

    try {
      const request: PurchaseRequest = {
        listingId: selectedListing.id,
        requestedQuantity: purchaseForm.requestedQuantity,
        companyName: purchaseForm.companyName,
        contactPerson: purchaseForm.contactPerson,
        deliveryAddress: purchaseForm.deliveryAddress,
        urgency: purchaseForm.urgency
      };

      // Mock submission with logging
      console.log('✅ Pharma Portal: Purchase request submitted:', request);
      toast.success(`Purchase request submitted for ${selectedListing.herbName}! Farmer will be notified.`);
      
      setPurchaseDialogOpen(false);
      setPurchaseForm({
        requestedQuantity: 0,
        companyName: '',
        contactPerson: '',
        deliveryAddress: '',
        urgency: 'normal'
      });
    } catch (error) {
      console.error('❌ Pharma Portal: Error submitting purchase request:', error);
      toast.error('Failed to submit purchase request. Please try again.');
    }
  };

  const openPurchaseDialog = (listing: HerbListing) => {
    setSelectedListing(listing);
    setPurchaseDialogOpen(true);
  };

  const getQualityColor = (grade: string) => {
    switch (grade) {
      case 'A+': return 'bg-green-100 text-green-800';
      case 'A': return 'bg-blue-100 text-blue-800';
      case 'B+': return 'bg-yellow-100 text-yellow-800';
      case 'B': return 'bg-orange-100 text-orange-800';
      case 'C': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50">
      {/* Hero Header with Pharmaceutical Research Image */}
      <div className="relative bg-gradient-to-r from-blue-600 to-indigo-600 py-16 mb-8">
        <div className="absolute inset-0 overflow-hidden">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1669101283985-ab2b293923df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGFybWFjZXV0aWNhbCUyMHJlc2VhcmNoJTIwbGFib3JhdG9yeXxlbnwxfHx8fDE3NTkxMzkwODB8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Pharmaceutical research laboratory"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Pharma Portal</h1>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">Search and purchase verified herbs from trusted farmers through our comprehensive pharmaceutical sourcing platform</p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Sync Test Component */}
        <div className="mb-8">
          <SyncTestComponent />
        </div>
        
        {/* Search and Filters */}
        <div className="mb-8 space-y-4">
          <div className="flex gap-4">
            <div className="relative flex-1">
              <svg className="absolute left-3 top-3 h-4 w-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <Input
                placeholder="Search by herb name, yield date, or components..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="border-primary text-primary hover:bg-primary hover:text-white"
            >
              <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.707A1 1 0 013 7V4z" />
              </svg>
              Filters
            </Button>
            
            <ProductVerification 
              trigger={
                <Button variant="outline" className="border-blue-500 text-blue-600 hover:bg-blue-50">
                  <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  Verify Product
                </Button>
              }
            />
          </div>

          {showFilters && (
            <Card>
              <CardContent className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <Label>Herb Type</Label>
                    <Select value={filters.herbType} onValueChange={(value) => setFilters(prev => ({ ...prev, herbType: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="All types" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">All Types</SelectItem>
                        <SelectItem value="Medicinal">Medicinal</SelectItem>
                        <SelectItem value="Aromatic">Aromatic</SelectItem>
                        <SelectItem value="Culinary">Culinary</SelectItem>
                        <SelectItem value="Industrial">Industrial</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label>Quality Grade</Label>
                    <Select value={filters.qualityGrade} onValueChange={(value) => setFilters(prev => ({ ...prev, qualityGrade: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="All grades" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="">All Grades</SelectItem>
                        <SelectItem value="A+">A+</SelectItem>
                        <SelectItem value="A">A</SelectItem>
                        <SelectItem value="B+">B+</SelectItem>
                        <SelectItem value="B">B</SelectItem>
                        <SelectItem value="C">C</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div>
                    <Label>Price Range (₹ per kg)</Label>
                    <div className="mt-2">
                      <Slider
                        value={filters.priceRange}
                        onValueChange={(value) => setFilters(prev => ({ ...prev, priceRange: value }))}
                        max={1000}
                        min={0}
                        step={10}
                        className="w-full"
                      />
                      <div className="flex justify-between text-sm text-gray-500 mt-1">
                        <span>₹{filters.priceRange[0]}</span>
                        <span>₹{filters.priceRange[1]}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <Label>Yield Date Range</Label>
                    <div className="space-y-2">
                      <Input
                        type="date"
                        placeholder="Start date"
                        value={filters.yieldDateRange.start}
                        onChange={(e) => setFilters(prev => ({ 
                          ...prev, 
                          yieldDateRange: { ...prev.yieldDateRange, start: e.target.value }
                        }))}
                      />
                      <Input
                        type="date"
                        placeholder="End date"
                        value={filters.yieldDateRange.end}
                        onChange={(e) => setFilters(prev => ({ 
                          ...prev, 
                          yieldDateRange: { ...prev.yieldDateRange, end: e.target.value }
                        }))}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Results */}
        <div className="mb-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <p className="text-gray-600">{filteredListings.length} herbs found</p>
            <div className="flex items-center gap-2 text-sm text-green-600">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span>Live sync active</span>
            </div>
          </div>
          <Select defaultValue="relevance">
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="relevance">Sort by Relevance</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="rating">Highest Rated</SelectItem>
              <SelectItem value="quantity">Quantity Available</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredListings.map((listing) => (
            <Card key={listing.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">{listing.herbName}</CardTitle>
                    <CardDescription className="flex items-center mt-1">
                      <Badge variant="outline" className="mr-2">{listing.herbType}</Badge>
                      <div className="flex items-center">
                        <svg className="h-3 w-3 text-yellow-500 mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span className="text-xs">{listing.rating}</span>
                      </div>
                    </CardDescription>
                  </div>
                  <Badge className={`${getQualityColor(listing.qualityGrade)} border-0`}>
                    {listing.qualityGrade}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Price:</span>
                    <span className="font-bold text-lg text-primary">₹{listing.price}/{listing.unit}</span>
                  </div>
                  
                  <div className="flex justify-between">
                    <span className="text-gray-600">Available:</span>
                    <span className="font-medium">{listing.quantity} {listing.unit}</span>
                  </div>

                  <div className="flex items-center text-xs text-gray-600">
                    <svg className="h-3 w-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    {listing.farmerName}
                  </div>
                  
                  <div className="flex items-center text-xs text-gray-600">
                    <svg className="h-3 w-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {listing.farmerLocation}
                  </div>
                  
                  <div className="flex items-center text-xs text-gray-600">
                    <svg className="h-3 w-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    {listing.yieldStartDate} to {listing.yieldEndDate}
                  </div>

                  <div>
                    <span className="text-gray-600 text-xs">Components:</span>
                    <p className="text-xs mt-1 text-gray-800">{listing.components}</p>
                  </div>

                  <div>
                    <span className="text-gray-600 text-xs">Certifications:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {listing.certifications.map((cert) => (
                        <Badge key={cert} variant="secondary" className="text-xs">{cert}</Badge>
                      ))}
                    </div>
                  </div>

                  {/* Blockchain Verification */}
                  {listing.productId && (
                    <div className="bg-blue-50 p-3 rounded-lg border border-blue-200">
                      <div className="flex items-center gap-2 mb-2">
                        <svg className="h-4 w-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                        <span className="text-xs font-medium text-blue-700">Blockchain Verified</span>
                        <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                          Authentic
                        </Badge>
                      </div>
                      <div className="text-xs text-blue-600 font-mono mb-2">
                        ID: {listing.productId}
                      </div>
                      <ProductVerification
                        mode="display"
                        productData={{
                          productId: listing.productId,
                          herbName: listing.herbName,
                          farmerName: listing.farmerName,
                          farmerLocation: listing.farmerLocation,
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
                            View Traceability & QR Code
                          </Button>
                        }
                      />
                    </div>
                  )}

                  <Button 
                    className="w-full mt-4 bg-primary hover:bg-primary/90"
                    onClick={() => openPurchaseDialog(listing)}
                  >
                    <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17M17 13v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6" />
                    </svg>
                    Request to Purchase
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Purchase Dialog */}
        <Dialog open={purchaseDialogOpen} onOpenChange={setPurchaseDialogOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Purchase Request</DialogTitle>
              <DialogDescription>
                {selectedListing && `Request to purchase ${selectedListing.herbName} from ${selectedListing.farmerName}`}
              </DialogDescription>
            </DialogHeader>
            
            {selectedListing && (
              <form onSubmit={handlePurchaseRequest} className="space-y-4">
                <div>
                  <Label>Requested Quantity</Label>
                  <div className="flex items-center space-x-2">
                    <Input
                      type="number"
                      placeholder="Enter quantity"
                      max={selectedListing.quantity}
                      value={purchaseForm.requestedQuantity || ''}
                      onChange={(e) => setPurchaseForm(prev => ({ ...prev, requestedQuantity: parseInt(e.target.value) }))}
                      required
                    />
                    <span className="text-sm text-gray-500">
                      {selectedListing.unit} (Max: {selectedListing.quantity})
                    </span>
                  </div>
                </div>

                <div>
                  <Label>Company Name</Label>
                  <Input
                    placeholder="Enter your company name"
                    value={purchaseForm.companyName || ''}
                    onChange={(e) => setPurchaseForm(prev => ({ ...prev, companyName: e.target.value }))}
                    required
                  />
                </div>

                <div>
                  <Label>Contact Person</Label>
                  <Input
                    placeholder="Enter contact person name"
                    value={purchaseForm.contactPerson || ''}
                    onChange={(e) => setPurchaseForm(prev => ({ ...prev, contactPerson: e.target.value }))}
                    required
                  />
                </div>

                <div>
                  <Label>Delivery Address</Label>
                  <Input
                    placeholder="Enter delivery address"
                    value={purchaseForm.deliveryAddress || ''}
                    onChange={(e) => setPurchaseForm(prev => ({ ...prev, deliveryAddress: e.target.value }))}
                    required
                  />
                </div>

                <div>
                  <Label>Urgency</Label>
                  <Select 
                    value={purchaseForm.urgency} 
                    onValueChange={(value) => setPurchaseForm(prev => ({ ...prev, urgency: value as 'normal' | 'urgent' | 'immediate' }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="normal">Normal (7-14 days)</SelectItem>
                      <SelectItem value="urgent">Urgent (3-7 days)</SelectItem>
                      <SelectItem value="immediate">Immediate (1-3 days)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="bg-gray-50 p-3 rounded-md">
                  <div className="flex justify-between text-sm">
                    <span>Total Estimated Cost:</span>
                    <span className="font-semibold">
                      ₹{((purchaseForm.requestedQuantity || 0) * selectedListing.price).toLocaleString()}
                    </span>
                  </div>
                </div>

                <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
                  Confirm Purchase Request
                </Button>
              </form>
            )}
          </DialogContent>
        </Dialog>

        {/* Pharmaceutical Industry Showcase */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1671108503276-1d3d5ab23a3a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGFybWFjZXV0aWNhbCUyMGluZHVzdHJ5JTIwbWVkaWNpbmUlMjBwcm9kdWN0aW9ufGVufDF8fHx8MTc1OTE0ODc2M3ww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Pharmaceutical industry medicine production"
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h3 className="font-semibold text-slate-900 mb-2">Production Excellence</h3>
                <p className="text-sm text-slate-600">Access verified herbal ingredients that meet stringent pharmaceutical manufacturing standards and quality requirements.</p>
              </div>
            </CardContent>
          </Card>
          
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1705727210721-961cc64a6895?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyYWwlMjByZXNlYXJjaCUyMHNjaWVudGlzdCUyMGxhYm9yYXRvcnl8ZW58MXx8fHwxNzU5MTQ4NzY0fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Agricultural research scientist laboratory"
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <h3 className="font-semibold text-slate-900 mb-2">Research & Development</h3>
                <p className="text-sm text-slate-600">Collaborate with agricultural scientists to ensure optimal ingredient selection for your pharmaceutical formulations and research needs.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}