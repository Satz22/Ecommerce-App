import './App.css';
import Footer from './components/Footer';
import Header from './components/Header';
import Home from './pages/home';
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import ProductDetail from './pages/ProductDetail';
import { useState } from 'react';

function App() {
  const [cartitems, setCartitems] = useState([]);
  return (
    <div className="App">
      <Router>
        <Header cartitems={cartitems} />
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/search" element={<Home/>} />
          <Route path="/product/:id" element={<ProductDetail cartitems={cartitems} setCartitems={setCartitems} />} />
        </Routes>
        <Footer/>
      </Router>
    </div>
  );
}

export default App;
