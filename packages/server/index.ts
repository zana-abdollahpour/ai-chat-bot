import express, { type Request, type Response } from "express";

const app = express();
const port = process.env.PORT || 3000;

app.get("/", (req: Request, res: Response) => {
  res.send("hi from server!");
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
