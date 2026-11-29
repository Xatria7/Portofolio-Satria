import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { CollaboratorRecommendation, DirectoryUser } from "../types";
import { loadFromStorage, saveToStorage } from "../utils/storage";

const FAVORITES_STORAGE_KEY = "portal_satria_favorites_v1";
const RECOMMENDATIONS_STORAGE_KEY = "portal_satria_recommendations_v1";

interface AppContextValue {
  favorites: DirectoryUser[];
  toggleFavorite: (user: DirectoryUser) => void;
  isFavorite: (userId: number) => boolean;
  recommendations: CollaboratorRecommendation[];
  addRecommendation: (name: string, role: string, note: string) => void;
  removeRecommendation: (id: string) => void;
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

interface AppProviderProps {
  children: ReactNode;
}

/**
 * Global context provider managing saved favorite directory users and collaborator recommendations.
 */
export function AppProvider({ children }: AppProviderProps) {
  const [favorites, setFavorites] = useState<DirectoryUser[]>(() =>
    loadFromStorage<DirectoryUser[]>(FAVORITES_STORAGE_KEY, [])
  );
  const [recommendations, setRecommendations] = useState<CollaboratorRecommendation[]>(() =>
    loadFromStorage<CollaboratorRecommendation[]>(RECOMMENDATIONS_STORAGE_KEY, [])
  );

  useEffect(() => {
    saveToStorage<DirectoryUser[]>(FAVORITES_STORAGE_KEY, favorites);
  }, [favorites]);

  useEffect(() => {
    saveToStorage<CollaboratorRecommendation[]>(RECOMMENDATIONS_STORAGE_KEY, recommendations);
  }, [recommendations]);

  const toggleFavorite = (user: DirectoryUser): void => {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.id === user.id);
      if (exists) {
        return prev.filter((item) => item.id !== user.id);
      }
      return [...prev, user];
    });
  };

  const isFavorite = (userId: number): boolean => {
    return favorites.some((item) => item.id === userId);
  };

  const addRecommendation = (name: string, role: string, note: string): void => {
    const newItem: CollaboratorRecommendation = {
      id: `rec-${Date.now()}`,
      name: name.trim(),
      role: role.trim(),
      note: note.trim(),
      createdAt: new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    };
    setRecommendations((prev) => [newItem, ...prev]);
  };

  const removeRecommendation = (id: string): void => {
    setRecommendations((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite,
        recommendations,
        addRecommendation,
        removeRecommendation,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

/**
 * Hook to access the global AppContext safely inside AppProvider.
 */
export function useAppContext(): AppContextValue {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useAppContext harus digunakan di dalam AppProvider.");
  }
  return context;
}
