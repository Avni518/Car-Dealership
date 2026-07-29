import React, { useEffect, useState } from 'react';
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

  const fetchVehicles = async () => {
    try {
      const res = await API.get(`/vehicles/search?make=${search}&category=${category}`);
      setVehicles(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, [search, category]);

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

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Top Navbar */}
      <header className="flex justify-between items-center bg-white p-4 rounded shadow mb-6">
        <h1 className="text-2xl font-bold text-gray-800">🚗 Car Dealership Inventory</h1>
        <div className="flex items-center gap-4">
          <span className="text-gray-600">Welcome, <b>{user.name}</b> ({user.role})</span>
          <button onClick={logout} className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600">
            Logout
          </button>
        </div>
      </header>

      {/* Filter Controls */}
      <div className="flex gap-4 mb-6">
        <input
          type="text"
          placeholder="Search by Make..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="p-3 border rounded w-1/2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <input
          type="text"
          placeholder="Filter by Category..."
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="p-3 border rounded w-1/2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Admin Add Vehicle Form */}
      {user.role === 'admin' && (
        <form onSubmit={handleAddVehicle} className="bg-white p-4 rounded shadow mb-6 grid grid-cols-6 gap-2">
          <input placeholder="Make" value={newVehicle.make} onChange={(e) => setNewVehicle({...newVehicle, make: e.target.value})} className="p-2 border rounded" required />
          <input placeholder="Model" value={newVehicle.model} onChange={(e) => setNewVehicle({...newVehicle, model: e.target.value})} className="p-2 border rounded" required />
          <input placeholder="Category" value={newVehicle.category} onChange={(e) => setNewVehicle({...newVehicle, category: e.target.value})} className="p-2 border rounded" required />
          <input type="number" placeholder="Price" value={newVehicle.price} onChange={(e) => setNewVehicle({...newVehicle, price: e.target.value})} className="p-2 border rounded" required />
          <input type="number" placeholder="Quantity" value={newVehicle.quantity} onChange={(e) => setNewVehicle({...newVehicle, quantity: e.target.value})} className="p-2 border rounded" required />
          <button type="submit" className="bg-green-600 text-white rounded font-bold hover:bg-green-700">Add Vehicle</button>
        </form>
      )}

      {/* Vehicle Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {vehicles.map((v) => (
          <div key={v._id} className="bg-white p-6 rounded-lg shadow border flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-xl font-bold">{v.make} {v.model}</h3>
                <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded">{v.category}</span>
              </div>
              <p className="text-gray-600 mb-1">Price: <span className="font-semibold text-green-600">${v.price}</span></p>
              <p className="text-gray-600 mb-4">Stock: <span className={`font-bold ${v.quantity === 0 ? 'text-red-500' : 'text-gray-800'}`}>{v.quantity}</span></p>
            </div>

            <div className="space-y-2">
              <button
                onClick={() => handlePurchase(v._id)}
                disabled={v.quantity === 0}
                className={`w-full py-2 text-white font-semibold rounded transition ${
                  v.quantity === 0 ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
                }`}
              >
                {v.quantity === 0 ? 'Out of Stock' : 'Purchase'}
              </button>

              {user.role === 'admin' && (
                <div className="flex gap-2 pt-2 border-t">
                  <input
                    type="number"
                    placeholder="Qty"
                    className="w-16 p-1 border rounded text-center text-sm"
                    onChange={(e) => setRestockAmount({ ...restockAmount, [v._id]: e.target.value })}
                  />
                  <button onClick={() => handleRestock(v._id)} className="px-3 py-1 bg-yellow-500 text-white rounded text-sm hover:bg-yellow-600">Restock</button>
                  <button onClick={() => handleDelete(v._id)} className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600 ml-auto">Delete</button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}