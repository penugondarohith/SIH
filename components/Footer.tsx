export function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 mt-auto relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900/20 to-purple-900/20"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="relative">
                {/* Using SVG instead of lucide-react icon */}
                <svg className="h-8 w-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <div className="absolute inset-0 bg-cyan-400/20 rounded-full blur-sm"></div>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-cyan-300 to-blue-300 bg-clip-text text-transparent">Veritas</span>
            </div>
            <p className="text-slate-400 max-w-md leading-relaxed">
              Pioneering the future of agricultural innovation through intelligent connections 
              between farmers and pharmaceutical leaders worldwide.
            </p>
          </div>
          
          <div>
            <h3 className="font-bold text-white mb-6 flex items-center">
              {/* Using SVG instead of lucide-react icon */}
              <svg className="h-4 w-4 mr-2 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
              Platform
            </h3>
            <ul className="space-y-3 text-slate-400">
              <li><a href="#" className="hover:text-cyan-300 transition-colors duration-200">About Veritas</a></li>
              <li><a href="#" className="hover:text-cyan-300 transition-colors duration-200">How it Works</a></li>
              <li><a href="#" className="hover:text-cyan-300 transition-colors duration-200">For Farmers</a></li>
              <li><a href="#" className="hover:text-cyan-300 transition-colors duration-200">For Pharma</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-white mb-6 flex items-center">
              {/* Using SVG instead of lucide-react icon */}
              <svg className="h-4 w-4 mr-2 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
              Support
            </h3>
            <ul className="space-y-3 text-slate-400">
              <li><a href="#" className="hover:text-blue-300 transition-colors duration-200">Contact</a></li>
              <li><a href="#" className="hover:text-blue-300 transition-colors duration-200">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-300 transition-colors duration-200">Terms of Service</a></li>
              <li><a href="#" className="hover:text-blue-300 transition-colors duration-200">Help Center</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-slate-800 mt-12 pt-8 text-center">
          <p className="text-slate-500">&copy; 2024 Veritas. All rights reserved. Revolutionizing Agricultural Innovation.</p>
        </div>
      </div>
    </footer>
  );
}