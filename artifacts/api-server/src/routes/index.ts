import { Router, type IRouter } from "express";
import healthRouter from "./health";
import menuRouter from "./menu";
import ordersRouter from "./orders";
import reservationsRouter from "./reservations";
import reviewsRouter from "./reviews";
import featuredRouter from "./featured";
import paymentsRouter from "./payments";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/menu", menuRouter);
router.use("/orders", ordersRouter);
router.use("/reservations", reservationsRouter);
router.use("/reviews", reviewsRouter);
router.use(featuredRouter);
router.use("/payments", paymentsRouter);

export default router;
