import express from 'express';
import listImgContronller from '../../controllers/listImg.controller.js';
const listImg = express.Router();
listImg.get("/images", listImgContronller.listImg);
listImg.get("/images", listImgContronller.listImg);
export default listImg