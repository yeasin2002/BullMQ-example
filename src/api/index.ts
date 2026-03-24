import { Router, type Router as ExpressRouter } from "express";

import { emailRouter } from "@/api/email/email.route";
import "@/api/email/email.openapi";

export const apiRouter: ExpressRouter = Router();

apiRouter.use("/emails", emailRouter);
