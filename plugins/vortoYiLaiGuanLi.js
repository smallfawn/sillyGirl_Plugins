// [title: Vorto依赖管理]
// [name: vortoYiLaiGuanLi]
// [desc: 检查和初始化内置 vortoUtils.js 公共模块及支付、青龙配置]
// [author: rujingxianghai]
// [version: v3.6.0]
// [rule: ^(vorto|Vorto)(初始化|下载|更新|清理)$]
// [status: true]
// [admin: true]
// [public: true]
// [priority: 0]
// [class: 工具]
// [icon: data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48bWV0YWRhdGE+SVNDIExpY2Vuc2UKCkNvcHlyaWdodCAoYykgMjAyNiBMdWNpZGUgSWNvbnMgYW5kIENvbnRyaWJ1dG9ycwoKUGVybWlzc2lvbiB0byB1c2UsIGNvcHksIG1vZGlmeSwgYW5kL29yIGRpc3RyaWJ1dGUgdGhpcyBzb2Z0d2FyZSBmb3IgYW55CnB1cnBvc2Ugd2l0aCBvciB3aXRob3V0IGZlZSBpcyBoZXJlYnkgZ3JhbnRlZCwgcHJvdmlkZWQgdGhhdCB0aGUgYWJvdmUKY29weXJpZ2h0IG5vdGljZSBhbmQgdGhpcyBwZXJtaXNzaW9uIG5vdGljZSBhcHBlYXIgaW4gYWxsIGNvcGllcy4KClRIRSBTT0ZUV0FSRSBJUyBQUk9WSURFRCAiQVMgSVMiIEFORCBUSEUgQVVUSE9SIERJU0NMQUlNUyBBTEwgV0FSUkFOVElFUwpXSVRIIFJFR0FSRCBUTyBUSElTIFNPRlRXQVJFIElOQ0xVRElORyBBTEwgSU1QTElFRCBXQVJSQU5USUVTIE9GCk1FUkNIQU5UQUJJTElUWSBBTkQgRklUTkVTUy4gSU4gTk8gRVZFTlQgU0hBTEwgVEhFIEFVVEhPUiBCRSBMSUFCTEUgRk9SCkFOWSBTUEVDSUFMLCBESVJFQ1QsIElORElSRUNULCBPUiBDT05TRVFVRU5USUFMIERBTUFHRVMgT1IgQU5ZIERBTUFHRVMKV0hBVFNPRVZFUiBSRVNVTFRJTkcgRlJPTSBMT1NTIE9GIFVTRSwgREFUQSBPUiBQUk9GSVRTLCBXSEVUSEVSIElOIEFOCkFDVElPTiBPRiBDT05UUkFDVCwgTkVHTElHRU5DRSBPUiBPVEhFUiBUT1JUSU9VUyBBQ1RJT04sIEFSSVNJTkcgT1VUIE9GCk9SIElOIENPTk5FQ1RJT04gV0lUSCBUSEUgVVNFIE9SIFBFUkZPUk1BTkNFIE9GIFRISVMgU09GVFdBUkUuPC9tZXRhZGF0YT48ZyBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2Utd2lkdGg9IjIiPjxwYXRoIGQ9Ik0xMiA2LjUyOFYzYTEgMSAwIDAgMSAxLTEiLz48cGF0aCBkPSJNMTguMjM3IDIxQTE1IDE1IDAgMCAwIDIyIDExYTYgNiAwIDAgMC0xMC00LjQ3MkE2IDYgMCAwIDAgMiAxMWExNS4xIDE1LjEgMCAwIDAgMy43NjMgMTBhMyAzIDAgMCAwIDMuNjQ4LjY0OGE1LjUgNS41IDAgMCAxIDUuMTc4IDBBMyAzIDAgMCAwIDE4LjIzNyAyMSIvPjwvZz48L3N2Zz4=]
// [origin: backup/【必装】Vorto插件依赖_v3.6_By.rujingxianghai.py]
// [depe: ["./vortoUtils.js"]]

const fs = require("node:fs");
const path = require("node:path");
const { sender: s, plugin } = require("sillygirl");
const config = new plugin.Form({
  qinglong: plugin.Form.string().title("青龙 Host丨ClientID丨ClientSecret").default(""),
  dumbpanel: plugin.Form.string().title("DumbPanel Host丨AppKey丨AppSecret").default(""),
  pay_gateway: plugin.Form.string().title("码支付网关").default(""),
  pay_pid: plugin.Form.string().title("码支付商户ID").default(""),
  pay_key: plugin.Form.string().title("码支付密钥").default(""),
});
async function main() {
  const content = String((await s.getMsg()) || ""),
    file = path.join(__dirname, "vortoUtils.js");
  if (/清理$/.test(content)) return s.reply("当前版本使用仓库内置 vortoUtils.js，没有 Python 旧模块需要清理");
  if (!fs.existsSync(file)) return s.reply(`缺少公共模块：${file}`);
  delete require.cache[require.resolve("./vortoUtils")];
  const api = require("./vortoUtils"),
    cfg = (await config.get()) || {};
  const functions = ["QingLongClient", "DumbPanelClient", "MaPayClient", "generateQrcodeUrl"].filter(
    (key) => typeof api[key] === "function",
  );
  return s.reply(
    [
      "Vorto JS 公共模块可用",
      `文件：${file}`,
      `导出能力：${functions.join("、")}`,
      `青龙配置：${cfg.qinglong ? "已填写" : "未填写"}`,
      `DumbPanel：${cfg.dumbpanel ? "已填写" : "未填写"}`,
      `码支付：${cfg.pay_gateway && cfg.pay_pid && cfg.pay_key ? "已填写" : "未填写"}`,
    ].join("\n"),
  );
}
main().catch((error) => s.reply(`Vorto依赖管理失败：${error.message}`));
