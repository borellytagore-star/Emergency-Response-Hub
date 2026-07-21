import { Router, type IRouter } from "express";
import healthRouter from "./health";
import emergencyRouter from "./emergency";
import historyRouter from "./history";
import hospitalsRouter from "./hospitals";
import sosRouter from "./sos";
import geminiRouter from "./gemini";

const router: IRouter = Router();

router.use(healthRouter);
router.use(emergencyRouter);
router.use(historyRouter);
router.use(hospitalsRouter);
router.use(sosRouter);
router.use(geminiRouter);

export default router;
