import express from "express"
import { getStatusController } from "../controllers/user.controller.js";

const router = express.Router();
    
router.get("/" ,getStatusController);

export default router;