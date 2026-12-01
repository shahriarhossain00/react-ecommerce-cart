import "./App.css";
import Home from "./pages/Home"
import Navbar from "./components/Navbar";
import ProductDetails from "./pages/ProductDetails";
import{Routes, Route} from "react-router-dom"

function App() {
  return (
    <div className="App">

      <Navbar/>
      
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/product/:id" element={<ProductDetails/>}/>
      </Routes>
      
    </div>
  );
}

export default App;