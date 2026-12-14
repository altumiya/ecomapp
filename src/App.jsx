import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './assets/components/pages/Home'
import About from './assets/components/pages/About'
import Services from './assets/components/pages/Services'
import Contact from './assets/components/pages/Contact'
import Cart from './assets/components/pages/Cart'
import Register from './assets/components/pages/Register'
import Login from './assets/components/pages/Login'
import MainLayout from './layouts/MainLayout'
import Product from './assets/components/pages/Product'
import ProductDetails from './assets/components/pages/ProductDetails'
import Error from './assets/components/pages/Error'
import ProductAPI from './assets/components/pages/ProductAPI'

function App() {
  return (
    <Router>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/product" element={<Product />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/ProductAPI" element={<ProductAPI />} />
          
        </Route>
        <Route path="*" element={<Error />} />
      </Routes>
    </Router>

  )
}

export default App

