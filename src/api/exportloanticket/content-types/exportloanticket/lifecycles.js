"use strict";
const axios = require("axios");

const DINGTALK_TOKEN =
  "27edb1765504aba685834aef5f35e84ff71d90de3e12eefa8619187f8751c5fb";

module.exports = {
  async afterUpdate(event) {
    const { result, params } = event;
    const newStatus = result.Status?.trim().toLowerCase() || "";

    // Lấy giá trị cũ
    const oldEntry = params.data._previousValues || {};
    const oldStatus = oldEntry.Status?.trim().toLowerCase() || "";

    // Các trạng thái cần thông báo
    const notifyStatuses = ["đang chờ duyệt", "duyệt", "xác nhận"];

    if (notifyStatuses.includes(newStatus) && newStatus !== oldStatus) {
      await sendDingTalk(result);
    }
  },
};

async function sendDingTalk(entry) {
  try {
    const url = `https://oapi.dingtalk.com/robot/send?access_token=${DINGTALK_TOKEN}`;

    const message = {
      msgtype: "actionCard",
      actionCard: {
        title: `📢 Phiếu xuất kho: ${entry.Ticket}`,
        text: `### 🧑‍💼 Người tạo: **${entry.Person}**  
### 📌 Phiếu: **${entry.Votes}**               
### 🏬 Khách hàng: **${entry.Customer}**  
### 🏪 Cửa hàng: **${entry.Store}**  
📍 Địa chỉ: **${entry.DeliveryAddress || "Không có"}**  
🔖 **Ticket Dingtalk:** ${entry.Ticket}  
⚡ **Trạng thái:** ${
          entry.Status === "Đang chờ duyệt"
            ? "🟡"
            : entry.Status === "Duyệt"
            ? "🟢"
            : entry.Status === "Xác nhận"
            ? "🔵"
            : "⚪"
        } ${entry.Status}  
${
  entry.Status === "Duyệt"
    ? `👨‍💼 **Người duyệt:** ${entry.PersonApprove || "Không rõ"}\n`
    : ""
}
🕒 **Ngày cập nhập:** ${new Date(entry.updatedAt).toLocaleString()}  
📝 **Ghi chú:** ${entry.Note || "Không có"}
`,
        btnOrientation: "0",
        hideAvatar: "0",
        btns: [
          {
            title: "🔎 Xem chi tiết",
            actionURL: `https://www.abico.com.vn/dhg/kho/pxkhokt/${entry.Votes}`,
          },
        ],
      },
    };

    await axios.post(url, message);
  } catch (err) {
    console.error("❌ Lỗi gửi DingTalk:", err);
  }
}
