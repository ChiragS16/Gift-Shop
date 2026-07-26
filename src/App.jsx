import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { LandingPage } from '@/pages/LandingPage';
import { ProductsLayout } from '@/pages/Products/ProductsLayout';
import { ProductDetails } from '@/pages/Products/ProductDetails';
import { ProductBuilder } from '@/pages/Admin/ProductBuilder';
import { AdminProductList } from '@/pages/Admin/AdminProductList';
import { AdminOrders } from '@/pages/Admin/AdminOrders';
import { OrderDetails } from '@/pages/Admin/OrderDetails';
import { CartPage } from '@/pages/Cart/CartPage';
import { CheckoutPage } from '@/pages/Checkout/CheckoutPage';
import { OrderSuccess } from '@/pages/Checkout/OrderSuccess';
import { CartProvider } from '@/context/CartContext';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 2, // 2 minutes
      refetchOnWindowFocus: false,
    },
  },
});

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Customer Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/shop" element={<ProductsLayout />} />
        <Route path="/shop/:slug" element={<ProductDetails />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/order-success" element={<OrderSuccess />} />

        {/* Admin Routes */}
        <Route path="/admin/products" element={<AdminProductList />} />
        <Route path="/admin/products/new" element={<ProductBuilder />} />
        <Route path="/admin/products/:id/edit" element={<ProductBuilder />} />
        <Route path="/admin/orders" element={<AdminOrders />} />
        <Route path="/admin/orders/:id" element={<OrderDetails />} />

        {/* Legacy redirect */}
        <Route path="/admin" element={<AdminProductList />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <Router>
          <div className="min-h-screen flex flex-col bg-off-white text-navy font-body overflow-x-hidden">
            <Header />
            <main className="flex-grow">
              <AnimatedRoutes />
            </main>
            <Footer />
          </div>
        </Router>
      </CartProvider>
    </QueryClientProvider>
  );
}

export default App;
