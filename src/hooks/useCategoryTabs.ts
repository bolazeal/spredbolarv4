import { useState, useMemo } from 'react';

interface Tab {
  id: string;
  label: string;
  contentType?: string;
}

export const useCategoryTabs = () => {
  const [activeTab, setActiveTab] = useState('all');

  const tabs: Tab[] = useMemo(() => [
    { id: 'all', label: 'ALL' },
    { id: 'original', label: 'ORIGINAL', contentType: 'original' },
    { id: 'movies', label: 'MOVIES', contentType: 'movie' },
    { id: 'series', label: 'SERIES', contentType: 'series' },
    { id: 'more', label: 'MORE', contentType: 'more' },
    { id: 'categories', label: 'CATEGORIES' },
  ], []);

  const handleTabChange = (tabId: string) => {
    if (tabId !== activeTab) {
      setActiveTab(tabId);
    }
  };

  return {
    activeTab,
    tabs,
    handleTabChange,
  };
};