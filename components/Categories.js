function Categories() {
  try {
    const categories = [
      {
        id: 1,
        title: "Eyeglasses",
        image: "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        desc: "Frames starting at ₹999"
      },
      {
        id: 2,
        title: "Sunglasses",
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        desc: "Up to 50% off brands"
      },
      {
        id: 3,
        title: "Computer Glasses",
        image: "https://images.unsplash.com/photo-1563907741635-432d0f36894c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        desc: "Protect your eyes from blue light"
      }
    ];

    return (
      <section className="py-16 bg-white" data-name="categories" data-file="components/Categories.js">
        <div className="container-custom">
          <div className="flex items-center justify-between mb-8">
             <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Shop by Category</h2>
             <a href="products.html" className="text-[var(--primary-color)] font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                View All <span className="icon-arrow-right text-lg"></span>
             </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.map((cat) => (
              <div key={cat.id} className="group relative overflow-hidden rounded-2xl cursor-pointer shadow-md hover:shadow-xl transition-all duration-300">
                <div className="aspect-[4/3] overflow-hidden">
                    <img 
                      src={cat.image} 
                      alt={cat.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex flex-col justify-end p-6">
                   <h3 className="text-white text-2xl font-bold">{cat.title}</h3>
                   <p className="text-gray-200 mt-1">{cat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Categories component error:', error);
    return null;
  }
}