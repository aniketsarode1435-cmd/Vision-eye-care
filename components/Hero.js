function Hero() {
  try {
    return (
      <section className="relative bg-gray-100 overflow-hidden" data-name="hero" data-file="components/Hero.js">
        <div className="container-custom py-12 md:py-24 flex flex-col-reverse md:flex-row items-center gap-12">
          
          {/* Text Content */}
          <div className="flex-1 space-y-6 z-10 text-center md:text-left">
            <div className="inline-block px-4 py-1 bg-orange-100 text-orange-600 rounded-full text-sm font-semibold mb-2">
              Limited Time Offer
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight text-gray-900">
              Your Vision, <br/>
              <span className="text-[var(--primary-color)]">Perfected.</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-lg mx-auto md:mx-0">
              Get the clearest view with our premium lenses. Buy one get one free on all gold membership purchases.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
              <button className="btn btn-primary shadow-lg shadow-teal-200">
                Shop Men
              </button>
              <button className="btn btn-outline bg-white">
                Shop Women
              </button>
            </div>
            
            <div className="flex items-center justify-center md:justify-start gap-8 pt-8 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                    <div className="icon-truck text-[var(--primary-color)]"></div>
                    <span>Free delivery across India</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="icon-shield-check text-[var(--primary-color)]"></div>
                    <span>1 Year Warranty</span>
                </div>
            </div>
          </div>

          {/* Image Content */}
          <div className="flex-1 relative">
            <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl transform md:rotate-2 hover:rotate-0 transition-transform duration-500">
               <img 
                 src="https://images.unsplash.com/photo-1577803645773-f96470509666?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                 alt="Stylish glasses model" 
                 className="w-full h-full object-cover"
               />
            </div>
            {/* Decorative blobs */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-teal-100 rounded-full filter blur-3xl opacity-50 z-0"></div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-orange-100 rounded-full filter blur-3xl opacity-50 z-0"></div>
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Hero component error:', error);
    return null;
  }
}