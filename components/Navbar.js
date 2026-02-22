function Navbar() {
  try {
    return (
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm" data-name="navbar" data-file="components/Navbar.js">
        <div className="container-custom h-16 flex items-center justify-between">
          {/* Logo */}
          <a href="index.html" className="flex items-center gap-2 cursor-pointer hover:opacity-90 transition-opacity">
            <div className="w-8 h-8 bg-[var(--primary-color)] rounded-lg flex items-center justify-center text-white">
              <div className="icon-glasses text-xl"></div>
            </div>
            <span className="text-2xl font-bold tracking-tight text-[var(--secondary-color)]">
              Vision<span className="text-[var(--primary-color)]">Plus</span>
            </span>
          </a>

          {/* Search Bar - Hidden on mobile */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8 relative">
            <input 
              type="text" 
              placeholder="What are you looking for?" 
              className="w-full pl-4 pr-10 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:border-[var(--primary-color)] bg-gray-50 focus:bg-white transition-colors"
            />
            <div className="absolute right-3 top-2.5 text-gray-400">
              <div className="icon-search text-xl"></div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-6">
            <a href="products.html" className="hidden md:flex flex-col items-center cursor-pointer hover:text-[var(--primary-color)] transition-colors group">
              <div className="icon-store text-xl text-gray-600 group-hover:text-[var(--primary-color)]"></div>
              <span className="text-xs text-gray-500 mt-1">Shop</span>
            </a>
            <div className="flex flex-col items-center cursor-pointer hover:text-[var(--primary-color)] transition-colors group">
              <div className="icon-phone text-xl text-gray-600 group-hover:text-[var(--primary-color)]"></div>
              <span className="text-xs text-gray-500 mt-1">Support</span>
            </div>
            <a href="login.html" className="flex flex-col items-center cursor-pointer hover:text-[var(--primary-color)] transition-colors group">
               <div className="icon-user text-xl text-gray-600 group-hover:text-[var(--primary-color)]"></div>
               <span className="text-xs text-gray-500 mt-1">Sign In</span>
            </a>
            <div className="flex flex-col items-center cursor-pointer hover:text-[var(--primary-color)] transition-colors group relative">
               <div className="icon-shopping-bag text-xl text-gray-600 group-hover:text-[var(--primary-color)]"></div>
               <span className="absolute -top-1 -right-1 w-4 h-4 bg-[var(--primary-color)] text-white text-[10px] rounded-full flex items-center justify-center">0</span>
               <span className="text-xs text-gray-500 mt-1">Cart</span>
            </div>
          </div>
        </div>
        
        {/* Mobile Search Bar - Visible only on mobile */}
        <div className="md:hidden px-4 pb-4 space-y-3">
             <div className="relative">
                <input 
                  type="text" 
                  placeholder="Search for eyewear..." 
                  className="w-full pl-4 pr-10 py-2 rounded-lg border border-gray-200 bg-gray-50"
                />
                <div className="absolute right-3 top-2 text-gray-400">
                  <div className="icon-search text-xl"></div>
                </div>
            </div>
            <div className="flex justify-center gap-4 text-sm font-medium text-gray-600">
                <a href="products.html" className="hover:text-[var(--primary-color)]">Eyeglasses</a>
                <a href="products.html" className="hover:text-[var(--primary-color)]">Sunglasses</a>
                <a href="products.html" className="hover:text-[var(--primary-color)]">Computer Glasses</a>
            </div>
        </div>
      </nav>
    );
  } catch (error) {
    console.error('Navbar component error:', error);
    return null;
  }
}