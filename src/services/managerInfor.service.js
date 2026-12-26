import { get } from "node:http";
import imageRepository from "../repository/image.repository.js";
import userRepository from "../repository/user.repository.js"

const managerInforservice = {
    getAllUsers: async () => {
        const data = await userRepository.getListUser();
        return data
    },
    getUserById: async (id) => {
        const data = await userRepository.getUserById(id);
        return data
    },
    getSavedImagesByUserId: async (id) => {
        const data = await userRepository.getSavedImagesByUserId(id);
        return data
    },
    markImageDeletedById: async (userId, imageId) => {
        const data = await imageRepository.markDeletedById(userId, imageId);
        return data
    }


}

export default managerInforservice