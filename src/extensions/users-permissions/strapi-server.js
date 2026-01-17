// ./src/extensions/users-permissions/strapi-server.js

const crypto = require("crypto");

module.exports = (plugin) => {
  // Override forgotPassword
  plugin.controllers.auth.forgotPassword = async (ctx) => {
    const { email } = ctx.request.body;

    if (!email) {
      return ctx.badRequest("Please provide your email address.");
    }

    // Tìm user theo email
    const user = await strapi.db
      .query("plugin::users-permissions.user")
      .findOne({
        where: { email },
      });

    if (!user) {
      return ctx.badRequest("This email is not registered.");
    }

    // Tạo token reset password
    const resetPasswordToken = crypto.randomBytes(64).toString("hex");

    // Lưu token vào user
    await strapi.db.query("plugin::users-permissions.user").update({
      where: { id: user.id },
      data: { resetPasswordToken },
    });

    // Gửi email custom
    try {
      await strapi.plugins["email"].services.email.send({
        to: email,
        from: "Công ty Đại Hoàng Gia <no-reply@yourdomain.com>",
        subject: "🔑 Khôi phục mật khẩu / Password reset",
        html: `
  <!DOCTYPE html>
  <html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <title>Khôi phục mật khẩu / Password Reset</title>
  </head>
  <body style="margin:0; padding:0; font-family:Arial, sans-serif; background:#f5f5f5;">
    <table width="100%" border="0" cellspacing="0" cellpadding="0" bgcolor="#f5f5f5">
      <tr>
        <td align="center">
          <table width="600" border="0" cellspacing="0" cellpadding="20" bgcolor="#ffffff" style="margin:20px auto; border-radius:8px; box-shadow:0 2px 5px rgba(0,0,0,0.1);">
            <tr>
              <td align="center">
                <!-- Logo -->
                <img src="https://www.abico.com.vn/LOGOAbico.png" alt="Company Logo" width="120" style="margin-bottom:20px;" />
              </td>
            </tr>
            <tr>
              <td style="font-size:15px; color:#333;">
                <!-- Tiếng Việt -->
                <p>Xin chào <strong>${user.Name}</strong>,</p>
                <p>Bạn vừa yêu cầu khôi phục mật khẩu cho tài khoản của mình.</p>
                <p>Vui lòng nhấn vào nút bên dưới để đặt lại mật khẩu:</p>
                <p style="text-align:center; margin:30px 0;">
                  <a href="${process.env.FRONTEND_URL}/reset-password?code=${resetPasswordToken}" 
                     style="display:inline-block; background:#007bff; color:#fff; padding:12px 24px; border-radius:5px; text-decoration:none; font-weight:bold;">
                     Đặt lại mật khẩu
                  </a>
                </p>
                <p>Nếu bạn không yêu cầu khôi phục mật khẩu, vui lòng bỏ qua email này.</p>
                <hr style="margin:30px 0; border:none; border-top:1px solid #eee;" />
                <!-- English -->
                <p>Hello <strong>${user.Name}</strong>,</p>
                <p>We received a request to reset your password.</p>
                <p>Please click the button below to reset it:</p>
                <p style="text-align:center; margin:30px 0;">
                  <a href="${process.env.FRONTEND_URL}/reset-password?code=${resetPasswordToken}" 
                     style="display:inline-block; background:#007bff; color:#fff; padding:12px 24px; border-radius:5px; text-decoration:none; font-weight:bold;">
                     Reset Password
                  </a>
                </p>
                <p>If you did not request a password reset, please ignore this email.</p>
              </td>
            </tr>
            <tr>
              <td align="center" style="font-size:12px; color:#888; padding-top:10px;">
                © 2025 Công ty Đại Hoàng Gia. Mọi quyền được bảo lưu.<br/>
                Support: <a href="mailto:to.nam@toshibatec.com.vn">to.nam@toshibatec.com.vn</a>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
  </html>
  `,
      });
    } catch (err) {
      console.error("Email send error:", err);
      return ctx.badRequest("Error sending email");
    }

    ctx.send({ ok: true, message: "Password reset email sent successfully" });
  };

  return plugin;
};
