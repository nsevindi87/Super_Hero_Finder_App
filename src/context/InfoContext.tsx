import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { type Hero } from "../types/interfaces";
import { type InfoContextType } from "../types/interfaces";

const InfoContext = createContext<InfoContextType | undefined>(undefined);

export const InfoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [heroes, setHeroes] = useState<Hero[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedHero, setSelectedHero] = useState<Hero | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [showResults, setShowResults] = useState(false);

  const fetchHeroes = async (name: string = "nick fury"): Promise<Hero[]> => {
    const KEY = import.meta.env.VITE_HERO_API_KEY;
    const BASE_URL = import.meta.env.VITE_HERO_API_BASE;

    setLoading(true);
    setError(null);

    try {
      const res = await axios.get(`${BASE_URL}/${KEY}/search/${name}`);
      if (res.data.response === "success") {
        setHeroes(res.data.results);
        return res.data.results;

      } else {
        setHeroes([]);
        return [];

      }
    } catch (err) {
      console.error(err);
      setError("Failed to fetch heroes");
      return [];

    } finally {
      setLoading(false);
    }
  };

  const fetchAndSelectHero = async (name: string): Promise<Hero | null> => {
    const results = await fetchHeroes(name);

    if (results.length > 0) {
      setSelectedHero(results[0]);
      return results[0];
    } else {
      setError(`No hero found with the name "${name}"`);
      setTimeout(() => {
        setError(null);
      }, 3000);

    }
    return null;
  };

  const fetchHeroById = async (id: string): Promise<Hero | null> => {
    const KEY = import.meta.env.VITE_HERO_API_KEY;
    const BASE_URL = import.meta.env.VITE_HERO_API_BASE;

    try {
      const res = await axios.get(`${BASE_URL}/${KEY}/${id}`);

      if (res.data && res.data.id) {
        return res.data;
      }
    } catch (err) {
      console.error("fetchHeroById failed", err);
    }

    return null;
  };



  const [favorites, setFavorites] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem("favorites.hero.ids");
      const arr = raw ? (JSON.parse(raw) as string[]) : [];
      return new Set(arr);
    } catch {
      return new Set();
    }
  });

  useEffect(() => {
    localStorage.setItem("favorites.hero.ids", JSON.stringify(Array.from(favorites)));
  }, [favorites]);

  const isFavorite = (id: string) => favorites.has(id);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

   const onSearch = async (e: React.FormEvent) => {
      e.preventDefault();
      const q = searchQuery.trim();
      if (!q) return;
      await fetchHeroes(q);
    };

  const resetSearch = () => {
    setHeroes([]);
    setSelectedHero(null);
    setError(null);
    setSearchQuery("");
  };


  return (
    <InfoContext.Provider
      value={{
        heroes,
        loading,
        error,
        fetchHeroes,
        searchQuery,
        setSearchQuery,
        favorites,
        isFavorite,
        toggleFavorite,
        selectedHero,
        setSelectedHero,
        fetchAndSelectHero,
        fetchHeroById,
        resetSearch,
        onSearch,
        showResults,
        setShowResults
      }}
    >
      {children}
    </InfoContext.Provider>
  );
};

export const useInfoContext = () => {
  const context = useContext(InfoContext);
  if (!context) throw new Error("useInfoContext must be used within InfoProvider");
  return context;
};
