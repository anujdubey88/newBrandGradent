import { Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./components/common/Navbar";
import HomePage from "./pages/HomePage";
import Projects from "./pages/Projects";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import OldeStories from "./components/portfoliiosubpages/OldeStories";
import Jewellery from "./components/portfoliiosubpages/Jewellery";
import Banners from "./components/portfoliiosubpages/Banners";
import Brand from "./components/portfoliiosubpages/Brand";
import Webdesign from "./components/portfoliiosubpages/Webdesign";
import Webdev from "./components/portfoliiosubpages/Webdev";
import Footer from "./components/common/Footer";
import Astha from "./components/team/Astha";
import Rahul from "./components/team/Rahul";
import Jeremy from "./components/team/Jeremy";
import Ankit from "./components/team/Ankit";
import AdminApp from "./admin/AdminApp";
import { ContentProvider } from "./context/ContentContext";
import { AuthProvider } from "./context/AuthContext";
import Login from "./components/auth/Login";
import TestConnection from "./components/debug/TestConnection";


function App() {
  return (
    <AuthProvider>
      <ContentProvider>
        <AppContent />
      </ContentProvider>
    </AuthProvider>
  );
}

function AppContent() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  // If it's an admin route, render only the admin app
  if (isAdminRoute) {
    return (
      <Routes>
        <Route path="/admin/*" element={<AdminApp />} />
      </Routes>
    );
  }

  // Otherwise, render the regular website
  return (
    <>
      <Navbar/>
      <Routes>
        <Route path="/" element={<HomePage/>}/>
        <Route path="/portfolio" element={<Projects/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/services" element={<Services/>}/>
        <Route path="/contact" element={<Contact/>}></Route>
        <Route path="/login" element={<Login/>}></Route>
        <Route path="/test-connection" element={<TestConnection/>}></Route>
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
        {/* Catch all route - redirect unknown routes to home */}
        <Route path="*" element={<HomePage/>}></Route>
      </Routes>
      <Footer/>
    </>
  );
}

export default App;