import { Route, Routes } from "react-router-dom"
import Home from "./pages/Home.jsx"
import View from "./pages/View.jsx"
import Wishlistpage from "./pages/Wishlistpage.jsx"
import Cart from "./pages/Cart.jsx"
import Pnf from "./pages/Pnf.jsx"
import Footer from "./components/Footer.jsx"

function App() {
  

  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/:id/view" element={<View />} />
        <Route path="/wishlist" element={<Wishlistpage />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/*" element={<Pnf />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
