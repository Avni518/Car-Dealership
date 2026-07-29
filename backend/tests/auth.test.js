const request = require("supertest");
const express = require("express");
const authRoutes = require("../routes/authRoutes");

const app = express();
app.use(express.json());
app.use("/api/auth", authRoutes);

describe("User Registration", () => {

  test("should register a new user", async () => {
    const response = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Avni",
        email: "avni@gmail.com",
        password: "123456"
      });

    expect(response.statusCode).toBe(201);
    expect(response.body.message).toBe("User Registered Successfully");
  });

  test("should not register duplicate email", async () => {
    // First registration
    await request(app)
      .post("/api/auth/register")
      .send({
        name: "Avni",
        email: "avni@gmail.com",
        password: "123456"
      });

    // Second registration with same email
    const response = await request(app)
      .post("/api/auth/register")
      .send({
        name: "Avni",
        email: "avni@gmail.com",
        password: "123456"
      });

    expect(response.statusCode).toBe(400);
    expect(response.body.message).toBe("Email already exists");
  });

});