import React, { createContext, useContext, useState, useEffect } from 'react';

const RegistryContext = createContext();

// Support for production API or local fallback
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const useRegistry = () => useContext(RegistryContext);

export const RegistryProvider = ({ children }) => {
  const [properties, setProperties] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Robust Fetch with Validation
  const fetchRegistryData = async () => {
    setIsLoading(true);
    try {
      console.log('🔄 Syncing with Geo-Trust Live API...');
      const [propRes, txRes] = await Promise.all([
        fetch(`${API_BASE_URL}/properties`).then(r => r.ok ? r.json() : []),
        fetch(`${API_BASE_URL}/transactions`).then(r => r.ok ? r.json() : [])
      ]);

      // Ensure we only store valid arrays to prevent frontend crashes (.map is not a function)
      setProperties(Array.isArray(propRes) ? propRes : []);
      setTransactions(Array.isArray(txRes) ? txRes : []);
      
    } catch (err) {
      console.error('⚠️ API Connectivity Issue:', err);
      
      // Fallback to local storage persistence
      const savedProps = localStorage.getItem('gt_properties');
      const savedTxs = localStorage.getItem('gt_transactions');
      
      if (savedProps) setProperties(JSON.parse(savedProps));
      if (savedTxs) setTransactions(JSON.parse(savedTxs));
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRegistryData();
  }, []);

  // Update Cache when state changes safely
  useEffect(() => {
    if (Array.isArray(properties) && properties.length > 0) {
      localStorage.setItem('gt_properties', JSON.stringify(properties));
    }
    if (Array.isArray(transactions) && transactions.length > 0) {
      localStorage.setItem('gt_transactions', JSON.stringify(transactions));
    }
  }, [properties, transactions]);

  const executeTransfer = async (tokenId, newOwner, valueIN, extraMetadata = {}) => {
    // 1. Prepare Simulated Transaction
    const fakeHash = '0x' + Math.random().toString(16).substring(2, 12) + '...deed';
    const now = new Date();
    const timeString = now.toLocaleString('en-IN', { 
      day: '2-digit', month: 'short', year: 'numeric', 
      hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true 
    });

    const transactionData = {
      hash: fakeHash,
      block: 'Pending',
      surveyNo: tokenId,
      owner: newOwner,
      value: valueIN,
      time: timeString,
      status: 'PENDING',
      landType: extraMetadata.landType || 'Unknown',
      area: extraMetadata.area || 'Unknown'
    };

    // 2. Optimistic UI update
    setTransactions(prev => [transactionData, ...prev]);

    // 3. Simulated Consensus (8 seconds)
    setTimeout(async () => {
      const finalBlock = (Math.floor(Math.random() * 1000) + 8500).toString();
      const finalTx = { ...transactionData, status: 'TRANSFERRED', block: finalBlock };
      
      const propertyData = {
        surveyNo: tokenId.includes('Survey') ? tokenId : `Survey No. ${tokenId}`,
        location: extraMetadata.location || 'Migrated Web3 Record',
        area: extraMetadata.area || 'Unknown',
        type: extraMetadata.landType || 'Residential',
        status: 'TRANSFERRED',
        value: valueIN,
        owner: newOwner,
        block: finalBlock,
        hash: fakeHash,
        coords: extraMetadata.coords || null,
        svgType: extraMetadata.landType === 'Residential' ? 'orange_floorplan' : 
                 extraMetadata.landType === 'Commercial' ? 'purple_polygon' : 'green_polygon'
      };

      try {
        // 4. Live API Persistence
        const response = await fetch(`${API_BASE_URL}/transfer`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ property: propertyData, transaction: finalTx })
        });

        if (response.ok) {
          fetchRegistryData(); // Re-sync state from DB
        } else {
          throw new Error('API Transfer Failed');
        }
      } catch (err) {
        console.error('❌ Persistent Transfer Error, falling back to local state:', err);
        // Manual local state update logic if API is unreachable
        setTransactions(prev => prev.map(tx => tx.hash === fakeHash ? finalTx : tx));
        setProperties(prev => {
          const exists = prev.find(p => p.surveyNo.includes(tokenId));
          if (exists) {
            return prev.map(p => p.surveyNo.includes(tokenId) ? propertyData : p);
          }
          return [propertyData, ...prev];
        });
      }
    }, 8000);
  };

  return (
    <RegistryContext.Provider value={{ properties, transactions, executeTransfer, isLoading }}>
      {children}
    </RegistryContext.Provider>
  );
};
