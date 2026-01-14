import { HiOutlineMenuAlt2 } from "react-icons/hi";
import { useInfoContext } from "../../../context/InfoContext";
import { Link } from "react-router-dom";
import "./Header.scss";

const Header = () => {
  const { resetSearch } = useInfoContext();

  return (
  <header className="app-header">
    
    <div className="header-left">
      <HiOutlineMenuAlt2 size={24} className="burger-icon" />
    </div>

    <div className="header-center">
      <Link to="/" aria-label="Go to Starter" onClick={() => resetSearch()}>
        <img src="/assets/logo.png" alt="Super Hero Logo" className="logo" />
      </Link>
    </div>

    <div className="header-right">
     <Link to="/favorites" aria-label="Go to Favorites">
        <img src="/assets/fav.png" alt="Favorites Logo" className="favorites-logo" />
      </Link>
    </div>

  </header>
);

}

export default Header
