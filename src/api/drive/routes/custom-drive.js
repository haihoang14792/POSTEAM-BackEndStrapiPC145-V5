// // src/api/drive/routes/custom-drive.js

// module.exports = {
//     routes: [
//         {
//             method: 'POST',
//             path: '/drive/create-folder',
//             handler: 'drive.createFolder', // ✅ Khớp với async createFolder(ctx)
//             config: {
//                 policies: [],
//                 middlewares: [],
//             },
//         },
//         {
//             method: 'POST',
//             path: '/drive/rename',
//             handler: 'drive.rename', // ⚠️ Sửa từ 'renameFile' thành 'rename' để khớp với async rename(ctx) trong controller
//             config: {
//                 policies: [],
//                 middlewares: [],
//             },
//         },
//         {
//             method: 'POST',
//             path: '/drive/delete',
//             handler: 'drive.delete', // ⚠️ Sửa từ 'deleteFile' thành 'delete' để khớp với async delete(ctx) trong controller
//             config: {
//                 policies: [],
//                 middlewares: [],
//             },
//         },
//     ],
// };

module.exports = {
    routes: [
        // 1. Route Upload (QUAN TRỌNG: Phải có config payload)
        {
            method: 'POST',
            path: '/drive/upload',
            handler: 'drive.upload',
            config: {
                policies: [],
                middlewares: [],
                // 👇 PHẦN NÀY BẮT BUỘC PHẢI CÓ ĐỂ UPLOAD FILE
                payload: {
                    parse: true,
                    multipart: true,
                    maxSize: 1024 * 1024 * 100, // Cho phép file tối đa 100MB
                }
            },
        },
        // 2. Route List
        {
            method: 'GET',
            path: '/drive/list',
            handler: 'drive.list',
            config: { policies: [], middlewares: [] },
        },
        // 3. Route Create Folder
        {
            method: 'POST',
            path: '/drive/create-folder',
            handler: 'drive.createFolder',
            config: { policies: [], middlewares: [] },
        },
        // 4. Route Rename
        {
            method: 'POST',
            path: '/drive/rename',
            handler: 'drive.rename',
            config: { policies: [], middlewares: [] },
        },
        // 5. Route Delete
        {
            method: 'POST',
            path: '/drive/delete',
            handler: 'drive.delete',
            config: { policies: [], middlewares: [] },
        },
    ],
};