import './StartPage.scss';
import { Link } from "react-router-dom";

const StartPage = () => {
  return (
    <div className="start-screen">
      <div className="content-wrapper">
        <h1 className="title">
          Explore the World of Superheros
        </h1>

        <div className="button-section">
          <div className="button-section">
            <Link to="/heroes">
              <button className="try-button">
                Search Your Hero
              </button>
            </Link>
          </div>

        </div>
      </div>
      <div className="image-container">
        <img src="/assets/Super_heros.png" alt="Super_Hero" className="hero-img" />
      </div>
    </div>
  )
}

export default StartPage
