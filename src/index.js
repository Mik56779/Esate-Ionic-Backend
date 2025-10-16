import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { auth } from "./lib/auth.js";
import { toNodeHandler } from "better-auth/node";

dotenv.config();

//init express app
const app = express();

app.use(cors());
app.all("/api/auth/{*any}", toNodeHandler(auth));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log("Server is running on", PORT);
});

app.get("/health", (req, res) => {
  res.send("Backend is Fully Functional");
});

//Authentication endpoints [sign-up, login, sign-out]

//Home Route/Endpoint
app.get("/", (req, res) => {
  res.send("Backend is running on/...", PORT);
});
