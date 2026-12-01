import { useEffect, useState } from 'react';
import { getStorageItem, setStorageItem } from '../lib/storage';

const STORAGE_KEY = 'atlasoft-sidebar-collapsed';

export function useSidebarCollapsed() {
  const [collapsed, setCollapsed] = useState(() => getStorageItem(STORAGE_KEY) !== '0');

  useEffect(() => {
    setStorageItem(STORAGE_KEY, collapsed ? '1' : '0');
  }, [collapsed]);

  return [collapsed, setCollapsed] as const;
}
