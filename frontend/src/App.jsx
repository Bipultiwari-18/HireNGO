
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import PartnerCarousel from "./components/PartnerCarousel";
import ImpactMetrics from "./components/ImpactMetrices";
import About from "./Pages/About";
import Footer from "./components/Footer";
import Terms from "./Pages/Terms";
import Privacy  from "./Pages/Privacy";
import Jobs from "./pages/Jobs";
import JobDetails from "./pages/JobDetails";

const Home = () => {
  return (
    <>
      <HeroSection />         
      <PartnerCarousel />
      <ImpactMetrics />
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About/>} />
        <Route path="/terms" element={<Terms/>} />
        <Route path="/privacy" element={<Privacy/>} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetails />} />

      </Routes>
      
      <Footer/>
    </BrowserRouter>
  );
};

export default App;
