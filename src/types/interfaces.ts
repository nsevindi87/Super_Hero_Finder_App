export interface Hero {
  id: string;
  name: string;
  image: { url: string };

  powerstats: {
    intelligence: string;
    strength: string;
    speed: string;
    durability: string;
    power: string;
    combat: string;
  };

  biography: {
    ["full-name"]: string;
    ["alter-egos"]: string;
    aliases: string[];
    ["place-of-birth"]: string;
    ["first-appearance"]: string;
    publisher: string;
    alignment: string;
  };

  appearance: {
    gender: string;
    race: string;
    height: string[];
    weight: string[];
    ["eye-color"]: string;
    ["hair-color"]: string;
  };
}

export interface InfoContextType {
  heroes: Hero[];
  loading: boolean;
  error: string | null;
  fetchHeroes(name: string, options?: any): Promise<Hero[]>;
  searchQuery: string;
  setSearchQuery: (value: string) => void;
  favorites: Set<string>;
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string) => void;
  selectedHero: Hero | null;
  setSelectedHero: (hero: Hero) => void;
  fetchAndSelectHero(name: string): Promise<Hero | null>;
  fetchHeroById: (id: string) => Promise<Hero | null>;
  resetSearch: () => void;
  onSearch: (e: React.FormEvent) => Promise<void>;
  showResults: boolean;
  setShowResults: (value: boolean) => void;
}