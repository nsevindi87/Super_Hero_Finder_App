import { useInfoContext} from "../../context/InfoContext";
import { HiOutlineStar, HiStar } from "react-icons/hi2";
import { type Hero } from "../../types/interfaces";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./FavoritesPage.scss";

const FavoritesPage: React.FC = () => {
  const {
    favorites,
    isFavorite,
    toggleFavorite,
    setSelectedHero,
    fetchHeroById,
  } = useInfoContext();

  const [favHeroes, setFavHeroes] = useState<Hero[]>([]);
  const [loadingFavs, setLoadingFavs] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const loadFavorites = async () => {
      if (favorites.size === 0) {
        setFavHeroes([]);
        return;
      }

      setLoadingFavs(true);

      const ids = Array.from(favorites);

      const results: Hero[] = [];

      for (const id of ids) {
        const hero = await fetchHeroById(id);
        if (hero) {
          results.push(hero);
        }
      }

      setFavHeroes(results);
      setLoadingFavs(false);
    };

    loadFavorites();
  }, [favorites]);

  return (
    <div className="favorites-page">
      <div className="favorites-hero">
        <h1 className="favorites-title">Hello, Superhero Fan! 👋</h1>
        <p className="favorites-subtitle">
          The superheroes you added to your favorites are shown here.
        </p>
        <div className="favorites-count">
          Favorites: <span className="favorites-count-badge">{favorites.size}</span>
        </div>
      </div>

      {loadingFavs && <div style={{ textAlign: "center" }}>Loading favorites...</div>}

      {!loadingFavs && favHeroes.length === 0 && (
        <div className="favorites-empty">
          <p>No favorites yet. Go add some heroes ⭐</p>
          <button className="favorites-btn" onClick={() => navigate("/")}>
            Go to Heroes
          </button>
        </div>
      )}

      {!loadingFavs && favHeroes.length > 0 && (
        <div className="heroes-grid">
          {favHeroes.map((hero) => {
            const fav = isFavorite(hero.id);

            return (
              <button
                key={hero.id}
                type="button"
                className="hero-card"
                onClick={() => {
                  setSelectedHero(hero);
                  navigate(`/heroes/${hero.id}`);
                }}
              >
                <button
                  type="button"
                  className="favorite-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleFavorite(hero.id);
                  }}
                  aria-label={fav ? "Remove from favorites" : "Add to favorites"}
                >
                  {fav ? <HiStar size={22} /> : <HiOutlineStar size={22} />}
                </button>

                <div className="hero-image-wrap">
                  <img
                    className="hero-image"
                    src={hero.image?.url || "/assets/default_img.png"}
                    alt={hero.name}
                    onError={(e) => {
                      const img = e.currentTarget;
                      img.onerror = null;
                      img.src = "/assets/default_img.png";
                    }}
                  />
                </div>

                <div className="hero-info">
                  <div className="hero-name">{hero.name}</div>
                  <div className="hero-films-title">Power Stats</div>

                  <ul className="hero-films">
                    <li>🧠 Intelligence: {hero.powerstats.intelligence}</li>
                    <li>💪 Strength: {hero.powerstats.strength}</li>
                    <li>⚡ Speed: {hero.powerstats.speed}</li>
                  </ul>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default FavoritesPage;