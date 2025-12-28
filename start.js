const { TelegramClient, Api } = require("telegram");
const { StringSession } = require("telegram/sessions");
const { NewMessage, CallbackQuery } = require("telegram/events");
const input = require("input");
const fs = require("fs");
const path = require("path");
require("./settings.js");
require("./function.js");

//##################################//

const apiId = global.apiId;
const apiHash = global.apiHash;

// Lokasi file session
const sessionFile = path.join(__dirname, "session.txt");

// Baca session jika sudah ada
let sessionData = "";
if (fs.existsSync(sessionFile)) {
  sessionData = fs.readFileSync(sessionFile, "utf8").trim();
}

const session = new StringSession(sessionData);

// Inisialisasi client
const client = new TelegramClient(session, apiId, apiHash, {
  connectionRetries: 10,
  autoReconnect: true,
});

//===================== MENU UI (BUTTON) =====================//

function buildHomeText() {
  return `
<b>🤖 Vann Hosting Simple Bot</b>

Silakan pilih menu di bawah 👇
`;
}

function buildOwnerText() {
  return `
<b>👑 OWNER MENU</b>

${global.prefix}bc
${global.prefix}cfd
${global.prefix}listgc
${global.prefix}enc
${global.prefix}bl
${global.prefix}delbl
${global.prefix}listbl
${global.prefix}resetbl
${global.prefix}pushkontak
${global.prefix}backup
${global.prefix}eval
`;
}

function buildPanelText() {
  return `
<b>🧩 PANEL MENU</b>

${global.prefix}1gb - ${global.prefix}unlimited
${global.prefix}listpanel
${global.prefix}delpanel
${global.prefix}cadmin
${global.prefix}listadmin
${global.prefix}deladmin
${global.prefix}addseller
${global.prefix}listseller
${global.prefix}resetseller
${global.prefix}delseller
${global.prefix}installpanel
${global.prefix}subdomain
`;
}

function buildSettingText() {
  return `
<b>⚙️ SETTING BOT</b>

${global.prefix}setprefix
${global.prefix}self
${global.prefix}public
`;
}

function buildPaymentText() {
  return `
<b>💳 PAYMENT</b>

<b>Dana:</b> <code>${global.dana || "-"}</code>
<b>OVO:</b> <code>${global.ovo || "-"}</code>
<b>Gopay:</b> <code>${global.gopay || "-"}</code>

<b>Channel:</b> ${global.linkChannel || "-"}
`;
}

function homeButtons() {
  return [
    [
      Api.KeyboardButton.inline("👑 Owner", "MENU_OWNER"),
      Api.KeyboardButton.inline("🧩 Panel", "MENU_PANEL"),
    ],
    [
      Api.KeyboardButton.inline("💳 Payment", "MENU_PAY"),
      Api.KeyboardButton.inline("⚙️ Setting", "MENU_SET"),
    ],
    [
      // tombol URL juga bisa
      Api.KeyboardButton.url("📢 Join Channel", global.linkChannel || "https://t.me/"),
    ],
  ];
}

function backButtons() {
  return [[Api.KeyboardButton.inline("⬅️ Back", "MENU_HOME")]];
}

//##################################//

(async () => {
  console.log("[•] Menghubungkan ke Telegram...");

  try {
    await client.start({
      phoneNumber: global.phoneNumber,
      password: async () => await input.text("[•] Password 2FA (kosongkan jika tidak ada): "),
      phoneCode: async () => await input.text("[•] Masukin OTP tele nya bray:\n"),
      onError: (err) => console.log("Login error:", err),
    });

    // Simpan session ke file
    fs.writeFileSync(sessionFile, client.session.save(), "utf8");
  } catch (err) {
    console.log("Gagal login:", err);
    process.exit(1);
  }

  console.log("[•] Mantap bray User Bot udh nyambung nih.");

  try {
    await global.loadChatTelegram(Api, client);
  } catch (err) {}

  try {
    await client.getDialogs();
  } catch (err) {}

  // 1) Handler pesan masuk/keluar (command)
  client.addEventHandler(
    async (event) => {
      try {
        const msg = event.message;
        require("./skyzopedia.js")(client, msg);
      } catch (e) {
        console.error("Error event:", e);
      }
    },
    new NewMessage({ incoming: true, outgoing: true })
  );

  // 2) Handler tombol (CallbackQuery)
  client.addEventHandler(
    async (event) => {
      try {
        const data = event.data?.toString();

        // kalau bukan callback, skip
        if (!data) return;

        // edit pesan yang sama biar rapi
        if (data === "MENU_HOME") {
          await client.editMessage(event.chatId, {
            message: event.messageId,
            text: buildHomeText(),
            parseMode: "html",
            buttons: homeButtons(),
            linkPreview: false,
          });
        }

        if (data === "MENU_OWNER") {
          await client.editMessage(event.chatId, {
            message: event.messageId,
            text: buildOwnerText(),
            parseMode: "html",
            buttons: backButtons(),
            linkPreview: false,
          });
        }

        if (data === "MENU_PANEL") {
          await client.editMessage(event.chatId, {
            message: event.messageId,
            text: buildPanelText(),
            parseMode: "html",
            buttons: backButtons(),
            linkPreview: false,
          });
        }

        if (data === "MENU_SET") {
          await client.editMessage(event.chatId, {
            message: event.messageId,
            text: buildSettingText(),
            parseMode: "html",
            buttons: backButtons(),
            linkPreview: false,
          });
        }

        if (data === "MENU_PAY") {
          await client.editMessage(event.chatId, {
            message: event.messageId,
            text: buildPaymentText(),
            parseMode: "html",
            buttons: backButtons(),
            linkPreview: false,
          });
        }

        // supaya tombol gak loading terus
        await event.answer();
      } catch (e) {
        console.error("CallbackQuery Error:", e?.message || e);
        try {
          await event.answer();
        } catch {}
      }
    },
    new CallbackQuery()
  );

  client.connect();
})();