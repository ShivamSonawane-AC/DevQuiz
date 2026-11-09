
import express from "express";
import cors from "cors";
import routes from "./routes/Routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", routes);

app.get("/", (req, res) => {
  res.send("DevQuiz API is running!");
});

export default app;
