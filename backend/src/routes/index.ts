import { Router } from "express";
import uploadRoute from "../modules/upload/route.upload.js";

const rootRouter:Router = Router();

rootRouter.use("/upload",uploadRoute)

export default rootRouter;