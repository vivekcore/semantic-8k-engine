import express, { Application } from "express";
import cors from "cors"
import rootRouter from "./routes/index.js";
import path from "node:path";
import fs from "fs"
const app:Application = express();
const sharedUploadsPath = path.resolve(import.meta.dirname, "../../shared_uploads");
app.use(cors());
app.use(express.json());

app.use("/uploads", express.static(sharedUploadsPath));

app.get("/api/images", async (_req, res) => {
  res.json(await fs.promises.readdir(sharedUploadsPath));
});
app.use("/api/v1", rootRouter);
app.listen(5000,() => {
    console.log("server is litning at port 5000")
})