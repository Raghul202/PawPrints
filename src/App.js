import { Routes, Route } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Home from "./components/Home";
import Pets from "./components/Pets";
import Awards from "./components/Awards";
import Contact from "./components/Contact";
import Shop from "./components/Shop";
import Register from "./components/Register";


function App() {
  return (
    <div>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pets" element={<Pets />} />
        <Route path="/awards" element={<Awards />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/register" element={<Register/>}/>
    
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
