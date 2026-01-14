import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useInfoContext } from "../../context/InfoContext";
import "./HeroesPage.scss";
import { HiOutlineStar, HiStar } from "react-icons/hi2";

const HeroesPage: React.FC = () => {
  const { heroes, loading, isFavorite, toggleFavorite, setSelectedHero, searchQuery, setSearchQuery,onSearch,showResults, setShowResults} = useInfoContext();

  const navigate = useNavigate();
  const hasResults = heroes.length > 0;

  useEffect(() => {
    if (hasResults) {
      const t = setTimeout(() => setShowResults(true), 350);
      return () => clearTimeout(t);
    } else {
      setShowResults(false);
    }
  }, [hasResults]);

  return (
    <div className={`heroes-page ${hasResults ? "has-results" : "empty"}`}>
      <form className="search-bar" onSubmit={onSearch}>
        <input
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search a hero… (e.g. Batman)"
        />
        <button className="search-btn" type="submit" disabled={loading}>
          Search
        </button>
      </form>
      {hasResults && (
        <div className={`results-wrap ${showResults ? "show" : ""}`}>
          <div className="loading-slot" aria-live="polite">
            <span className={loading ? "loading-text is-visible" : "loading-text"}>
              Loading...
            </span>
          </div>

          <h2 className="heroes-title">Heroes List</h2>

          <div className="heroes-grid">
            {heroes.map((hero) => {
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
                        const target = e.currentTarget;
                        target.onerror = null;
                        target.src = "/assets/default_img.png";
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
        </div>
      )}
    </div>
  );
};

export default HeroesPage;
