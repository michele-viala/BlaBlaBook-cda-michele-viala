import { app } from "./src/app.ts";
import dotenv from "dotenv";

dotenv.config();

const port = process.env.SERVER_PORT;

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
