import express, { type NextFunction, type Request, type Response } from "express";
import cors from "cors";
import { registerRoutes } from "../server/routes";

const app = express();

app.use(cors({
  origin: true,
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

const routesReady = registerRoutes(app);

app.use((error: unknown, _req: Request, res: Response, _next: NextFunction) => {
  console.error("[API] Unhandled error:", error);
  res.status(500).json({
    message: error instanceof Error ? error.message : "Internal Server Error",
  });
});

export default async function handler(req: Request, res: Response) {
  await routesReady;
  return app(req, res);
}
