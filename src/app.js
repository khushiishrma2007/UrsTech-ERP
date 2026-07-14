import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import routes from "./routes/index.js";

const app = express();

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

app.use(cors());

app.use(helmet());

app.use(morgan("dev"));

app.use("/api/v1", routes);

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to UrsTech ERP Backend"
    });
});

export default app;