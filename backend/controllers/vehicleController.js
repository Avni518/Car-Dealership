const Vehicle = require("../models/Vehicle");

// Get all vehicles
exports.getVehicles = async (req, res) => {
  try {
    const vehicles = await Vehicle.find();
    res.status(200).json(vehicles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Search vehicles by make, model, category, or price
exports.searchVehicles = async (req, res) => {
  try {
    const { make, model, category, minPrice, maxPrice } = req.query;
    let query = {};

    if (make) query.make = { $regex: make, $options: "i" };
    if (model) query.model = { $regex: model, $options: "i" };
    if (category) query.category = { $regex: category, $options: "i" };
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    const vehicles = await Vehicle.find(query);
    res.status(200).json(vehicles);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Add new vehicle (Protected)
exports.addVehicle = async (req, res) => {
  try {
    const { make, model, category, price, quantity } = req.body;
    const vehicle = new Vehicle({ make, model, category, price, quantity });
    await vehicle.save();
    res.status(201).json({ message: "Vehicle Added Successfully", vehicle });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update vehicle (Protected)
exports.updateVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!vehicle) return res.status(404).json({ message: "Vehicle not found" });
    res.status(200).json({ message: "Vehicle Updated Successfully", vehicle });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete vehicle (Admin Only)
exports.deleteVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findByIdAndDelete(req.params.id);
    if (!vehicle) return res.status(404).json({ message: "Vehicle not found" });
    res.status(200).json({ message: "Vehicle Deleted Successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Purchase vehicle (Decreases stock quantity)
exports.purchaseVehicle = async (req, res) => {
  try {
    const vehicle = await Vehicle.findById(req.params.id);
    if (!vehicle) return res.status(404).json({ message: "Vehicle not found" });
    if (vehicle.quantity <= 0) return res.status(400).json({ message: "Vehicle out of stock" });

    vehicle.quantity -= 1;
    await vehicle.save();
    res.status(200).json({ message: "Vehicle Purchased Successfully", quantity: vehicle.quantity });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Restock vehicle (Admin Only)
exports.restockVehicle = async (req, res) => {
  try {
    const { amount } = req.body;
    const vehicle = await Vehicle.findById(req.params.id);
    if (!vehicle) return res.status(404).json({ message: "Vehicle not found" });

    vehicle.quantity += amount || 1;
    await vehicle.save();
    res.status(200).json({ message: "Vehicle Restocked Successfully", quantity: vehicle.quantity });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};