import express, { Express, Request, Response, NextFunction } from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import articleRoute from "./routes/articleRoute";
import authorRoute from "./routes/authorRoute";
import commentRoute from "./routes/commentRoute";

dotenv.config();

const mongoUri = process.env.MONGODB_URI;
if (!mongoUri) {
	console.error("MONGODB_URI is not set.");
	process.exit(1);
}

mongoose
	.connect(mongoUri)
	.then(() => console.log("Connected to MongoDB"))
	.catch((err) => {
		console.error("Failed to connect to MongoDB:", err.message);
		process.exit(1);
	});

const app: Express = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req: Request, res: Response) => {
	res.send("Express + TypeScript Server");
});

app.use("/articles", articleRoute);
app.use("/authors", authorRoute);
app.use("/comments", commentRoute);

// Basic global error handler
app.use((err: any, req: Request, res: Response, next: NextFunction) => {
	console.error(err);
	res
		.status(err.status || 500)
		.json({ message: err.message || "Internal Server Error" });
});

const port = process.env.PORT ? Number(process.env.PORT) : 3000;
app.listen(port, () => {
	console.log(`[server]: Server is running at http://localhost:${port}`);
});
