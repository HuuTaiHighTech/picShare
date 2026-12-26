-- docker run --name db-picshare -d postgres_password=123456 -d -p 5434:5432 postgres:18
SELECT current_database(), current_schema();
create table if not exists "nguoi_dung" (
	"nguoi_dung_id" serial primary key,
	"email" varchar(255),
	"mat_khau" varchar(255),
	"ho_ten" varchar(255),
	"tuoi" int,
	"anh_dai_dien" varchar(255),
	"createdAt" timestamp not null default CURRENT_TIMESTAMP,
	"updatedAt" timestamp not null default CURRENT_TIMESTAMP

)
create table if not exists "hinh_anh" (
	"hinh_id" serial primary key,
	"ten_hinh" varchar(255),
	"duong_dan" varchar(255),
	"mo_ta" varchar(255),
	"createdAt" timestamp not null default CURRENT_TIMESTAMP,
	"updatedAt" timestamp not null default CURRENT_TIMESTAMP
)
create table if not exists "luu_anh" (
	"nguoi_dung_id" int not null,
	"hinh_id" int not null,
	"ngay_luu" date not null default CURRENT_DATE
)
create table if not exists "binh_luan" (
	"binh_luan_id" serial primary key,
	"nguoi_dung_id" int not null,
	"hinh_id"
	"ngay_binh_luan" date not null default CURRENT_DATE,
	"noi_dung" varchar(255)
)
--Mỗi quan hệ *--*
alter table "luu_anh"
add constraint "fk_anh_nguoi_dung"
foreign key ("nguoi_dung_id")
references "nguoi_dung"("nguoi_dung_id")
alter table "luu_anh"
add constraint "fk_hinh_id"
foreign key ("hinh_id")
references "hinh_anh"("hinh_id")
alter table "luu_anh"
add primary key("nguoi_dung_id","hinh_id");
--Mỗi quan hệ 1--*
alter table "hinh_anh"
add constraint "fk_hinh_anh_nguoi_dung"
foreign key ("nguoi_dung_id")
references "nguoi_dung"("nguoi_dung_id")
--Tạo thuộc tính khóa ngoại trong bảng hình ảnh
alter table "hinh_anh"
add column "nguoi_dung_id" int not null;
--Mỗi quan hệ *--*
alter table "binh_luan"
add constraint "fk_binh_luan_nguoi_dung"
foreign key ("nguoi_dung_id")
references "nguoi_dung"("nguoi_dung_id")
alter table "binh_luan"
add constraint "fk_hinh_anh_binh_luan"
foreign key ("hinh_id")
references "hinh_anh"("hinh_id")
-- Bổ sung
alter table "nguoi_dung"
alter column "email" set not null,
add constraint user_email_unique unique ("email")
-- INSERT INTO database bảng chính--
INSERT INTO "nguoi_dung" ("email", "mat_khau", "ho_ten", "tuoi", "anh_dai_dien")
VALUES
	('an@gmail.com',    '123456', 'Nguyễn Văn An',   22, 'https://i.pravatar.cc/150?img=1'),
	('binh@gmail.com',  '123456', 'Trần Thị Bình',   25, 'https://i.pravatar.cc/150?img=5'),
	('cuong@gmail.com', '123456', 'Lê Minh Cường',   28, 'https://i.pravatar.cc/150?img=12'),
	('dung@gmail.com',  '123456', 'Phạm Thùy Dung',  21, 'https://i.pravatar.cc/150?img=9'),
	('em@gmail.com',    '123456', 'Hoàng Gia Em',    30, NULL);

INSERT INTO "hinh_anh" ("ten_hinh", "duong_dan", "mo_ta", "nguoi_dung_id")
VALUES
	('Hoàng hôn trên biển', 'https://picsum.photos/id/10/600/400', 'Khoảnh khắc hoàng hôn ở Vũng Tàu', 1),
	('Rừng thông Đà Lạt',   'https://picsum.photos/id/11/600/400', 'Buổi sáng sương mù trong rừng thông', 1),
	('Cà phê sáng',         'https://picsum.photos/id/20/600/400', 'Một ly cà phê và góc làm việc nhỏ', 2),
	('Phố cổ Hội An',       'https://picsum.photos/id/29/600/400', 'Đèn lồng buổi tối ở Hội An', 2),
	('Núi tuyết',           'https://picsum.photos/id/37/600/400', 'Chuyến leo núi cuối tuần', 3),
	('Con đường làng',      'https://picsum.photos/id/42/600/400', 'Đường quê sau cơn mưa', 3),
	('Bữa tối gia đình',    'https://picsum.photos/id/48/600/400', 'Mâm cơm cuối tuần', 4),
	('Góc học tập',         'https://picsum.photos/id/60/600/400', 'Bàn học gọn gàng', 5);
-- 3. Bảng nối / bình luận cuối cùng
INSERT INTO "luu_anh" ("nguoi_dung_id", "hinh_id")
VALUES
	(1, 3),
	(1, 5),
	(2, 1),
	(2, 5),
	(3, 1),
	(3, 4),
	(4, 2),
	(5, 7);

INSERT INTO "binh_luan" ("nguoi_dung_id", "hinh_id", "noi_dung")
VALUES
	(2, 1, 'Hoàng hôn đẹp quá!'),
	(3, 1, 'Chụp ở đâu vậy bạn?'),
	(1, 1, 'Ở Vũng Tàu nhé, đẹp lắm'),
	(4, 2, 'Nhìn mát mắt ghê'),
	(1, 3, 'Góc làm việc xịn quá'),
	(5, 4, 'Mình muốn đi Hội An quá'),
	(2, 5, 'Cảnh núi tuyết ấn tượng thật'),
	(3, 7, 'Mâm cơm nhìn ngon quá');

--Câu query
select * from "nguoi_dung";
select * from "hinh_anh";
select * from "luu_anh";
select * from "binh_luan";

