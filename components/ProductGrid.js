function ProductGrid() {
  try {
    const products = [
        {
            id: 1,
            name: "Vincent Chase - Black",
            price: "₹1,499",
            originalPrice: "₹2,999",
            rating: 4.8,
            image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            tag: "Bestseller"
        },
        {
            id: 2,
            name: "John Jacobs - Gold Rim",
            price: "₹3,499",
            originalPrice: "₹5,000",
            rating: 4.5,
            image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            tag: "New"
        },
        {
            id: 3,
            name: "Lenskart Air - Blue",
            price: "₹1,999",
            originalPrice: "₹3,500",
            rating: 4.2,
            image: "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        },
        {
            id: 4,
            name: "Ray-Ban Aviator",
            price: "₹8,990",
            originalPrice: "₹10,490",
            rating: 4.9,
            image: "https://images.unsplash.com/photo-1577803645773-f96470509666?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
            tag: "Premium"
        }
    ];

    return (
      <section className="py-16 bg-[var(--bg-light)]" data-name="product-grid" data-file="components/ProductGrid.js">
        <div className="container-custom">
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Trending Now</h2>
                <p className="text-gray-600">Our most loved frames this season</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map(product => (
                    <div key={product.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow duration-300 overflow-hidden group border border-gray-100">
                        {/* Image Area */}
                        <div className="relative aspect-square bg-gray-50 overflow-hidden">
                            {product.tag && (
                                <span className="absolute top-3 left-3 bg-[var(--accent-color)] text-white text-xs font-bold px-2 py-1 rounded">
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
                            <button className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[90%] bg-[var(--secondary-color)] text-white py-2 rounded-lg opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 text-sm font-semibold flex items-center justify-center gap-2">
                                <div className="icon-shopping-bag text-sm"></div>
                                Add to Cart
                            </button>
                        </div>

                        {/* Details */}
                        <div className="p-4">
                            <div className="flex items-center justify-between mb-1">
                                <div className="flex items-center gap-1">
                                    <span className="text-yellow-400 icon-star fill-yellow-400 text-xs"></span>
                                    <span className="text-xs font-medium text-gray-500">{product.rating}</span>
                                </div>
                                <span className="text-xs text-gray-400">Model: #{product.id}024</span>
                            </div>
                            <h3 className="font-semibold text-gray-800 mb-1 truncate">{product.name}</h3>
                            <div className="flex items-center gap-2">
                                <span className="font-bold text-[var(--primary-dark)]">{product.price}</span>
                                <span className="text-xs text-gray-400 line-through">{product.originalPrice}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            
            <div className="mt-12 text-center">
                <button className="btn btn-outline px-8" onClick={() => window.location.href='products.html'}>
                    View All Products
                </button>
            </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('ProductGrid component error:', error);
    return null;
  }
}