import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, lazy, Suspense } from "react";
import Counter from "./Componant/testing/Counter";
<<<<<<< HEAD

=======
import LoginWithOTP from "./Componant/data/LoginWithOTP";
>>>>>>> 8dad94f (thurseday)

const Navbar = lazy(() => import("./Componant/layout/Navbar"));
const Hero = lazy(() => import("./Componant/pages/Hero"));
const Footer = lazy(() => import("./Componant/layout/Footer"));
const Products = lazy(() => import("./Componant/ui/Products"));
const ProductDetails = lazy(() => import("./Componant/ui/ProductDetails"));
<<<<<<< HEAD
const Home = lazy(() => import('./Componant/pages/Home'));

=======
const Home = lazy(() => import("./Componant/pages/Home"));
>>>>>>> 8dad94f (thurseday)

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
<<<<<<< HEAD
      </Routes>

      <Footer />
      <Counter/>
=======
        <Route path="/login" element={<LoginWithOTP />} />
      </Routes>

      <Footer />
      <Counter />
>>>>>>> 8dad94f (thurseday)
    </Suspense>
  );
}

<<<<<<< HEAD

=======
>>>>>>> 8dad94f (thurseday)
export default App;