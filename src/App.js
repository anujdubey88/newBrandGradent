import { Route, Routes } from "react-router-dom";
import Navbar from "./components/common/Navbar";
import HomePage from "./pages/HomePage";
import Projects from "./pages/Projects";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import OldeStories from "./components/portfoliiosubpages/OldeStories";
import Jewellery from "./components/portfoliiosubpages/Jewellery";
import Banners from "./components/portfoliiosubpages/Banners"
import Brand from "./components/portfoliiosubpages/Brand"
import Webdesign from "./components/portfoliiosubpages/Webdesign"
import Webdev from "./components/portfoliiosubpages/Webdev"
import Footer from "./components/common/Footer";
import Astha from "./components/team/Astha";
import Rahul from "./components/team/Rahul";
import Jeremy from "./components/team/Jeremy";
import Ankit from "./components/team/Ankit";


function App() {
  return (
    <>
      <Navbar/>
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/portfolio" element={<Projects/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/services" element={<Services/>}/>
        <Route path="/contact" element={<Contact/>}></Route>
        <Route path="/oldStories" element={<OldeStories/>}></Route>
        <Route path="/jewellery" element= {<Jewellery/>}></Route>
        <Route path="/brand" element= {<Brand/>}></Route>
        <Route path="/banner" element= {<Banners/>}></Route>
        <Route path="/webdesign" element= {<Webdesign/>}></Route>
        <Route path="/webdev" element= {<Webdev/>}></Route>
        <Route path="/about/astha" element={<Astha/>}></Route>
        <Route path="/about/rahul" element={<Rahul/>}></Route>
        <Route path="/about/jeremy" element={<Jeremy/>}></Route>
        <Route path="/about/ankit" element={<Ankit/>}></Route>
      </Routes>
      <Footer/>
    
    </>
  );
}

export default App;