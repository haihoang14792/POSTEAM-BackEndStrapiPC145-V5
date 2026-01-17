module.exports = {
    routes: [
        {
            method: 'GET',
            path: '/drive/list',
            handler: 'drive.list',
            config: {
                policies: [],
                middlewares: [],
                auth: false, // Đặt true nếu cần đăng nhập mới xem được
            },
        },
        {
            method: 'POST',
            path: '/drive/upload',
            handler: 'drive.upload',
            config: {
                policies: [],
                middlewares: [],
                auth: false,
            },
        },
        {
            method: 'POST',
            path: '/drive/delete',
            handler: 'drive.delete',
            config: {
                auth: false, // Hoặc true tùy bạn
            },
        },
    ],
};