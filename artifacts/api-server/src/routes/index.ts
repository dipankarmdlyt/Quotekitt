import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import clientsRouter from "./clients";
import proposalsRouter from "./proposals";
import invoicesRouter from "./invoices";
import dashboardRouter from "./dashboard";
import publicRouter from "./public";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(clientsRouter);
router.use(proposalsRouter);
router.use(invoicesRouter);
router.use(dashboardRouter);
router.use(publicRouter);

export default router;
