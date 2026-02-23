import express from "express";
import userRoutes from "./routes/user.routes.js";
import sensorRoutes from "./routes/sensorRoutes.js"

const app = express();
app.use(express.json());

app.use("/api/users", userRoutes);
app.use("/api/sensor", sensorRoutes)

export default app;
