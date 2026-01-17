// module.exports = () => ({});

// config/plugins.js
// module.exports = ({ env }) => ({
//   email: {
//     config: {
//       provider: 'nodemailer',
//       providerOptions: {
//         host: env('SMTP_HOST', 'smtp.gmail.com'),
//         port: env('SMTP_PORT', 587),
//         auth: {
//           user: env('SMTP_USERNAME'),
//           pass: env('SMTP_PASSWORD'),
//         },
//       },
//       settings: {
//         defaultFrom: 'dhgpos@gmail.com',
//         defaultReplyTo: 'dhgpos@gmail.com',
//       },
//     },
//   },
//   // 👇 thêm cấu hình này
//   'users-permissions': {
//     config: {
//       jwt: {
//         expiresIn: '7d',
//       },
//       email: {
//         resetPassword: {
//           url: env('FRONTEND_URL', 'http://localhost:3000') + '/reset-password',
//         },
//       },
//     },
//   },
// });

module.exports = ({ env }) => ({
  email: {
    config: {
      provider: "nodemailer",
      providerOptions: {
        host: env("SMTP_HOST", "smtp.gmail.com"),
        port: env("SMTP_PORT", 587),
        auth: {
          user: env("SMTP_USERNAME"),
          pass: env("SMTP_PASSWORD"),
        },
      },
      settings: {
        defaultFrom: "dhgpos@gmail.com",
        defaultReplyTo: "dhgpos@gmail.com",
      },
    },
  },
  // 👇 thêm cấu hình này
  "users-permissions": {
    config: {
      jwt: {
        expiresIn: "7d",
      },
      email: {
        resetPassword: {
          url: env("FRONTEND_URL") + "/reset-password",
        },
      },
      emailConfirmation: {
        url: env("FRONTEND_URL") + "/email-confirmation", // custom URL của frontend
      },
    },
  },

  // 👇 BẮT BUỘC PHẢI CÓ
  upload: {
    config: {
      provider: "local",
      sizeLimit: 1024 * 1024 * 200, // 200MB
      breakpoints: {
        large: 1000,
        medium: 750,
        small: 500,
      },
    },
  },
});
