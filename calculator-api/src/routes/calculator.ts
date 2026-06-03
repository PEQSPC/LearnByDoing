import {Router} from 'express';
const router = Router();

router.get("/add/:a/:b", (req, res) => {
  console.log("Received request for addition with params:", req.params);
  const a = parseFloat(req.params.a);
  const b = parseFloat(req.params.b);
  const result = a + b;
  res.json({ result });
});



export { router };

