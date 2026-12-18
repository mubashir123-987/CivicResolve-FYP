import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Stat from "./Components/Stat";
import HowItWorks from "./Components/HowItWorks";
import Categories from "./Components/Categories";
import Footer from "./Components/Footer";
import About from "./Components/About";
import { BrowserRouter, Routes, Route } from "react-router";

const App = () => {
  return( 
       <BrowserRouter>
       <Navbar />
       <Routes>
       <Route path="/" element ={
        <>
        <Hero />
      <Stat />
      <HowItWorks />
      <Categories />
      </>
       } />
      <Route path="/about" element= {<About />} />
      </Routes>
      <Footer />
      </BrowserRouter>
  );
};

export default App;