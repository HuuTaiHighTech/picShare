import { db } from '../common/prisma/db.ts';

const imageRepository = {
    markDeletedById: async (userId, imageId) => {
        const imageFilter = {
            nguoiDungId: Number(userId),
            hinhId: Number(imageId)
        };
        const updatedImage = await db.orm.public.HinhAnh
            .where({ ...imageFilter, isDeleted: false })
            .updateFirst({ isDeleted: true });

        if (updatedImage !== null) {
            return { changed: true, isDeleted: true };
        }

        const image = await db.orm.public.HinhAnh
            .where(imageFilter)
            .first();
        return image === null
            ? null
            : { changed: false, isDeleted: image.isDeleted };
    }
};

export default imageRepository;
