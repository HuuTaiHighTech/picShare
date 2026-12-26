import express from 'express';
const signUpRouter = express.Router();
signUpRouter.get("/signup", (req, res) => {
  res.json({
    data:123
  });
});
export default signUpRouter