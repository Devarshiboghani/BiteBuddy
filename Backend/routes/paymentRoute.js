import express from "express";
import adminauth from "../Midllerware/adminauth.js";
import {
    getPayments,
    getSinglePayment
} from "../controllers/paymentController.js";
const paymentRouter = express.Router();
paymentRouter.get("/list", adminauth, getPayments);
paymentRouter.get("/:id", adminauth, getSinglePayment);
export default paymentRouter;