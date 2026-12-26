import express from 'express';
import signUpRouter from './auth/sign-up.router.js';
import listImg from './homePage/listImg.router.js';
import managerInfoRouter from './managerInfor/managerInfo.router.js';

const rootRouter = express.Router();
rootRouter.use("/auth", signUpRouter);
rootRouter.use("/", listImg);
rootRouter.use("/manager-infor", managerInfoRouter);

export default rootRouter