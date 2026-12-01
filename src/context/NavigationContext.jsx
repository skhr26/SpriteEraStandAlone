import { createContext, useContext } from 'react';
import { api } from '../services/api';
import { useApi } from '../hooks/useApi';

const DEFAULT_NAVIGATION = {
  navCategories: [],
  moreMenuItems: [],
  breakingNewsTicker: [],
  trendingTags: [],
  footerNavSections: [],
  footerLegalLinks: [],
  socialLinks: [],
};

const NavigationContext = createContext({
  ...DEFAULT_NAVIGATION,
  loading: true,
  error: null,
});

export function NavigationProvider({ children }) {
  const { data, loading, error } = useApi(
    (signal) => api.getNavigation(signal),
    DEFAULT_NAVIGATION,
    []
  );

  const value = {
    ...(data || DEFAULT_NAVIGATION),
    loading,
    error,
  };

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  return useContext(NavigationContext);
}
