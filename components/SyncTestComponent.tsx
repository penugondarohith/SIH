import { useState } from 'react';
import { useDataStore } from './DataStore';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';

export function SyncTestComponent() {
  const { listings, stats, addListing } = useDataStore();
  const [testCounter, setTestCounter] = useState(0);

  const addTestHerb = () => {
    const testHerbs = [
      'Neem', 'Aloe Vera', 'Ginger', 'Garlic', 'Cinnamon', 
      'Cardamom', 'Clove', 'Peppermint', 'Chamomile', 'Eucalyptus'
    ];
    
    const randomHerb = testHerbs[Math.floor(Math.random() * testHerbs.length)];
    const counter = testCounter + 1;
    setTestCounter(counter);

    addListing({
      herbType: 'Medicinal',
      herbName: `${randomHerb} (Test ${counter})`,
      quantity: Math.floor(Math.random() * 100) + 10,
      unit: 'kg',
      yieldStartDate: new Date().toISOString().split('T')[0],
      yieldEndDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      components: 'Test components for verification',
      qualityGrade: 'A+',
      certifications: ['Organic', 'FSSAI'],
      status: 'active'
    }, 'farmer_portal');
  };

  return (
    <Card className="w-full max-w-md">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          Sync Test Component
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-sm text-gray-600">
          <p>Total listings: <Badge variant="outline">{stats.total}</Badge></p>
          <p>Active: <Badge variant="outline" className="bg-green-50">{stats.active}</Badge></p>
          <p>Pending: <Badge variant="outline" className="bg-yellow-50">{stats.pending}</Badge></p>
        </div>
        
        <Button onClick={addTestHerb} className="w-full">
          Add Test Herb (Count: {testCounter})
        </Button>
        
        <div className="text-xs text-gray-500">
          <p>This component demonstrates real-time synchronization.</p>
          <p>When you add a herb here, it should appear in both portals immediately.</p>
        </div>
      </CardContent>
    </Card>
  );
}
