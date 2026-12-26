import { db } from '../common/prisma/db.ts';

const userRepository = {
    getListUser: async () => {
        const users = await db.orm.public.NguoiDung.all();
        return users;
    },
    getUserById: async (id) => {
        const user = await db.orm.public.NguoiDung
            .where({ nguoiDungId: Number(id) })
            .include('hinhAnhs', (images) =>
                images
                    .where({ isDeleted: false })
                    .select('hinhId', 'tenHinh', 'duongDan', 'moTa')
            )
            .first();
        return user;
    },
    getSavedImagesByUserId: async (id) => {
        const user = await db.orm.public.NguoiDung
            .where({ nguoiDungId: Number(id) })
            .include('luuAnhs', (savedImages) =>
                savedImages.include('hinh', (image) =>
                    image
                        .where({ isDeleted: false })
                        .select('hinhId', 'tenHinh', 'duongDan', 'moTa')
                )
            )
            .first();

        return user?.luuAnhs
            .map(({ hinh }) => hinh)
            .filter((image) => image !== null) ?? null;
    }
};
export default userRepository;