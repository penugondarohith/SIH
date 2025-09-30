// Blockchain-inspired utility functions for product traceability

interface HerbData {
  herbName: string;
  herbType: string;
  quantity: number;
  unit: string;
  yieldStartDate: string;
  yieldEndDate: string;
  qualityGrade: string;
  certifications: string[];
  farmerName?: string;
  farmerLocation?: string;
}

// Simple hash function (in production, use actual cryptographic hash)
function simpleHash(input: string): string {
  let hash = 0;
  if (input.length === 0) return hash.toString();
  
  for (let i = 0; i < input.length; i++) {
    const char = input.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  
  // Convert to positive hex string and pad
  const hexHash = Math.abs(hash).toString(16).padStart(8, '0');
  return `0x${hexHash}${Date.now().toString(16).slice(-8)}`;
}

// Generate a unique product ID based on herb data
export function generateProductId(herbData: HerbData): string {
  const dataString = `${herbData.herbName}_${herbData.herbType}_${herbData.yieldStartDate}_${Date.now()}`;
  const hash = simpleHash(dataString);
  
  // Format: VRT-[HERB_CODE]-[YEAR]-[HASH]
  const herbCode = herbData.herbName.substring(0, 3).toUpperCase();
  const year = new Date(herbData.yieldStartDate).getFullYear();
  const shortHash = hash.slice(-8);
  
  return `VRT-${herbCode}-${year}-${shortHash.toUpperCase()}`;
}

// Generate a blockchain-style hash for the product
export function generateBlockHash(productId: string, herbData: HerbData): string {
  const blockData = {
    productId,
    herbName: herbData.herbName,
    herbType: herbData.herbType,
    quantity: herbData.quantity,
    unit: herbData.unit,
    yieldDate: herbData.yieldStartDate,
    qualityGrade: herbData.qualityGrade,
    certifications: herbData.certifications.sort().join(','),
    timestamp: Date.now()
  };
  
  const dataString = JSON.stringify(blockData);
  const hash = simpleHash(dataString);
  
  // Make it look more blockchain-like
  return `0x${hash.slice(2)}${Math.random().toString(16).slice(2, 10)}${Date.now().toString(16).slice(-8)}`;
}

// Generate a transaction ID
export function generateTransactionId(): string {
  const timestamp = Date.now().toString(16);
  const random = Math.random().toString(16).slice(2, 10);
  return `txn_${timestamp}_${random}`;
}

// Create complete blockchain data for a herb listing
export function createBlockchainData(herbData: HerbData, farmerName?: string, farmerLocation?: string) {
  const productId = generateProductId(herbData);
  const blockHash = generateBlockHash(productId, herbData);
  const transactionId = generateTransactionId();
  const timestamp = new Date().toISOString();
  
  return {
    productId,
    herbName: herbData.herbName,
    farmerName: farmerName || 'Anonymous Farmer',
    farmerLocation: farmerLocation || 'Unknown Location',
    yieldDate: herbData.yieldStartDate,
    qualityGrade: herbData.qualityGrade,
    certifications: herbData.certifications,
    blockHash,
    timestamp,
    transactionId,
    herbData: {
      herbType: herbData.herbType,
      quantity: herbData.quantity,
      unit: herbData.unit,
      yieldEndDate: herbData.yieldEndDate,
      components: (herbData as any).components || 'Not specified'
    }
  };
}

// Verify product authenticity (mock function)
export function verifyProductAuthenticity(productId: string): {
  isValid: boolean;
  confidence: number;
  verificationTime: string;
  blockchainNetwork: string;
} {
  // Mock verification - in production, this would check against actual blockchain
  const isValid = productId.startsWith('VRT-') && productId.length >= 16;
  const confidence = isValid ? Math.random() * 0.1 + 0.9 : 0; // 90-100% if valid format
  
  return {
    isValid,
    confidence: Math.round(confidence * 100) / 100,
    verificationTime: new Date().toISOString(),
    blockchainNetwork: 'Veritas-Chain-Testnet'
  };
}

// Extract readable info from product ID
export function parseProductId(productId: string): {
  herbCode: string;
  year: number;
  hash: string;
  isValid: boolean;
} {
  const parts = productId.split('-');
  if (parts.length !== 4 || parts[0] !== 'VRT') {
    return {
      herbCode: '',
      year: 0,
      hash: '',
      isValid: false
    };
  }
  
  return {
    herbCode: parts[1],
    year: parseInt(parts[2]),
    hash: parts[3],
    isValid: true
  };
}