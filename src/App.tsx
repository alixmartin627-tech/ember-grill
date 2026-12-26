import { DishDetailModal } from './components/DishDetailModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Toast } from './components/Toast';
import { StoreProvider, useStore } from './context/StoreContext';
import { BookTablePage } from './pages/BookTablePage';
import { CartPage } from './pages/CartPage';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';

function AppShell() {
  const { route } = useStore();

  return (
    <div className="min-h-screen flex flex-col bg-charcoal text-cream">
      <Header />
      <main className="flex-1">
        {route === 'home' && <HomePage />}
        {route === 'menu' && <MenuPage />}
        {route === 'book' && <BookTablePage />}
        {route === 'cart' && <CartPage />}
      </main>
      <Footer />
      <DishDetailModal />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppShell />
    </StoreProvider>
  );
}
