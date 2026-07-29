const request = require("supertest");
const express = require("express");
const jwt = require("jsonwebtoken");
const authRoutes = require("../routes/authRoutes");
const vehicleRoutes = require("../routes/vehicleRoutes");

const app = express();
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/vehicles", vehicleRoutes);

describe("Vehicle & Inventory APIs", () => {
  let userToken, adminToken, vehicleId;

  beforeEach(async () => {
    // Generate valid tokens for testing
    userToken = jwt.sign({ id: "user123", role: "user" }, process.env.JWT_SECRET || "mysecretkey123");
    adminToken = jwt.sign({ id: "admin123", role: "admin" }, process.env.JWT_SECRET || "mysecretkey123");
  });

  test("should add a new vehicle", async () => {
    const res = await request(app)
      .post("/api/vehicles")
      .set("Authorization", `Bearer ${userToken}`)
      .send({
        make: "Toyota",
        model: "Camry",
        category: "Sedan",
        price: 30000,
        quantity: 3
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.message).toBe("Vehicle Added Successfully");
    vehicleId = res.body.vehicle._id;
  });

  test("should purchase a vehicle and reduce quantity", async () => {
    // First create a vehicle
    const newVehicle = await request(app)
      .post("/api/vehicles")
      .set("Authorization", `Bearer ${userToken}`)
      .send({ make: "Honda", model: "Civic", category: "Sedan", price: 25000, quantity: 2 });

    const id = newVehicle.body.vehicle._id;

    // Purchase
    const res = await request(app)
      .post(`/api/vehicles/${id}/purchase`)
      .set("Authorization", `Bearer ${userToken}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.quantity).toBe(1);
  });

  test("should deny delete request from non-admin user", async () => {
    const newVehicle = await request(app)
      .post("/api/vehicles")
      .set("Authorization", `Bearer ${userToken}`)
      .send({ make: "Ford", model: "Mustang", category: "Coupe", price: 50000, quantity: 1 });

    const id = newVehicle.body.vehicle._id;

    const res = await request(app)
      .delete(`/api/vehicles/${id}`)
      .set("Authorization", `Bearer ${userToken}`);

    expect(res.statusCode).toBe(403);
  });
});