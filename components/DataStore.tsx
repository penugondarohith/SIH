import { useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';

// Centralized data store for herb listings
export interface HerbListing {
  id: string;
  herbType: string;
  herbName: string;
  quantity: number;
  unit: string;
  yieldStartDate: string;
  yieldEndDate: string;
  components: string;
  qualityGrade: string;
  certifications: string[];
  farmerName: string;
  farmerLocation: string;
  price: number; // per unit
  rating: number;
  status: 'active' | 'pending' | 'sold';
  dateAdded: string;
  // Blockchain traceability fields
  productId?: string;
  blockHash?: string;
  transactionId?: string;
  blockchainTimestamp?: string;
}

// Event types for real-time updates
export type DataEventType = 'herb_added' | 'herb_updated' | 'herb_deleted' | 'herb_status_changed';

export interface DataEvent {
  type: DataEventType;
  data: HerbListing;
  timestamp: string;
  source: 'farmer_portal' | 'pharma_portal' | 'system';
}

// Event listeners for real-time updates
type EventListener = (event: DataEvent) => void;

class DataStore {
  private listings: HerbListing[] = [];
  private listeners: EventListener[] = [];
  private isInitialized = false;

  constructor() {
    this.initializeDefaultData();
  }

  private initializeDefaultData() {
    if (this.isInitialized) return;
    
    this.listings = [
      {
        id: '1',
        herbType: 'Medicinal',
        herbName: 'Ashwagandha',
        quantity: 100,
        unit: 'kg',
        yieldStartDate: '2024-01-15',
        yieldEndDate: '2024-02-15',
        components: 'Withanolides, Alkaloids',
        qualityGrade: 'A+',
        certifications: ['Organic', 'FSSAI'],
        farmerName: 'Rajesh Kumar',
        farmerLocation: 'Rajasthan, India',
        price: 450,
        rating: 4.8,
        status: 'active',
        dateAdded: '2024-01-20',
        productId: 'VRT-ASH-2024-A1B2C3D4',
        blockHash: '0xa1b2c3d4e5f6789012345678901234567890abcdef',
        transactionId: 'txn_18f2a5b3_a1b2c3d4',
        blockchainTimestamp: '2024-01-20T10:30:00.000Z'
      },
      {
        id: '2',
        herbType: 'Aromatic',
        herbName: 'Tulsi',
        quantity: 50,
        unit: 'kg',
        yieldStartDate: '2024-02-01',
        yieldEndDate: '2024-03-01',
        components: 'Eugenol, Camphor',
        qualityGrade: 'A',
        certifications: ['Organic', 'AYUSH'],
        farmerName: 'Priya Sharma',
        farmerLocation: 'Uttar Pradesh, India',
        price: 320,
        rating: 4.6,
        status: 'pending',
        dateAdded: '2024-02-05',
        productId: 'VRT-TUL-2024-E5F6G7H8',
        blockHash: '0xe5f6g7h8i9j0123456789012345678901234567890',
        transactionId: 'txn_18f2a5b3_e5f6g7h8',
        blockchainTimestamp: '2024-02-05T14:15:00.000Z'
      },
      {
        id: '3',
        herbType: 'Medicinal',
        herbName: 'Turmeric',
        quantity: 200,
        unit: 'kg',
        yieldStartDate: '2024-01-10',
        yieldEndDate: '2024-02-20',
        components: 'Curcumin, Essential oils',
        qualityGrade: 'A+',
        certifications: ['Organic', 'FSSAI', 'GMP'],
        farmerName: 'Suresh Patel',
        farmerLocation: 'Gujarat, India',
        price: 280,
        rating: 4.9,
        status: 'active',
        dateAdded: '2024-01-15'
      }
    ];
    
    this.isInitialized = true;
    console.log('DataStore initialized with', this.listings.length, 'default listings');
  }

  // Get all listings
  getAllListings(): HerbListing[] {
    return [...this.listings];
  }

  // Get listings by status
  getListingsByStatus(status: 'active' | 'pending' | 'sold'): HerbListing[] {
    return this.listings.filter(listing => listing.status === status);
  }

  // Add new listing
  addListing(listing: Omit<HerbListing, 'id' | 'dateAdded' | 'rating' | 'price' | 'farmerName' | 'farmerLocation'>, source: 'farmer_portal' | 'pharma_portal' = 'farmer_portal'): HerbListing {
    const newListing: HerbListing = {
      ...listing,
      id: Date.now().toString(),
      dateAdded: new Date().toISOString().split('T')[0],
      rating: 4.5, // Default rating
      price: 300, // Default price - should be set by farmer
      farmerName: 'Current Farmer', // Should be from user context
      farmerLocation: 'Farm Location', // Should be from user profile
      status: 'active'
    };

    this.listings.unshift(newListing);
    
    // Emit event for real-time updates
    this.emitEvent({
      type: 'herb_added',
      data: newListing,
      timestamp: new Date().toISOString(),
      source
    });

    console.log('✅ New herb listing added:', newListing.herbName, 'from', source);
    toast.success(`Herb listing "${newListing.herbName}" added successfully!`);
    
    return newListing;
  }

  // Update listing
  updateListing(id: string, updates: Partial<HerbListing>, source: 'farmer_portal' | 'pharma_portal' = 'farmer_portal'): HerbListing | null {
    const index = this.listings.findIndex(listing => listing.id === id);
    if (index === -1) {
      console.error('❌ Listing not found for update:', id);
      return null;
    }

    const updatedListing = { ...this.listings[index], ...updates };
    this.listings[index] = updatedListing;

    // Emit event for real-time updates
    this.emitEvent({
      type: 'herb_updated',
      data: updatedListing,
      timestamp: new Date().toISOString(),
      source
    });

    console.log('✅ Herb listing updated:', updatedListing.herbName, 'from', source);
    toast.success(`Herb listing "${updatedListing.herbName}" updated successfully!`);
    
    return updatedListing;
  }

  // Delete listing
  deleteListing(id: string, source: 'farmer_portal' | 'pharma_portal' = 'farmer_portal'): boolean {
    const index = this.listings.findIndex(listing => listing.id === id);
    if (index === -1) {
      console.error('❌ Listing not found for deletion:', id);
      return false;
    }

    const deletedListing = this.listings[index];
    this.listings.splice(index, 1);

    // Emit event for real-time updates
    this.emitEvent({
      type: 'herb_deleted',
      data: deletedListing,
      timestamp: new Date().toISOString(),
      source
    });

    console.log('✅ Herb listing deleted:', deletedListing.herbName, 'from', source);
    toast.success(`Herb listing "${deletedListing.herbName}" deleted successfully!`);
    
    return true;
  }

  // Change listing status
  changeListingStatus(id: string, status: 'active' | 'pending' | 'sold', source: 'farmer_portal' | 'pharma_portal' = 'farmer_portal'): HerbListing | null {
    const listing = this.listings.find(l => l.id === id);
    if (!listing) {
      console.error('❌ Listing not found for status change:', id);
      return null;
    }

    const updatedListing = { ...listing, status };
    const index = this.listings.findIndex(l => l.id === id);
    this.listings[index] = updatedListing;

    // Emit event for real-time updates
    this.emitEvent({
      type: 'herb_status_changed',
      data: updatedListing,
      timestamp: new Date().toISOString(),
      source
    });

    console.log('✅ Herb listing status changed:', updatedListing.herbName, 'to', status, 'from', source);
    toast.success(`Herb listing "${updatedListing.herbName}" status changed to ${status}!`);
    
    return updatedListing;
  }

  // Event system for real-time updates
  subscribe(listener: EventListener): () => void {
    this.listeners.push(listener);
    console.log('📡 Event listener subscribed. Total listeners:', this.listeners.length);
    
    // Return unsubscribe function
    return () => {
      const index = this.listeners.indexOf(listener);
      if (index > -1) {
        this.listeners.splice(index, 1);
        console.log('📡 Event listener unsubscribed. Total listeners:', this.listeners.length);
      }
    };
  }

  private emitEvent(event: DataEvent): void {
    console.log('📡 Emitting event:', event.type, 'for', event.data.herbName);
    this.listeners.forEach(listener => {
      try {
        listener(event);
      } catch (error) {
        console.error('❌ Error in event listener:', error);
      }
    });
  }

  // Get statistics
  getStats() {
    return {
      total: this.listings.length,
      active: this.listings.filter(l => l.status === 'active').length,
      pending: this.listings.filter(l => l.status === 'pending').length,
      sold: this.listings.filter(l => l.status === 'sold').length
    };
  }
}

// Create singleton instance
export const dataStore = new DataStore();

// React hook for using the data store with real-time updates
export function useDataStore() {
  const [listings, setListings] = useState<HerbListing[]>(dataStore.getAllListings());
  const [stats, setStats] = useState(dataStore.getStats());

  // Subscribe to real-time updates
  useEffect(() => {
    const unsubscribe = dataStore.subscribe((event) => {
      console.log('🔄 Real-time update received:', event.type, 'for', event.data.herbName);
      
      // Update listings based on event type
      switch (event.type) {
        case 'herb_added':
          setListings(prev => [event.data, ...prev]);
          break;
        case 'herb_updated':
          setListings(prev => prev.map(listing => 
            listing.id === event.data.id ? event.data : listing
          ));
          break;
        case 'herb_deleted':
          setListings(prev => prev.filter(listing => listing.id !== event.data.id));
          break;
        case 'herb_status_changed':
          setListings(prev => prev.map(listing => 
            listing.id === event.data.id ? event.data : listing
          ));
          break;
      }
      
      // Update stats
      setStats(dataStore.getStats());
    });

    return unsubscribe;
  }, []);

  // Methods to interact with the store
  const addListing = useCallback((listing: Omit<HerbListing, 'id' | 'dateAdded' | 'rating' | 'price' | 'farmerName' | 'farmerLocation'>, source: 'farmer_portal' | 'pharma_portal' = 'farmer_portal') => {
    return dataStore.addListing(listing, source);
  }, []);

  const updateListing = useCallback((id: string, updates: Partial<HerbListing>, source: 'farmer_portal' | 'pharma_portal' = 'farmer_portal') => {
    return dataStore.updateListing(id, updates, source);
  }, []);

  const deleteListing = useCallback((id: string, source: 'farmer_portal' | 'pharma_portal' = 'farmer_portal') => {
    return dataStore.deleteListing(id, source);
  }, []);

  const changeListingStatus = useCallback((id: string, status: 'active' | 'pending' | 'sold', source: 'farmer_portal' | 'pharma_portal' = 'farmer_portal') => {
    return dataStore.changeListingStatus(id, status, source);
  }, []);

  return {
    listings,
    stats,
    addListing,
    updateListing,
    deleteListing,
    changeListingStatus
  };
}
