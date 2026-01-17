// const { google } = require('googleapis');
// const path = require('path');
// const fs = require('fs');
// const stream = require('stream');

// // CẤU HÌNH: Bạn cần tải file credentials.json từ Google Cloud Console
// // và đặt nó vào thư mục gốc của dự án hoặc thư mục config
// // Đảm bảo file này KHÔNG được public (đã thêm vào .gitignore)
// const KEY_FILE_PATH = path.join(process.cwd(), 'service-account-credentials.json');

// const SCOPES = ['https://www.googleapis.com/auth/drive'];

// const auth = new google.auth.GoogleAuth({
//     keyFile: KEY_FILE_PATH,
//     scopes: SCOPES,
// });

// const drive = google.drive({ version: 'v3', auth });

// module.exports = () => ({
//     async listFiles(folderId) {
//         try {
//             const response = await drive.files.list({
//                 q: `'${folderId}' in parents and trashed = false`,
//                 fields: 'files(id, name, mimeType, webViewLink, thumbnailLink)',
//             });

//             // Map dữ liệu để khớp với frontend của bạn
//             return response.data.files.map(file => ({
//                 id: file.id,
//                 name: file.name,
//                 mimeType: file.mimeType,
//                 url: file.webViewLink
//             }));
//         } catch (error) {
//             console.error('Lỗi Google Drive List:', error);
//             throw error;
//         }
//     },

//     async uploadFile(file, folderId) {
//         try {
//             const fileMetadata = {
//                 name: file.name,
//                 parents: [folderId],
//             };

//             const media = {
//                 mimeType: file.type,
//                 body: fs.createReadStream(file.path),
//             };

//             const response = await drive.files.create({
//                 resource: fileMetadata,
//                 media: media,
//                 fields: 'id',
//             });
//             return response.data;
//         } catch (error) {
//             console.error('Lỗi Google Drive Upload:', error);
//             throw error;
//         }
//     },
//     // 👇 THÊM HÀM NÀY VÀO CUỐI
//     async deleteFile(fileId) {
//         try {
//             await drive.files.delete({
//                 fileId: fileId,
//             });
//             return { success: true };
//         } catch (error) {
//             console.error('Lỗi Google Drive Delete:', error);
//             throw error;
//         }
//     }
// });

// const { google } = require('googleapis');
// const path = require('path');
// const fs = require('fs');
// const stream = require('stream');

// // CẤU HÌNH: Đường dẫn file credentials
// const KEY_FILE_PATH = path.join(process.cwd(), 'service-account-credentials.json');

// const SCOPES = ['https://www.googleapis.com/auth/drive'];

// const auth = new google.auth.GoogleAuth({
//     keyFile: KEY_FILE_PATH,
//     scopes: SCOPES,
// });

// // Khởi tạo instance drive dùng chung cho toàn bộ service
// const drive = google.drive({ version: 'v3', auth });

// module.exports = () => ({
//     // 1. Lấy danh sách file
//     async listFiles(folderId) {
//         try {
//             const response = await drive.files.list({
//                 q: `'${folderId}' in parents and trashed = false`,
//                 fields: 'files(id, name, mimeType, webViewLink, thumbnailLink)',
//             });

//             return response.data.files.map(file => ({
//                 id: file.id,
//                 name: file.name,
//                 mimeType: file.mimeType,
//                 url: file.webViewLink,
//                 thumbnailLink: file.thumbnailLink // Thêm cái này để hiển thị ảnh thumbnail
//             }));
//         } catch (error) {
//             console.error('Lỗi Google Drive List:', error);
//             throw error;
//         }
//     },

//     // 2. Upload file
//     async uploadFile(file, folderId) {
//         try {
//             const fileMetadata = {
//                 name: file.name,
//                 parents: [folderId],
//             };

//             const media = {
//                 mimeType: file.type,
//                 body: fs.createReadStream(file.path),
//             };

//             const response = await drive.files.create({
//                 resource: fileMetadata,
//                 media: media,
//                 fields: 'id',
//             });
//             return response.data;
//         } catch (error) {
//             console.error('Lỗi Google Drive Upload:', error);
//             throw error;
//         }
//     },

//     // 3. Xóa file/folder (Đã sửa: dùng biến drive global)
//     async deleteFile(fileId) {
//         try {
//             await drive.files.delete({
//                 fileId: fileId,
//             });
//             return { success: true };
//         } catch (error) {
//             console.error('Lỗi Google Drive Delete:', error);
//             throw error;
//         }
//     },

//     // 4. Tạo thư mục (Đã sửa: dùng biến drive global thay vì oauth2Client)
//     async createFolder(name, parentId) {
//         try {
//             const fileMetadata = {
//                 name: name,
//                 mimeType: 'application/vnd.google-apps.folder',
//                 parents: [parentId],
//             };
//             const res = await drive.files.create({
//                 resource: fileMetadata,
//                 fields: 'id, name, mimeType',
//             });
//             return res.data;
//         } catch (error) {
//             console.error('Lỗi Google Drive Create Folder:', error);
//             throw error;
//         }
//     },

