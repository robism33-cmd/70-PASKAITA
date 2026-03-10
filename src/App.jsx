import "./App.css";
import Navbar from "./components/Navbar/Navbar.jsx";
import HeroHeader from "./components/HeroHeader/HeroHeader.jsx";
import Services from "./components/Services/Services.jsx";
import AboutUs from "./components/AboutUs/AboutUs.jsx";
import Footer from "./components/Footer/Footer.jsx";

function App() {
  return (
    <div className="app">
      <Navbar />
      <HeroHeader />
      <Services />
      <AboutUs />
      <Footer />
    </div>
  );
}

export default App;
