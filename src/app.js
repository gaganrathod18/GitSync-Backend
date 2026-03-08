import express from "express";
import cors from "cors";
import morgan from "morgan";

import errorMiddleware from "./middlewares/error.middleware.js";

import authRoutes from "./routes/auth.routes.js";
import chatRoutes from "./routes/chat.routes.js";
import issueRoutes from "./routes/issue.routes.js";
import mediaRoutes from "./routes/media.routes.js";
import repoRoutes from "./routes/repo.routes.js";
import notificationRoutes from "./routes/notification.routes.js";



const app = express();

/*
BODY PARSERS
*/
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/*
CORS
*/
app.use(cors());

/*
LOGGER
*/
app.use(morgan("dev"));

/*
HEALTH CHECK
*/
app.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "GitSync backend running"
  });
});


app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/issues", issueRoutes);
app.use("/api/media", mediaRoutes);
app.use("/api/repos", repoRoutes);
app.use("/api/notifications", notificationRoutes);


/*
GLOBAL ERROR HANDLER
*/
app.use(errorMiddleware);

export default app;