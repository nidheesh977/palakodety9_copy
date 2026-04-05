

import Navbar from "./components/Navbar";
import HeroSection from "./components/common/HeroSection";
import LatestArticles from "./components/common/ArticleCard";
import CineKatha from "./components/common/CineKatha";
import FeaturedCategories from "./components/common/FeaturedCategories";
import HighlightedArticles from "./components/common/HighlightedArticles";
import AuthorIntro from "./components/common/AuthorIntro";
import Footer from "./components/common/Footer";
import FilmsPage from "./components/pages/FilmsPage";
import ScrollToTop from "./components/common/ScrollToTop";
import CineKathaPage from "./components/pages/CineKathaPage";
import ApuroopaChitraluPage from "./components/pages/ApuroopaChitraluPage";
import AboutPage from "./components/pages/AboutPage";
import ContactPage from "./components/pages/ContactPage";
import BlogDetailsPage from "./components/pages/BlogDetailsPage";


import { Routes, Route } from "react-router-dom";
import ArticlesPage from "./components/pages/ArticlesPage";
import FilmPersonalitiesPage from "./components/pages/FilmPersonalitiesPage";
import OscarPage from "./components/pages/OscarPage";
import ArticleDetailsPage from "./components/pages/ArticleDetailPage";
import CineKathaDetailsPage from "./components/pages/CineKathaDetailPage";
import ApuroopaChitraluDetailsPage from "./components/pages/ApuroopaChitraluDetailsPage";
import OscarDetailsPage from "./components/pages/OscarDetailsPage";
import FilmPersonalitiesDetailsPage from "./components/pages/FilmPersonalitiesDetailsPage";

function HomePage() {
  return (
    <>
      <HeroSection />
      <LatestArticles />
      <CineKatha />
      <FeaturedCategories />
      <HighlightedArticles />
      <AuthorIntro />
    </>
  );
}

function App() {
  return (
    <>
      <Navbar />
      <ScrollToTop />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/films" element={<FilmsPage />} />
        <Route path="/films/:id" element={<BlogDetailsPage />} />
        <Route path="/cine-katha" element={<CineKathaPage />} />
        <Route path="/cine-katha/:id" element={<CineKathaDetailsPage />} />
        <Route path="/articles" element={<ArticlesPage />} />
        <Route path="/articles/:id" element={<ArticleDetailsPage />} />
        <Route path="/apuroopa-chitralu" element={<ApuroopaChitraluPage />} />
        <Route path="/apuroopa-chitralu/:id" element={<ApuroopaChitraluDetailsPage />} />
        <Route path="/film-personalities" element={<FilmPersonalitiesPage />} />
        <Route path="/film-personalities/:id" element={<FilmPersonalitiesDetailsPage />} />
        <Route path="/oscar" element={<OscarPage />} />
        <Route path="/oscar/:id" element={<OscarDetailsPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;