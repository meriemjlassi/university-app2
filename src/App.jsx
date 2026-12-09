
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Films from "./pages/Films";
import FilmDetails from "./pages/FilmDetails";
import AddFilm from "./pages/AddFilm";
import EditFilm from "./pages/EditFilm";
import Favorites from "./pages/Favorites";
import NotFound from "./pages/NotFound";

import { MovieProvider } from "./context/MovieContext";
import { FavoriteProvider } from "./context/FavoriteContext";

function App() {
  return (
    <MovieProvider>
      <FavoriteProvider>
        <BrowserRouter>
          <Navbar />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/films" element={<Films />} />
            <Route path="/films/:id" element={<FilmDetails />} />
            <Route path="/films/ajouter" element={<AddFilm />} />
            <Route path="/films/modifier/:id" element={<EditFilm />} />
            <Route path="/favoris" element={<Favorites />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          <Footer />
        </BrowserRouter>
      </FavoriteProvider>
    </MovieProvider>
  );
}

export default App;
