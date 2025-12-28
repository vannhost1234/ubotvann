const fs = require("fs");

//####### SETTING TELEGRAM API #######//
// ganti dengan apiId kamu
global.apiId = 24535704

 // ganti dengan apiHash kamu
global.apiHash = "d65b98798e4c141c52e1649fd28a43f2"

// ganti dengan nomor telepon telegram kamu
global.phoneNumber = "6285607618334"

//########### SETTING BOT ###########//
global.modeSelf = false
global.ownerID = "7517485937" //isi dengan ID Telegram lu
global.ownerUsername = "VANN HOSTING"
global.prefix = '.'
global.thumbnail = "https://files.catbox.moe/8xmngc.jpg"

//########## SETTING LINKS ###########//
global.linkChannel = "https://t.me/informasivannhosting"

//######### SETTING PAYMENT #########//
global.dana = "085854642521"
global.ovo = "081553671793"
global.gopay = "081553671793"
global.qris = "false"

//######## SETTING API PANEL #########//
global.egg = "15" // Isi id egg
global.nestid = "5" // Isi id nest
global.loc = "1" // Isi id location
global.domain = "domain"
global.apikey = "plta" // Isi api ptla
global.capikey = "pltc" // Isi api ptlc

//######## SETTING API DOMAIN ########//
global.subdomain = {
  "skypedia.qzz.io": {
    "zone": "59c189ec8c067f57269c8e057f832c74",
    "apitoken": "mZd-PC7t7PmAgjJQfFvukRStcoWDqjDvvLHAJzHF"
  }, 
  "pteroweb.my.id": {
    "zone": "714e0f2e54a90875426f8a6819f782d0",
    "apitoken": "vOn3NN5HJPut8laSwCjzY-gBO0cxeEdgSLH9WBEH"
  },
  "panelwebsite.biz.id": {
    "zone": "2d6aab40136299392d66eed44a7b1122",
    "apitoken": "CcavVSmQ6ZcGSrTnOos-oXnawq4yf86TUhmQW29S"
  },
  "privatserver.my.id": {
    "zone": "699bb9eb65046a886399c91daacb1968",
    "apitoken": "CcavVSmQ6ZcGSrTnOos-oXnawq4yf86TUhmQW29S"
  },
  "serverku.biz.id": {
    "zone": "4e4feaba70b41ed78295d2dcc090dd3a",
    "apitoken": "CcavVSmQ6ZcGSrTnOos-oXnawq4yf86TUhmQW29S"
  },
  "vipserver.web.id": {
    "zone": "e305b750127749c9b80f41a9cf4a3a53",
    "apitoken": "cpny6vwi620Tfq4vTF4KGjeJIXdUCax3dZArCqnT"
  }, 
  "mypanelstore.web.id": {
    "zone": "c61c442d70392500611499c5af816532",
    "apitoken": "uaw-48Yb5tPqhh5HdhNQSJ6dPA3cauPL_qKkC-Oa"
  }
}


let file = require.resolve(__filename);
fs.watchFile(file, () => {
  fs.unwatchFile(file);
  console.log(`• File update: ${__filename}`);
  delete require.cache[file];
  require(file);
});