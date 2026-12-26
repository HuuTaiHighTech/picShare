import managerInforservice from "../services/managerInfor.service.js";

const managerInforController = {
    getAllUsers: async (req, res) => {
        const listUsers = await managerInforservice.getAllUsers();
        return res.json({
            data: listUsers
        });
    },
    getUserById: async (req, res) => {
        const id = Number(req.params.id);
        const user = await managerInforservice.getUserById(id);
        return res.json({
            data: user
        });
    },
    getSavedImagesByUserId: async (req, res) => {
        const id = Number(req.params.id);
        const images = await managerInforservice.getSavedImagesByUserId(id);
        return res.json({
            data: images
        });
    },
    deleteImageById: async (req, res) => {
        const userId = Number(req.params.userId);
        const imageId = Number(req.params.imageId);
        if (!Number.isSafeInteger(userId) || userId < 1 ||
            !Number.isSafeInteger(imageId) || imageId < 1) {
            return res.status(400).json({
                status: false,
                error: "userId and imageId must be positive integers"
            });
        }

        const deletion = await managerInforservice.markImageDeletedById(userId, imageId);
        if (deletion === null) {
            return res.status(404).json({
                status: false,
                error: "Image not found for this user",
                data: {
                    binh_luan: false,
                    luu_anh: false,
                    hinh_anh: false
                }
            });
        }
        return res.json({
            status: deletion.changed,
            data: {
                binh_luan: false,
                luu_anh: false,
                hinh_anh: deletion.changed,
                isDeleted: deletion.isDeleted
            }
        });
    }
};
export default managerInforController
