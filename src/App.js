import { Routes, Route } from "react-router-dom";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Home from "./components/Home";
import Pets from "./components/Pets";
import Awards from "./components/Awards";
import Contact from "./components/Contact";
import Shop from "./components/Shop";
import Register from "./components/Register";
import List from "./components/list";
import List1 from "./components/list1";
import Detail from "./components/details";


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
        <Route path="/register" element={<Register />} />
        <Route path="/list" element={<List />}></Route>
        <Route path="/list1" element={<List1 />}></Route>
        <Route path="/list/:name" element={<Detail />} />
        
      </Routes>

      <Footer />
    </div>
  );
}
<<<<<<< HEAD
x
=======
>>>>>>> d85c5bf (Make pet shop responsive)
export default App;
