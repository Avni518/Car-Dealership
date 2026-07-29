const request = require("supertest");
const express = require("express");
const authRoutes = require("../routes/authRoutes");

const app = express();
app.use(express.json());
app.use("/api/auth", authRoutes);

describe("User Login", () => {

  test("should login successfully", async () => {
    // Register user first
    await request(app)
      .post("/api/auth/register")
      .send({
        name: "Avni",
        email: "avni@gmail.com",
        password: "123456"
      });

    // Attempt login
    const response = await request(app)
      .post("/api/auth/login")
      .send({
        email: "avni@gmail.com",
        password: "123456"
      });

    expect(response.statusCode).toBe(200);
    expect(response.body).toHaveProperty("token");
  });

});