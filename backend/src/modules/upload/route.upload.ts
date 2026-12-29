import {Router} from "express"
import { upload } from "../../middleware/upload.js";
import { uploadController } from "./controllers.upload.js";

const uploadRoute:Router = Router();

uploadRoute.post("/img",upload.single("image"), uploadController.upload);
export default uploadRoute;