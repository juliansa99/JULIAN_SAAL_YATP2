import { Router } from "express";
import controller from "../container/container.js";

const router = Router();

router.post("/corredores", controller.registrarOActualizar);
router.get("/corredores", controller.listarTodos);

export default router;
