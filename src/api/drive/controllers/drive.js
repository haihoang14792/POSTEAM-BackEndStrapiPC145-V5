// module.exports = {
//   // 1. Lấy danh sách file/folder
//   async list(ctx) {
//     try {
//       const { folderId } = ctx.query;
//       // Nếu không có folderId thì mặc định lấy root (tùy logic của bạn)
//       if (!folderId) return ctx.badRequest('Thiếu folderId');

//       const files = await strapi.service('api::drive.drive').listFiles(folderId);
//       ctx.body = files;
//     } catch (err) {
//       ctx.body = err;
//     }
//   },

//   // 2. Upload file
//   async upload(ctx) {
//     try {
//       const { file } = ctx.request.files;
//       const { folderId } = ctx.request.body;

//       if (!file || !folderId) return ctx.badRequest('Thiếu file hoặc folderId');

//       const result = await strapi.service('api::drive.drive').uploadFile(file, folderId);
//       ctx.body = result;
//     } catch (err) {
//       ctx.body = err;
//     }
//   },

//   // 3. Xóa file/folder (DELETE)
//   async delete(ctx) {
//     try {
//       const { fileId } = ctx.request.body;
//       if (!fileId) return ctx.badRequest('Thiếu fileId');

//       await strapi.service('api::drive.drive').deleteFile(fileId);
//       ctx.body = { message: "Xóa thành công" };
//     } catch (err) {
//       ctx.body = err;
//     }
//   },

//   // 👇 4. TẠO THƯ MỤC MỚI (Mới thêm)
//   async createFolder(ctx) {
//     try {
//       const { name, parentId } = ctx.request.body;

//       if (!name) return ctx.badRequest('Thiếu tên thư mục');
//       if (!parentId) return ctx.badRequest('Thiếu ID thư mục cha');

//       const result = await strapi.service('api::drive.drive').createFolder(name, parentId);
//       ctx.body = result;
//     } catch (err) {
//       ctx.body = err;
//     }
//   },

//   // 👇 5. ĐỔI TÊN FILE/FOLDER (Mới thêm)
//   async rename(ctx) {
//     try {
//       const { fileId, newName } = ctx.request.body;

//       if (!fileId) return ctx.badRequest('Thiếu fileId');
//       if (!newName) return ctx.badRequest('Thiếu tên mới');

//       const result = await strapi.service('api::drive.drive').renameFile(fileId, newName);
//       ctx.body = result;
//     } catch (err) {
//       ctx.body = err;
//     }
//   }
// };


module.exports = {
  // 1. LIST: Lấy danh sách file/folder
  async list(ctx) {
    try {
      const { folderId } = ctx.query;
      if (!folderId) return ctx.badRequest('Thiếu folderId');

      const files = await strapi.service('api::drive.drive').listFiles(folderId);
      ctx.body = files;
    } catch (err) {
      ctx.body = err;
    }
  },

  // 2. UPLOAD: Tải file lên Drive
  async upload(ctx) {
    try {
      console.log("--- DEBUG UPLOAD ---");

      // Kiểm tra file có tồn tại trong request không
      // Lưu ý: Cần config payload: { multipart: true } bên Routes thì mới có ctx.request.files
      if (!ctx.request.files || !ctx.request.files.file) {
        console.error("LỖI: Không tìm thấy file. Kiểm tra lại Route Config!");
        return ctx.badRequest('Không tìm thấy file tải lên');
      }

      const { file } = ctx.request.files;
      const { folderId } = ctx.request.body;

      console.log(`Đang xử lý file: ${file.name} (Size: ${file.size}) -> Folder: ${folderId}`);

      const result = await strapi.service('api::drive.drive').uploadFile(file, folderId);
      ctx.body = result;
    } catch (err) {
      console.error("Lỗi Controller Upload:", err);
      ctx.body = err;
      ctx.status = 500;
    }
  },


  // 3. CREATE FOLDER: Tạo thư mục mới
  async createFolder(ctx) {
    try {
      const { name, parentId } = ctx.request.body;
      if (!name || !parentId) return ctx.badRequest('Thiếu tên hoặc parentId');

      const result = await strapi.service('api::drive.drive').createFolder(name, parentId);
      ctx.body = result;
    } catch (err) {
      ctx.body = err;
    }
  },

  // 4. RENAME: Đổi tên file/folder
  async rename(ctx) {
    try {
      const { fileId, newName } = ctx.request.body;
      if (!fileId || !newName) return ctx.badRequest('Thiếu fileId hoặc tên mới');

      const result = await strapi.service('api::drive.drive').renameFile(fileId, newName);
      ctx.body = result;
    } catch (err) {
      ctx.body = err;
    }
  },

  // 5. DELETE: Xóa file/folder
  async delete(ctx) {
    try {
      const { fileId } = ctx.request.body;
      if (!fileId) return ctx.badRequest('Thiếu fileId');

      await strapi.service('api::drive.drive').deleteFile(fileId);
      ctx.body = { message: "Xóa thành công" };
    } catch (err) {
      ctx.body = err;
    }
  }
};