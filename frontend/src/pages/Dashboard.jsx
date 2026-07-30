import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

export default function Dashboard() {
  const [vehicles, setVehicles] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [newVehicle, setNewVehicle] = useState({ make: '', model: '', category: '', price: '', quantity: 1 });
  const [restockAmount, setRestockAmount] = useState({});
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  const navigate = useNavigate();

  const fetchVehicles = useCallback(async () => {
    try {
      const res = await API.get(`/vehicles/search?make=${search}&category=${category}`);
      setVehicles(res.data);
    } catch (err) {
      console.error(err);
    }
  }, [search, category]);

  useEffect(() => {
    fetchVehicles();
  }, [fetchVehicles]);

  const handlePurchase = async (id) => {
    try {
      await API.post(`/vehicles/${id}/purchase`);
      fetchVehicles();
    } catch (err) {
      alert(err.response?.data?.message || 'Purchase failed');
    }
  };

  const handleAddVehicle = async (e) => {
    e.preventDefault();
    try {
      await API.post('/vehicles', newVehicle);
      setNewVehicle({ make: '', model: '', category: '', price: '', quantity: 1 });
      fetchVehicles();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add vehicle');
    }
  };

  const handleDelete = async (id) => {
    try {
      await API.delete(`/vehicles/${id}`);
      fetchVehicles();
    } catch (err) {
      alert(err.response?.data?.message || 'Delete failed');
    }
  };

  const handleRestock = async (id) => {
    try {
      await API.post(`/vehicles/${id}/restock`, { amount: Number(restockAmount[id] || 1) });
      fetchVehicles();
    } catch (err) {
      alert(err.response?.data?.message || 'Restock failed');
    }
  };

  const logout = () => {
    localStorage.clear();
    navigate('/');
  };

  const categories = ['All', 'SUV', 'Sedan', 'Truck', 'Coupe', 'Hatchback'];
  const totalStock = vehicles.reduce((acc, curr) => acc + (curr.quantity || 0), 0);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
      {/* 1. Top Navbar */}
      <header className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <span className="text-3xl">🚗</span>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white leading-none">
                Car Dealership <span className="text-indigo-400 font-normal">Inventory</span>
              </h1>
              <span className="text-xs text-slate-400">Management & Direct Ordering</span>
            </div>
          </div>

          <div className="flex items-center space-x-5">
            <div className="text-right">
              <p className="text-sm font-medium text-slate-200">{user.name || 'User'}</p>
              <span className="text-xs px-2 py-0.5 rounded-full bg-indigo-900 text-indigo-300 font-semibold uppercase tracking-wider">
                {user.role || 'user'}
              </span>
            </div>
            <button
              onClick={logout}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition shadow"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* 2. Overview Stats & Search Bar Header */}
      <section className="bg-slate-900 border-t border-slate-800 text-white py-10 px-6">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-800/80 border border-slate-700 p-4 rounded-xl flex items-center space-x-4">
              <span className="p-3 bg-indigo-600/20 text-indigo-400 rounded-lg text-2xl">🚘</span>
              <div>
                <p className="text-xs text-slate-400 uppercase font-semibold">Total Models</p>
                <p className="text-2xl font-bold text-white">{vehicles.length}</p>
              </div>
            </div>
            <div className="bg-slate-800/80 border border-slate-700 p-4 rounded-xl flex items-center space-x-4">
              <span className="p-3 bg-emerald-600/20 text-emerald-400 rounded-lg text-2xl">📦</span>
              <div>
                <p className="text-xs text-slate-400 uppercase font-semibold">Total Stock Units</p>
                <p className="text-2xl font-bold text-white">{totalStock}</p>
              </div>
            </div>
            <div className="bg-slate-800/80 border border-slate-700 p-4 rounded-xl flex items-center space-x-4">
              <span className="p-3 bg-amber-600/20 text-amber-400 rounded-lg text-2xl">👤</span>
              <div>
                <p className="text-xs text-slate-400 uppercase font-semibold">Access Level</p>
                <p className="text-2xl font-bold text-white capitalize">{user.role || 'Guest'}</p>
              </div>
            </div>
          </div>

          {/* Search Input Bar */}
          <div className="bg-slate-800 p-3 rounded-xl border border-slate-700 flex gap-3 shadow-xl">
            <input
              type="text"
              placeholder="Search inventory by make (e.g. Toyota, Honda, Ford)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 bg-slate-900 border border-slate-700 text-white px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium placeholder-slate-500"
            />
            <button
              onClick={fetchVehicles}
              className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-8 py-3 rounded-lg transition shadow-md"
            >
              Filter Search
            </button>
          </div>
        </div>
      </section>

      {/* 3. Category Quick Filters */}
      <section className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex items-center space-x-3 overflow-x-auto pb-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-2">Category:</span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat === 'All' ? '' : cat)}
              className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all shadow-sm ${
                (category === cat || (cat === 'All' && category === ''))
                  ? 'bg-slate-900 text-white ring-2 ring-indigo-500'
                  : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* 4. Admin Vehicle Form (Only visible to Admin) */}
      {user.role === 'admin' && (
        <section className="max-w-7xl mx-auto px-6 mb-8">
          <div className="bg-indigo-50/60 border border-indigo-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-xl">⚙️</span>
              <h2 className="text-lg font-bold text-slate-900">Admin Panel: Register New Vehicle</h2>
            </div>
            <form onSubmit={handleAddVehicle} className="grid grid-cols-1 md:grid-cols-6 gap-3">
              <input placeholder="Make (e.g. Toyota)" value={newVehicle.make} onChange={(e) => setNewVehicle({...newVehicle, make: e.target.value})} className="p-3 border border-slate-300 rounded-xl bg-white text-slate-900 text-sm focus:ring-2 focus:ring-indigo-500" required />
              <input placeholder="Model (e.g. Camry)" value={newVehicle.model} onChange={(e) => setNewVehicle({...newVehicle, model: e.target.value})} className="p-3 border border-slate-300 rounded-xl bg-white text-slate-900 text-sm focus:ring-2 focus:ring-indigo-500" required />
              <input placeholder="Category (e.g. Sedan)" value={newVehicle.category} onChange={(e) => setNewVehicle({...newVehicle, category: e.target.value})} className="p-3 border border-slate-300 rounded-xl bg-white text-slate-900 text-sm focus:ring-2 focus:ring-indigo-500" required />
              <input type="number" placeholder="Price ($)" value={newVehicle.price} onChange={(e) => setNewVehicle({...newVehicle, price: e.target.value})} className="p-3 border border-slate-300 rounded-xl bg-white text-slate-900 text-sm focus:ring-2 focus:ring-indigo-500" required />
              <input type="number" placeholder="Stock Qty" value={newVehicle.quantity} onChange={(e) => setNewVehicle({...newVehicle, quantity: e.target.value})} className="p-3 border border-slate-300 rounded-xl bg-white text-slate-900 text-sm focus:ring-2 focus:ring-indigo-500" required />
              <button type="submit" className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition shadow text-sm">
                + Add Vehicle
              </button>
            </form>
          </div>
        </section>
      )}

      {/* 5. Inventory Display Grid */}
      <main className="max-w-7xl mx-auto px-6 pb-16">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-slate-900">Vehicle Inventory List</h2>
          <span className="text-sm font-semibold text-slate-500">{vehicles.length} listings found</span>
        </div>

        {vehicles.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-slate-200">
            <span className="text-4xl">🚘</span>
            <p className="mt-3 text-slate-600 font-medium">No vehicles found in the inventory system.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {vehicles.map((v) => (
              <div key={v._id} className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col justify-between hover:shadow-md transition">
                <div>
                  {/* Card Banner Header */}
                  <div className="bg-slate-900 h-36 flex items-center justify-center relative">
                    <span className="text-5xl">🚘</span>
                    <span className="absolute top-3 right-3 bg-slate-800 text-indigo-300 border border-slate-700 text-xs font-semibold px-2.5 py-1 rounded-md">
                      {v.category}
                    </span>
                  </div>

                  {/* Vehicle Specs Details */}
                  <div className="p-5">
                    <h3 className="text-xl font-bold text-slate-900">{v.make} {v.model}</h3>
                    
                    <div className="mt-3 flex items-baseline justify-between">
                      <span className="text-2xl font-extrabold text-indigo-600">${Number(v.price).toLocaleString()}</span>
                      <span className={`text-xs px-2.5 py-1 rounded-full font-bold ${
                        v.quantity > 0 ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {v.quantity > 0 ? `${v.quantity} in stock` : 'Out of stock'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="p-5 pt-0 space-y-3">
                  <button
                    onClick={() => handlePurchase(v._id)}
                    disabled={v.quantity === 0}
                    className={`w-full py-2.5 rounded-xl font-bold text-white transition shadow-sm ${
                      v.quantity === 0
                        ? 'bg-slate-300 cursor-not-allowed text-slate-500'
                        : 'bg-slate-900 hover:bg-slate-800'
                    }`}
                  >
                    {v.quantity === 0 ? 'Unavailable' : 'Purchase Vehicle'}
                  </button>

                  {/* Admin Specific Action Tools */}
                  {user.role === 'admin' && (
                    <div className="pt-3 border-t border-slate-100 flex items-center gap-2">
                      <input
                        type="number"
                        placeholder="Qty"
                        className="w-16 p-1.5 border border-slate-300 rounded-lg text-center text-sm"
                        onChange={(e) => setRestockAmount({ ...restockAmount, [v._id]: e.target.value })}
                      />
                      <button
                        onClick={() => handleRestock(v._id)}
                        className="px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-white rounded-lg text-xs font-bold transition"
                      >
                        Restock
                      </button>
                      <button
                        onClick={() => handleDelete(v._id)}
                        className="px-3 py-1.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold ml-auto transition"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}