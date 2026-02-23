import express from "express";
import sensorController from "../controllers/sensorController.js";

const router = express.Router();

router.post("/sensor-data", sensorController);

export default router;