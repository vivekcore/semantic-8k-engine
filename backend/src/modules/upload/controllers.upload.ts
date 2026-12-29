import { NextFunction, Request, Response } from "express";
import { catchAsync } from "../../lib/asyncApi.js";
import path from "node:path";
import fs from "fs"
export const uploadController = {
    upload: catchAsync(async(req:Request,res:Response,next:NextFunction) => {
        if (!req.file) {
    res.status(400).json({ error: "No image file provided." });
    return;
  }
  const jobId = path.parse(req.file.filename).name.replace("raw_", "");

  // Next step: publish this payload to RabbitMQ
  const jobPayload = {
    jobId,
    inputPath: req.file.path,
    outputFilename: `upscaled_${jobId}.png`,
    scale: 4,
  };

  console.log("Saved file & created job payload:", jobPayload);

  res.status(201).json({
    message: "Image uploaded to shared storage",
    job: jobPayload,
  });
    }),
}