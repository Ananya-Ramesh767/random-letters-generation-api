import express from "express";
import { health_controller, status_controller } from "../controller/index.js";

const health_router = express.Router() ;

health_router.get("/health", health_controller);
health_router.get("/status",status_controller);

export default health_router;
