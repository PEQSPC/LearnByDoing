import express from "express";
import { calculatorRouter,healthRouter } from "./routes/index";

const app = express();
const port = 3000;

// For parsing application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true }));

// For parsing application/json
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello World!!!");
});

app.use("/health", healthRouter);

app.use("/calculator", calculatorRouter);


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
