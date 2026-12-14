/**
 * Báo khách mới về Telegram — dán vào Google Sheet nhận câu trả lời của Google Form.
 *
 * CÀI ĐẶT (5 phút):
 * 1. Mở Google Sheet nhận dữ liệu Form → Tiện ích mở rộng → Apps Script → dán toàn bộ file này.
 * 2. Biểu tượng bánh răng (Cài đặt dự án) → Thuộc tính tập lệnh → thêm 2 dòng:
 *      TELEGRAM_BOT_TOKEN = token lấy từ @BotFather
 *      TELEGRAM_CHAT_ID   = mã nhóm/người nhận (nhắn bot 1 tin rồi mở
 *                           https://api.telegram.org/bot<TOKEN>/getUpdates để xem "chat":{"id":...})
 *    → Token chỉ nằm trong Apps Script, KHÔNG BAO GIỜ dán lên website.
 * 3. Chạy hàm testTelegram một lần → cấp quyền → Telegram nhận tin thử là xong.
 * 4. Đồng hồ (Trình kích hoạt) → Thêm trình kích hoạt → hàm onFormSubmitTelegram,
 *    Nguồn: Từ bảng tính, Loại: Khi gửi biểu mẫu → Lưu.
 */

function onFormSubmitTelegram(e) {
  var nv = (e && e.namedValues) || {};
  var lines = ['🔔 KHÁCH MỚI TỪ WEB'];
  Object.keys(nv).forEach(function (k) {
    var v = (nv[k] || []).join(', ').trim();
    if (v) lines.push('• ' + k + ': ' + v);
  });
  sendTelegram_(lines.join('\n'));
}

function testTelegram() {
  sendTelegram_('✅ Kết nối Telegram thành công. Khách mới từ web sẽ báo về đây.');
}

function sendTelegram_(text) {
  var props = PropertiesService.getScriptProperties();
  var token = props.getProperty('TELEGRAM_BOT_TOKEN');
  var chatId = props.getProperty('TELEGRAM_CHAT_ID');
  if (!token || !chatId) throw new Error('Thiếu TELEGRAM_BOT_TOKEN hoặc TELEGRAM_CHAT_ID trong Thuộc tính tập lệnh');
  UrlFetchApp.fetch('https://api.telegram.org/bot' + token + '/sendMessage', {
    method: 'post',
    contentType: 'application/json',
    payload: JSON.stringify({ chat_id: chatId, text: text.slice(0, 3900) }),
    muteHttpExceptions: true
  });
}
