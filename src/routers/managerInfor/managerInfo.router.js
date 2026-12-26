import express from 'express';
import managerInforController from '../../controllers/managerInfor.controller.js';


const managerInfoRouter = express.Router();
managerInfoRouter.get("/getInfo", managerInforController.getAllUsers);
managerInfoRouter.get("/getInfo/:id", managerInforController.getUserById);
managerInfoRouter.get("/:id/saved-images", managerInforController.getSavedImagesByUserId);
managerInfoRouter.delete("/:userId/images/:imageId", managerInforController.deleteImageById);

export default managerInfoRouter