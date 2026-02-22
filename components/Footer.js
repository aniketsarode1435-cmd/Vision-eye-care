function Footer() {
  try {
    return (
      <footer className="bg-[#1a1a1a] text-gray-300 py-16" data-name="footer" data-file="components/Footer.js">
        <div className="container-custom grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            
            {/* Brand Column */}
            <div className="space-y-4">
                <div className="flex items-center gap-2 text-white">
                    <div className="w-8 h-8 bg-[var(--primary-color)] rounded-lg flex items-center justify-center text-white">
                        <div className="icon-glasses text-xl"></div>
                    </div>
                    <span className="text-2xl font-bold tracking-tight">
                        Vision<span className="text-[var(--primary-color)]">Plus</span>
                    </span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">
                    Providing high-quality eye care and premium eyewear since 2010. We believe in vision for everyone.
                </p>
                <div className="flex gap-4 pt-2">
                    <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[var(--primary-color)] transition-colors text-white">
                        <div className="icon-facebook text-lg"></div>
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[var(--primary-color)] transition-colors text-white">
                        <div className="icon-twitter text-lg"></div>
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center hover:bg-[var(--primary-color)] transition-colors text-white">
                        <div className="icon-instagram text-lg"></div>
                    </a>
                </div>
            </div>

            {/* Quick Links */}
            <div>
                <h3 className="text-white font-semibold text-lg mb-6">Quick Links</h3>
                <ul className="space-y-3 text-sm">
                    <li><a href="#" className="hover:text-[var(--primary-color)] transition-colors">About Us</a></li>
                    <li><a href="#" className="hover:text-[var(--primary-color)] transition-colors">Contact Us</a></li>
                    <li><a href="#" className="hover:text-[var(--primary-color)] transition-colors">Store Locator</a></li>
                    <li><a href="#" className="hover:text-[var(--primary-color)] transition-colors">Book Eye Test</a></li>
                    <li><a href="#" className="hover:text-[var(--primary-color)] transition-colors">Blog</a></li>
                </ul>
            </div>

            {/* Categories */}
            <div>
                <h3 className="text-white font-semibold text-lg mb-6">Categories</h3>
                <ul className="space-y-3 text-sm">
                    <li><a href="#" className="hover:text-[var(--primary-color)] transition-colors">Men's Eyeglasses</a></li>
                    <li><a href="#" className="hover:text-[var(--primary-color)] transition-colors">Women's Eyeglasses</a></li>
                    <li><a href="#" className="hover:text-[var(--primary-color)] transition-colors">Kids' Eyeglasses</a></li>
                    <li><a href="#" className="hover:text-[var(--primary-color)] transition-colors">Sunglasses</a></li>
                    <li><a href="#" className="hover:text-[var(--primary-color)] transition-colors">Contact Lenses</a></li>
                </ul>
            </div>

            {/* Contact Info */}
            <div>
                <h3 className="text-white font-semibold text-lg mb-6">Care & Support</h3>
                <ul className="space-y-4 text-sm">
                    <li className="flex items-start gap-3">
                        <div className="icon-phone text-[var(--primary-color)] mt-1"></div>
                        <div>
                            <span className="block text-gray-400 text-xs">Call Us</span>
                            <span className="text-white">+91 98765 43210</span>
                        </div>
                    </li>
                    <li className="flex items-start gap-3">
                        <div className="icon-mail text-[var(--primary-color)] mt-1"></div>
                        <div>
                            <span className="block text-gray-400 text-xs">Email Us</span>
                            <span className="text-white">support@visionplus.in</span>
                        </div>
                    </li>
                    <li className="flex items-start gap-3">
                        <div className="icon-map-pin text-[var(--primary-color)] mt-1"></div>
                        <div>
                            <span className="block text-gray-400 text-xs">Visit Us</span>
                            <span className="text-white">123, MG Road, Indiranagar, Bangalore - 560038</span>
                        </div>
                    </li>
                </ul>
            </div>
        </div>
        
        <div className="container-custom mt-16 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-gray-500">
                &copy; 2026 VisionPlus. All rights reserved.
            </p>
            <div className="flex gap-6 text-xs text-gray-500">
                <a href="#" className="hover:text-white">Privacy Policy</a>
                <a href="#" className="hover:text-white">Terms of Service</a>
            </div>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}