//     // 5. Đổi tên file/folder (Đã sửa: dùng biến drive global thay vì oauth2Client)
//     async renameFile(fileId, newName) {
//         try {
//             const res = await drive.files.update({
//                 fileId: fileId,
//                 resource: { name: newName },
//                 fields: 'id, name, mimeType',
//             });
//             return res.data;
//         } catch (error) {
//             console.error('Lỗi Google Drive Rename:', error);
//             throw error;
//         }
//     }
// });

const { google } = require('googleapis');
const path = require('path');
const fs = require('fs'); // <--- Đảm bảo dòng này có mặt
const stream = require('stream');

// CẤU HÌNH: Đường dẫn file credentials
const KEY_FILE_PATH = path.join(process.cwd(), 'service-account-credentials.json');

const SCOPES = ['https://www.googleapis.com/auth/drive'];

const auth = new google.auth.GoogleAuth({
    keyFile: KEY_FILE_PATH,
    scopes: SCOPES,
});

const drive = google.drive({ version: 'v3', auth });

module.exports = () => ({
    // 1. LIST
    async listFiles(folderId) {
        try {
            const response = await drive.files.list({
                q: `'${folderId}' in parents and trashed = false`,
                fields: 'files(id, name, mimeType, webViewLink, thumbnailLink)',
            });

            return response.data.files.map(file => ({
                id: file.id,
                name: file.name,
                mimeType: file.mimeType,
                url: file.webViewLink,
                thumbnailLink: file.thumbnailLink
            }));
        } catch (error) {
            console.error('Lỗi Google Drive List:', error);
            throw error;
        }
    },

    // 2. UPLOAD (ĐÃ SỬA LỖI 500 TẠI ĐÂY)
    // async uploadFile(file, folderId) {
    //     try {
    //         // 👇 FIX QUAN TRỌNG: Lấy đường dẫn file đúng cho mọi phiên bản
    //         const filePath = file.path || file.filepath;

    //         if (!filePath) {
    //             throw new Error("Không tìm thấy đường dẫn file tạm (file.path/filepath is undefined)");
    //         }

    //         console.log("Đang đọc file từ:", filePath); // Log để kiểm tra

    //         const fileMetadata = {
    //             name: file.name,
    //             parents: [folderId],
    //         };

    //         const media = {
    //             mimeType: file.type,
    //             body: fs.createReadStream(filePath), // Sử dụng đường dẫn đã check
    //         };

    //         const response = await drive.files.create({
    //             resource: fileMetadata,
    //             media: media,
    //             fields: 'id, name, webViewLink, thumbnailLink',
    //         });
    //         return response.data;
    //     } catch (error) {
    //         console.error('Lỗi Google Drive Upload (Service):', error);
    //         throw error;
    //     }
    // },

    async uploadFile(file, folderId, filePath) {
        try {
            // Nếu controller không truyền filePath, tự fallback (dự phòng)
            const finalPath = filePath || file.filepath || file.path;

            if (!finalPath) {
                throw new Error("Service: Không xác định được đường dẫn file để đọc!");
            }

            const fileMetadata = {
                name: file.name,
                parents: [folderId],
            };

            const media = {
                mimeType: file.type || file.mime, // Dự phòng cả trường hợp mime
                body: fs.createReadStream(finalPath), // Đọc từ đường dẫn chính xác
            };

            const response = await drive.files.create({
                resource: fileMetadata,
                media: media,
                fields: 'id, name, webViewLink, thumbnailLink',
            });
            return response.data;
        } catch (error) {
            console.error('Lỗi Google Drive Upload Service:', error);
            throw error;
        }
    },

    // 3. DELETE
    async deleteFile(fileId) {
        try {
            await drive.files.delete({ fileId: fileId });
            return { success: true };
        } catch (error) {
            console.error('Lỗi Google Drive Delete:', error);
            throw error;
        }
    },

    // 4. CREATE FOLDER
    async createFolder(name, parentId) {
        try {
            const fileMetadata = {
                name: name,
                mimeType: 'application/vnd.google-apps.folder',
                parents: [parentId],
            };
            const res = await drive.files.create({
                resource: fileMetadata,
                fields: 'id, name, mimeType',
            });
            return res.data;
        } catch (error) {
            console.error('Lỗi Google Drive Create Folder:', error);
            throw error;
        }
    },

    // 5. RENAME
    async renameFile(fileId, newName) {
        try {
            const res = await drive.files.update({
                fileId: fileId,
                resource: { name: newName },
                fields: 'id, name, mimeType',
            });
            return res.data;
        } catch (error) {
            console.error('Lỗi Google Drive Rename:', error);
            throw error;
        }
    }
});