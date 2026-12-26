## API đánh dấu ảnh đã xóa

**Endpoint:** `DELETE /api/manager-infor/{userId}/images/{imageId}`

API này dùng **soft delete**: không xóa hàng ảnh, bình luận hoặc lượt lưu khỏi database. Thay vào đó, nó cập nhật `hinh_anh.is_deleted` thành `true`.

### Luồng xử lý

1. Controller đọc `userId` và `imageId` từ URL; cả hai phải là số nguyên dương.
   - ID không hợp lệ: trả HTTP `400`, không truy vấn database.
2. Repository tìm ảnh theo cả `nguoiDungId` và `hinhId`.
   - Không tìm thấy ảnh của user đó: trả HTTP `404`.
3. Nếu ảnh có `isDeleted = false`, repository cập nhật thành `true`.
   - API trả HTTP `200`, `status: true`; chỉ có `hinh_anh` là `true`.
4. Nếu ảnh đã có `isDeleted = true`, không cập nhật lại.
   - API trả HTTP `200`, `status: false`; `isDeleted` vẫn là `true`.

Không có hàng nào bị xóa khỏi `binh_luan` hoặc `luu_anh`. Hai cờ này là `false` vì request không thay đổi hai bảng đó. Ảnh vẫn được lưu trong database với cột `is_deleted = true`.

### Ví dụ response lần đầu

```json
{
  "status": true,
  "data": {
    "binh_luan": false,
    "luu_anh": false,
    "hinh_anh": true,
    "isDeleted": true
  }
}
```

### Ví dụ gọi lại cùng ảnh

```json
{
  "status": false,
  "data": {
    "binh_luan": false,
    "luu_anh": false,
    "hinh_anh": false,
    "isDeleted": true
  }
}
```

`status` và các cờ trong `data` cho biết request hiện tại có thay đổi dữ liệu hay không. `isDeleted` cho biết trạng thái đã lưu của ảnh. Vì vậy, gọi lại trả `status: false`, nhưng `isDeleted` vẫn là `true`.

### Ảnh hiển thị trên các API đọc ảnh

API lấy ảnh của user và danh sách ảnh đã lưu lọc `isDeleted = false`, nên ảnh đã đánh dấu xóa không xuất hiện trên các danh sách này. Các hàng bình luận và lượt lưu vẫn còn trong database.
