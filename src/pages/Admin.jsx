import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Trash2, Save, ArrowLeft, Image as ImageIcon, Video } from 'lucide-react';

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [newProduct, setNewProduct] = useState({
    name: '',
    description: '',
    price: '',
    category: 'Apparel',
    images: ['', '', ''],
    video: '',
    deliveryTime: '10-15 days'
  });

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('beryl_products') || '[]');
    setProducts(saved);
  }, []);

  const handleAddProduct = (e) => {
    e.preventDefault();
    const productToAdd = {
      ...newProduct,
      id: Date.now(),
      // Use placeholders if no images provided
      images: newProduct.images.map(img => img || 'https://via.placeholder.com/600x800?text=Crochet+Product')
    };
    const updated = [...products, productToAdd];
    setProducts(updated);
    localStorage.setItem('beryl_products', JSON.stringify(updated));
    setNewProduct({
      name: '',
      description: '',
      price: '',
      category: 'Apparel',
      images: ['', '', ''],
      video: '',
      deliveryTime: '10-15 days'
    });
    alert('Product added successfully!');
  };

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this product?')) {
      const updated = products.filter(p => p.id !== id);
      setProducts(updated);
      localStorage.setItem('beryl_products', JSON.stringify(updated));
    }
  };

  return (
    <div className="min-h-screen bg-beryl-cream p-6 md:p-12 font-sans">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <a href="/" className="flex items-center gap-2 text-beryl-text font-bold hover:text-beryl-accent transition-colors">
            <ArrowLeft size={20} /> Back to Store
          </a>
          <h1 className="text-3xl font-bold text-beryl-text">Admin Panel</h1>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Add Form */}
          <div className="bg-white p-8 rounded-[2rem] shadow-sm">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Plus size={20} className="text-beryl-accent" /> Add New Product
            </h2>
            <form onSubmit={handleAddProduct} className="space-y-4">
              <div>
                <label className="text-xs font-bold uppercase text-beryl-text/40 block mb-1">Product Name</label>
                <input 
                  required
                  type="text" 
                  value={newProduct.name}
                  onChange={e => setNewProduct({...newProduct, name: e.target.value})}
                  className="w-full p-3 rounded-xl border border-beryl-pink bg-beryl-cream/30 focus:outline-none focus:border-beryl-accent"
                  placeholder="e.g. Lavender Cardigan"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold uppercase text-beryl-text/40 block mb-1">Price</label>
                  <input 
                    required
                    type="text" 
                    value={newProduct.price}
                    onChange={e => setNewProduct({...newProduct, price: e.target.value})}
                    className="w-full p-3 rounded-xl border border-beryl-pink bg-beryl-cream/30 focus:outline-none focus:border-beryl-accent"
                    placeholder="₹1,299"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold uppercase text-beryl-text/40 block mb-1">Category</label>
                  <select 
                    value={newProduct.category}
                    onChange={e => setNewProduct({...newProduct, category: e.target.value})}
                    className="w-full p-3 rounded-xl border border-beryl-pink bg-beryl-cream/30 focus:outline-none focus:border-beryl-accent"
                  >
                    <option>Apparel</option>
                    <option>Accessories</option>
                    <option>Plushies</option>
                    <option>Home Decor</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs font-bold uppercase text-beryl-text/40 block mb-1">Description</label>
                <textarea 
                  required
                  rows="3"
                  value={newProduct.description}
                  onChange={e => setNewProduct({...newProduct, description: e.target.value})}
                  className="w-full p-3 rounded-xl border border-beryl-pink bg-beryl-cream/30 focus:outline-none focus:border-beryl-accent"
                  placeholder="Tell us about this creation..."
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase text-beryl-text/40 block mb-1">Image URLs (up to 3)</label>
                {newProduct.images.map((url, i) => (
                  <input 
                    key={i}
                    type="text" 
                    value={url}
                    onChange={e => {
                      const imgs = [...newProduct.images];
                      imgs[i] = e.target.value;
                      setNewProduct({...newProduct, images: imgs});
                    }}
                    className="w-full p-3 rounded-xl border border-beryl-pink bg-beryl-cream/30 focus:outline-none focus:border-beryl-accent"
                    placeholder={`Image URL ${i+1}`}
                  />
                ))}
              </div>
              <button 
                type="submit"
                className="w-full py-4 bg-beryl-text text-white rounded-xl font-bold hover:bg-beryl-accent transition-all flex items-center justify-center gap-2"
              >
                <Save size={20} /> Save Product
              </button>
            </form>
          </div>

          {/* List */}
          <div>
            <h2 className="text-xl font-bold mb-6">Manage Custom Products</h2>
            <div className="space-y-4">
              {products.length === 0 ? (
                <div className="text-center py-12 border-2 border-dashed border-beryl-pink rounded-[2rem]">
                  <p className="text-beryl-text/40">No custom products added yet.</p>
                </div>
              ) : (
                products.map(product => (
                  <div key={product.id} className="bg-white p-4 rounded-2xl flex justify-between items-center shadow-sm">
                    <div className="flex items-center gap-4">
                      <img src={product.images[0]} className="w-12 h-12 rounded-lg object-cover" alt="" />
                      <div>
                        <h4 className="font-bold text-beryl-text">{product.name}</h4>
                        <p className="text-xs text-beryl-text/40">{product.price} • {product.category}</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => handleDelete(product.id)}
                      className="p-2 text-red-400 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))
              )}
            </div>
            <p className="mt-8 text-xs text-beryl-text/30 italic">Note: These products are saved in your browser's local storage for this demo.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
