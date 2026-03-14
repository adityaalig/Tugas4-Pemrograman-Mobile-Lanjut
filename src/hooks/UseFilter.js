import { useState, useCallback } from 'react'; 
  
export const FILTERS = { 
  ALL:       'semua', 
  ACTIVE:    'aktif', 
  COMPLETED: 'selesai', 
}; 
  
export const useFilter = (initialFilter = FILTERS.ALL) => { 
  const [activeFilter, setActiveFilter] = useState(initialFilter); 
  
  const setFilter = useCallback((filter) => { 
    if (Object.values(FILTERS).includes(filter)) { 
      setActiveFilter(filter); 
    } 
  }, []); 
  
  return { activeFilter, setFilter, FILTERS }; 
};