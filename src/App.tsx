import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { InfoProvider } from './context/InfoContext';
import Header from './components/Layout/Header/Header';
import Footer from './components/Layout/Footer/Footer';
import StartPage from './components/StartPage/StartPage';
import HeroesPage from './components/HeroesPage/HeroesPage';
import HeroDetail from './components/HeroDetail/HeroDetail';
import FavoritesPage from './components/FavoritesPage/FavoritesPage';


function App() {
  return (
    <BrowserRouter>
      <InfoProvider>
        <Header />
        <Routes>
          <Route path="/" element={<StartPage />} />
          <Route path="/heroes" element={<HeroesPage />} />
          <Route path="/heroes/:id" element={<HeroDetail />} />
          <Route path="/favorites" element={<FavoritesPage />} />
        </Routes>
        <Footer />
      </InfoProvider>
    </BrowserRouter>
  );
}
export default App
