import { Button } from "./ui/button";
import { ProductVerification } from "./ProductVerification";

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  isLoggedIn: boolean;
  userType?: 'farmer' | 'pharma';
}

export function Header({ currentPage, onNavigate, isLoggedIn, userType }: HeaderProps) {
  return (
    <header className="bg-white/80 backdrop-blur-md shadow-veritas border-b border-border/50 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div 
            className="flex items-center space-x-3 cursor-pointer group"
            onClick={() => onNavigate('home')}
          >
            <div className="relative">
              {/* Using SVG instead of lucide-react icon */}
              <svg className="h-8 w-8 text-primary group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              <div className="absolute inset-0 bg-secondary/20 rounded-full blur-sm group-hover:blur-md transition-all duration-200"></div>
            </div>
            <span className="text-2xl font-bold text-gradient">Veritas</span>
          </div>
          
          <nav className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => onNavigate('home')}
              className={`relative px-3 py-2 rounded-lg transition-all duration-200 ${
                currentPage === 'home' 
                  ? 'text-primary bg-primary/10' 
                  : 'text-slate-600 hover:text-primary hover:bg-primary/5'
              }`}
            >
              Home
            </button>
            <button 
              onClick={() => onNavigate('veritas')}
              className={`relative px-3 py-2 rounded-lg transition-all duration-200 ${
                currentPage === 'veritas' 
                  ? 'text-primary bg-primary/10' 
                  : 'text-slate-600 hover:text-primary hover:bg-primary/5'
              }`}
            >
              Veritas Platform
            </button>
            <button 
              onClick={() => onNavigate('ayurveda')}
              className={`relative px-3 py-2 rounded-lg transition-all duration-200 ${
                currentPage === 'ayurveda' 
                  ? 'text-green-600 bg-green-100' 
                  : 'text-slate-600 hover:text-green-600 hover:bg-green-50'
              }`}
            >
              Ayurveda Traceability
            </button>
            <button 
              onClick={() => onNavigate('about')}
              className={`relative px-3 py-2 rounded-lg transition-all duration-200 ${
                currentPage === 'about' 
                  ? 'text-primary bg-primary/10' 
                  : 'text-slate-600 hover:text-primary hover:bg-primary/5'
              }`}
            >
              About
            </button>
            {isLoggedIn && (
              <button 
                onClick={() => onNavigate(userType === 'farmer' ? 'farmer-portal' : 'pharma-portal')}
                className={`relative px-3 py-2 rounded-lg transition-all duration-200 ${
                  currentPage === 'farmer-portal' || currentPage === 'pharma-portal' 
                    ? 'text-primary bg-primary/10' 
                    : 'text-slate-600 hover:text-primary hover:bg-primary/5'
                }`}
              >
                {userType === 'farmer' ? 'My Portal' : 'Search Herbs'}
              </button>
            )}
            
            <ProductVerification 
              trigger={
                <button className="text-slate-600 hover:text-primary hover:bg-primary/5 px-3 py-2 rounded-lg transition-all duration-200">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </button>
              }
            />
          </nav>
          
          <div className="flex items-center space-x-4">
            {!isLoggedIn ? (
              <>
                <Button
                  variant="outline"
                  onClick={() => onNavigate('login')}
                  className="border-primary/50 text-primary hover:bg-primary hover:text-white rounded-xl transition-all duration-200"
                >
                  Login
                </Button>
                <Button
                  onClick={() => onNavigate('signup')}
                  className="gradient-primary hover:opacity-90 rounded-xl transition-all duration-200 shadow-veritas"
                >
                  Sign Up
                </Button>
              </>
            ) : (
              <div className="flex items-center space-x-3 bg-slate-50/80 rounded-xl px-4 py-2">
                <div className="p-1 bg-primary/10 rounded-lg">
                  {/* Using SVG instead of lucide-react icon */}
                  <svg className="h-4 w-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <span className="text-sm text-slate-600 capitalize font-medium">{userType} Portal</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onNavigate('logout')}
                  className="ml-2 rounded-lg border-slate-200"
                >
                  Logout
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}