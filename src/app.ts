import express, { Express } from "express";
import dotenv from "dotenv";
import cors from "cors";

// Load environment variables BEFORE internal imports!
dotenv.config();

import setupSwagger from "./config/swagger";
import { getHelmetConfig } from "./config/helmetConfig";
import { getCorsOptions } from "./config/corsConfig";
import { resourceRoutes } from "./api/v1/routes/resourceRoutes";

const app: Express = express();

app.use(express.json());
app.use(getHelmetConfig());
app.use(cors(getCorsOptions()));

// Setup Swagger
setupSwagger(app);

app.use("/api/v1", resourceRoutes);

export default app;