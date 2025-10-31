import express from "express";
import { router } from "./routers/index.ts";

export const app = express();

app.use(express.json());

app.use("/api", router);

/*app.get("/", (req, res) => {
  res.send("Hello!");
});
*/