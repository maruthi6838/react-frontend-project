import { Routes, Route } from "react-router-dom";
import { useState, lazy, Suspense } from "react";
import Counter from "./Componant/testing/Counter";
import LoginWithOTP from "./Componant/data/LoginWithOTP";

const Navbar = lazy(() => import("./Componant/layout/Navbar"));
const Hero = lazy(() => import("./Componant/pages/Hero"));
const Footer = lazy(() => import("./Componant/layout/Footer"));
const Products = lazy(() => import("./Componant/ui/Products"));
const ProductDetails = lazy(() => import("./Componant/ui/ProductDetails"));
const Home = lazy(() => import("./Componant/pages/Home"));

function App() {
  const [search, setSearch] = useState("");

  return (
    <Suspense fallback={<h2>Loading...</h2>}>
      <Navbar search={search} setSearch={setSearch} />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <Home />
              <Products search={search} />
            </>
          }
        />

        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/login" element={<LoginWithOTP />} />
      </Routes>

      <Footer />
      <Counter />
    </Suspense>
  );
}

export default App;