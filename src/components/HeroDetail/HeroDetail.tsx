
import { useInfoContext } from '../../context/InfoContext';
import './HeroDetail.scss';
import { useNavigate, useParams } from "react-router-dom";
import { useEffect } from 'react';

const HeroDetail = () => {
  const { selectedHero, fetchAndSelectHero, error, fetchHeroById } = useInfoContext();
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (!selectedHero && id) {
      fetchHeroById(id);
    }
  }, [id, selectedHero]);

  if (!selectedHero) {
    return (
      <>
        <div style={{ padding: 40 }}>
          Loading hero...
        </div>
        <button onClick={() => navigate("/")}>Go Home</button>
      </>
    );
  }

  const hero = selectedHero;

  const stats = [
    { label: "Intelligence", value: Number(hero.powerstats.intelligence) || 0 },
    { label: "Strength", value: Number(hero.powerstats.strength) || 0 },
    { label: "Speed", value: Number(hero.powerstats.speed) || 0 },
    { label: "Durability", value: Number(hero.powerstats.durability) || 0 },
    { label: "Power", value: Number(hero.powerstats.power) || 0 },
    { label: "Combat", value: Number(hero.powerstats.combat) || 0 },
  ];

  return (
    <div className="hero-detail-page">
      {error && (
        <div className="ui-warning-toast">
          ⚠️ {error}
        </div>
      )}
      <button className="back-btn" onClick={() => navigate("/heroes")}>
        ← Home
      </button>

      <div className="hero-detail-card">
        <div className="hero-detail-image-wrap">
          
          <img
            className="hero-detail-image"
            src={hero.image?.url || "/assets/default_img.png"}
            alt={hero.name}
            onError={(e) => {
              const target = e.currentTarget;
              target.onerror = null;
              target.src = "/assets/default_img.png";
            }}
          />
        </div>

        <div className="hero-detail-info">
          <h1 className="hero-detail-name">{hero.name}</h1>

          <h3>Power Stats</h3>

          <div className="stats-list">
            {stats.map((s) => (
              <div key={s.label} className="stat-row">
                <div className="stat-label">
                  {s.label}
                  <span className="stat-value">{s.value}</span>
                </div>

                <div className="stat-bar-bg">
                  <div
                    className="stat-bar-fill"
                    style={{ width: `${Math.min(s.value, 100)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="hero-detail-bottom">
        <div className="hero-detail-block">
          <h2>Biography</h2>

          <p>
            <b>Full Name:</b> {hero.biography["full-name"]}
          </p>
          <p>
            <b>Alter Egos:</b> {hero.biography["alter-egos"]}
          </p>
          <p>
            <b>Publisher:</b> {hero.biography.publisher}
          </p>
          <p>
            <b>First Appearance:</b> {hero.biography["first-appearance"]}
          </p>
          <p>
            <b>Place of Birth:</b> {hero.biography["place-of-birth"]}
          </p>
          <p>
            <b>Alignment:</b> {hero.biography.alignment}
          </p>

          {hero.biography.aliases?.length > 0 && (
            <div className="hero-aliases-section">
              <h3>Also known as</h3>
              <div className="hero-aliases-list">
                {hero.biography.aliases.map((alias) => (
                  <button
                    key={alias}
                    className="hero-alias-chip"
                    onClick={async () => {
                      const newHero = await fetchAndSelectHero(alias);
                      if (newHero) {
                        navigate(`/heroes/${newHero.id}`);
                      }
                    }}
                  >
                    {alias}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="hero-detail-block">
          <h2>Appearance</h2>

          <p>
            <b>Gender:</b> {hero.appearance.gender}
          </p>
          <p>
            <b>Race:</b>{" "}
            {hero.appearance.race && hero.appearance.race !== "null"
              ? hero.appearance.race
              : "Unknown"}
          </p>
          <p>
            <b>Height:</b> {hero.appearance.height.join(" / ")}
          </p>
          <p>
            <b>Weight:</b> {hero.appearance.weight.join(" / ")}
          </p>
          <p>
            <b>Eye Color:</b> {hero.appearance["eye-color"]}
          </p>
          <p>
            <b>Hair Color:</b> {hero.appearance["hair-color"]}
          </p>
        </div>
      </div>
    </div>
  );
};

export default HeroDetail;
