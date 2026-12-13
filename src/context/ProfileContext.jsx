import { usePortfolioData } from './PortfolioDataContext';

export function ProfileProvider({ children }) {
  return children;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useProfile() {
  const { profile, isLiveSynced } = usePortfolioData();
  return { profile, isLiveSynced };
}
