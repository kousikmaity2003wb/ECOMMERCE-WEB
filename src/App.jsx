import { Routes, Route, BrowserRouter } from "react-router-dom";
import { useEffect, useState } from "react";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Products from "./pages/Products";
import Layout from "./components/Layout";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(()=> {
    async function fetchData() {
      try {
        const response = await fetch(
          "https://dummyjson.com/products"
        );

        const data = await response.json();

        setProducts(data.products);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    }

    fetchData();
  }, []);

  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home products={products} />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route
          path="products"
          element={<Products products={products} />}
        />
      </Route>
    </Routes>
    </BrowserRouter>
  );
}

export default App;
