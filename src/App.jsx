import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { LandingPage } from '@/pages/LandingPage';
import { ProductsLayout } from '@/pages/Products/ProductsLayout';
import { ProductDetails } from '@/pages/Products/ProductDetails';
import { ProductBuilder } from '@/pages/Admin/ProductBuilder';
import { CartPage } from '@/pages/Cart/CartPage';

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<LandingPage />} />
        <Route path="/shop" element={<ProductsLayout />} />
        <Route path="/shop/:productId" element={<ProductDetails />} />
        <Route path="/admin" element={<ProductBuilder />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col bg-off-white text-navy font-body overflow-x-hidden">
        <Header />
        <main className="flex-grow">
          <AnimatedRoutes />
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
