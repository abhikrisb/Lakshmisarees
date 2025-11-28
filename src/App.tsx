import { useState } from 'react';
import { CartProvider } from './context/CartContext';
import { isAdminLoggedIn } from './lib/auth';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CategoriesPage from './pages/CategoriesPage';
import CartPage from './pages/CartPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboard from './pages/AdminDashboard';

type Page = 'home' | 'categories' | 'cart' | 'about' | 'contact' | 'admin';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [adminLoggedIn, setAdminLoggedIn] = useState(isAdminLoggedIn());
  const [searchQuery, setSearchQuery] = useState('');

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
    setSearchQuery('');
  };

  const handleAdminLogin = () => {
    setAdminLoggedIn(true);
  };

  const handleAdminLogout = () => {
    setAdminLoggedIn(false);
    setCurrentPage('home');
  };

  if (currentPage === 'admin') {
    if (!adminLoggedIn) {
      return <AdminLoginPage onLoginSuccess={handleAdminLogin} />;
    }
    return <AdminDashboard onLogout={handleAdminLogout} />;
  }

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col">
        <Header
          onNavigate={handleNavigate}
          currentPage={currentPage}
          onSearchChange={currentPage === 'categories' ? setSearchQuery : undefined}
        />

        <main className="flex-1">
          {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
          {currentPage === 'categories' && <CategoriesPage searchQuery={searchQuery} />}
          {currentPage === 'cart' && <CartPage onNavigate={handleNavigate} />}
          {currentPage === 'about' && <AboutPage />}
          {currentPage === 'contact' && <ContactPage />}
        </main>

        <Footer onNavigate={handleNavigate} />
      </div>
    </CartProvider>
  );
}

export default App;
