function ProductList() {
  try {
    // Mock Data
    const allProducts = [
      {
        id: 1,
        name: "Vincent Chase - Black",
        category: "Eyeglasses",
        price: 1499,
        originalPrice: 2999,
        rating: 4.8,
        reviews: 124,
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        tag: "Bestseller"
      },
      {
        id: 2,
        name: "John Jacobs - Gold Rim",
        category: "Eyeglasses",
        price: 3499,
        originalPrice: 5000,
        rating: 4.5,
        reviews: 89,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        tag: "New"
      },
      {
        id: 3,
        name: "Lenskart Air - Blue",
        category: "Eyeglasses",
        price: 1999,
        originalPrice: 3500,
        rating: 4.2,
        reviews: 45,
        image: "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      },
      {
        id: 4,
        name: "Ray-Ban Aviator",
        category: "Sunglasses",
        price: 8990,
        originalPrice: 10490,
        rating: 4.9,
        reviews: 210,
        image: "https://images.unsplash.com/photo-1577803645773-f96470509666?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        tag: "Premium"
      },
      {
        id: 5,
        name: "Oakley Holbrook",
        category: "Sunglasses",
        price: 9990,
        originalPrice: 12990,
        rating: 4.7,
        reviews: 156,
        image: "https://images.unsplash.com/photo-1625591348626-27c9e0d15e21?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      },
      {
        id: 6,
        name: "BluZero Computer Glasses",
        category: "Computer Glasses",
        price: 1299,
        originalPrice: 2500,
        rating: 4.6,
        reviews: 320,
        image: "https://images.unsplash.com/photo-1563907741635-432d0f36894c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        tag: "Blu-Cut"
      },
      {
        id: 7,
        name: "Zero Power Blue Block",
        category: "Computer Glasses",
        price: 999,
        originalPrice: 1999,
        rating: 4.8,
        reviews: 180,
        image: "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      },
       {
        id: 8,
        name: "Titan Eye+ Rimless",
        category: "Eyeglasses",
        price: 4999,
        originalPrice: 6500,
        rating: 4.4,
        reviews: 67,
        image: "https://images.unsplash.com/photo-1563907741635-432d0f36894c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      }
    ];

    const [selectedCategory, setSelectedCategory] = React.useState("All");
    const [priceRange, setPriceRange] = React.useState(10000);
    const [isMobileFilterOpen, setIsMobileFilterOpen] = React.useState(false);

    // Filtering Logic
    const filteredProducts = allProducts.filter(product => {
      const categoryMatch = selectedCategory === "All" || product.category === selectedCategory;
      const priceMatch = product.price <= priceRange;
      return categoryMatch && priceMatch;
    });

    const categories = ["All", "Eyeglasses", "Sunglasses", "Computer Glasses"];

    return (
      <div className="container-custom py-8" data-name="product-list" data-file="components/ProductList.js">
        
        {/* Page Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
            <div>
                <h1 className="text-3xl font-bold text-gray-900">All Products</h1>
                <p className="text-gray-500 mt-1">Found {filteredProducts.length} items</p>
            </div>
            
            {/* Mobile Filter Toggle */}
            <button 
                className="md:hidden btn btn-outline w-full flex items-center justify-between"
                onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
            >
                <span className="flex items-center gap-2"><div className="icon-list-filter text-lg"></div> Filters</span>
                <div className={`icon-chevron-down text-lg transition-transform ${isMobileFilterOpen ? 'rotate-180' : ''}`}></div>
            </button>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
            
            {/* Sidebar Filters */}
            <aside className={`md:w-64 space-y-8 ${isMobileFilterOpen ? 'block' : 'hidden md:block'}`}>
                
                {/* Categories */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <div className="icon-layers text-[var(--primary-color)]"></div> Categories
                    </h3>
                    <div className="space-y-2">
                        {categories.map(cat => (
                            <label key={cat} className="flex items-center gap-3 cursor-pointer group">
                                <input 
                                    type="radio" 
                                    name="category" 
                                    className="w-4 h-4 text-[var(--primary-color)] focus:ring-[var(--primary-color)] border-gray-300"
                                    checked={selectedCategory === cat}
                                    onChange={() => setSelectedCategory(cat)}
                                />
                                <span className={`text-sm ${selectedCategory === cat ? 'text-[var(--primary-color)] font-medium' : 'text-gray-600 group-hover:text-gray-900'}`}>
                                    {cat}
                                </span>
                            </label>
                        ))}
                    </div>
                </div>

                {/* Price Range */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                        <div className="icon-indian-rupee text-[var(--primary-color)]"></div> Max Price
                    </h3>
                    <input 
                        type="range" 
                        min="0" 
                        max="10000" 
                        step="100"
                        value={priceRange} 
                        onChange={(e) => setPriceRange(Number(e.target.value))}
                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[var(--primary-color)]"
                    />
                    <div className="flex justify-between mt-2 text-sm text-gray-600 font-medium">
                        <span>₹0</span>
                        <span className="text-[var(--primary-color)]">₹{priceRange.toLocaleString('en-IN')}</span>
                    </div>
                </div>

                {/* Banner */}
                 <div className="bg-gradient-to-br from-teal-500 to-teal-700 rounded-xl p-6 text-white text-center">
                    <h4 className="font-bold text-xl mb-2">Gold Member?</h4>
                    <p className="text-sm opacity-90 mb-4">Get Buy 1 Get 1 Free on all products.</p>
                    <button className="bg-white text-teal-700 text-xs font-bold py-2 px-4 rounded-full w-full hover:bg-teal-50 transition-colors">
                        Join Now
                    </button>
                 </div>

            </aside>

            {/* Product Grid */}
            <div className="flex-1">
                {filteredProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredProducts.map(product => (
                            <div key={product.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden group border border-gray-100 flex flex-col h-full">
                                {/* Image Area */}
                                <div className="relative aspect-[5/4] bg-gray-50 overflow-hidden">
                                    {product.tag && (
                                        <span className="absolute top-3 left-3 bg-[var(--accent-color)] text-white text-[10px] font-bold px-2 py-1 rounded tracking-wide uppercase">
                                            {product.tag}
                                        </span>
                                    )}
                                    <button className="absolute top-3 right-3 p-2 bg-white rounded-full shadow-sm text-gray-400 hover:text-red-500 transition-colors z-10">
                                        <div className="icon-heart text-lg"></div>
                                    </button>
                                    <img 
                                        src={product.image} 
                                        alt={product.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    {/* Quick Add Button */}
                                    <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/50 to-transparent">
                                        <button className="w-full bg-white text-[var(--secondary-color)] py-2.5 rounded-lg shadow-lg font-semibold text-sm hover:bg-[var(--primary-color)] hover:text-white transition-colors flex items-center justify-center gap-2">
                                            <div className="icon-shopping-bag text-sm"></div>
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>

                                {/* Details */}
                                <div className="p-4 flex flex-col flex-grow">
                                    <div className="mb-1">
                                         <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{product.category}</span>
                                    </div>
                                    <h3 className="font-semibold text-gray-800 mb-1 text-lg leading-tight">{product.name}</h3>
                                    
                                    <div className="flex items-center gap-1 mb-3">
                                        <div className="flex text-yellow-400 text-xs">
                                            {[...Array(5)].map((_, i) => (
                                                <div key={i} className={`icon-star ${i < Math.floor(product.rating) ? 'fill-current' : 'text-gray-200'}`}></div>
                                            ))}
                                        </div>
                                        <span className="text-xs text-gray-400">({product.reviews})</span>
                                    </div>
                                    
                                    <div className="mt-auto pt-3 border-t border-gray-50 flex items-center justify-between">
                                        <div className="flex flex-col">
                                            <span className="text-xs text-gray-400 line-through">₹{product.originalPrice.toLocaleString('en-IN')}</span>
                                            <span className="font-bold text-xl text-[var(--primary-dark)]">₹{product.price.toLocaleString('en-IN')}</span>
                                        </div>
                                        <button className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-[var(--secondary-color)] hover:bg-[var(--primary-color)] hover:text-white transition-colors">
                                            <div className="icon-arrow-right text-lg"></div>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="flex flex-col items-center justify-center py-16 bg-white rounded-xl border border-gray-100 shadow-sm">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                            <div className="icon-search text-2xl text-gray-400"></div>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">No products found</h3>
                        <p className="text-gray-500">Try adjusting your filters or price range.</p>
                        <button 
                            onClick={() => {setSelectedCategory('All'); setPriceRange(10000);}}
                            className="mt-6 text-[var(--primary-color)] font-semibold hover:underline"
                        >
                            Clear all filters
                        </button>
                    </div>
                )}
            </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('ProductList component error:', error);
    return null;
  }
}