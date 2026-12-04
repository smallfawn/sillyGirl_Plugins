// [title: 一键安装依赖]
// [name: yiJianAnZhuangYiLai]
// [desc: 安装 backup 原插件声明的 Python 与 Node.js 公共依赖]
// [author: 601712460]
// [version: v1.0.0]
// [rule: ^一键安装依赖$]
// [status: false]
// [admin: true]
// [public: true]
// [priority: 6666666]
// [class: 工具]
// [icon: data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48bWV0YWRhdGE+SVNDIExpY2Vuc2UKCkNvcHlyaWdodCAoYykgMjAyNiBMdWNpZGUgSWNvbnMgYW5kIENvbnRyaWJ1dG9ycwoKUGVybWlzc2lvbiB0byB1c2UsIGNvcHksIG1vZGlmeSwgYW5kL29yIGRpc3RyaWJ1dGUgdGhpcyBzb2Z0d2FyZSBmb3IgYW55CnB1cnBvc2Ugd2l0aCBvciB3aXRob3V0IGZlZSBpcyBoZXJlYnkgZ3JhbnRlZCwgcHJvdmlkZWQgdGhhdCB0aGUgYWJvdmUKY29weXJpZ2h0IG5vdGljZSBhbmQgdGhpcyBwZXJtaXNzaW9uIG5vdGljZSBhcHBlYXIgaW4gYWxsIGNvcGllcy4KClRIRSBTT0ZUV0FSRSBJUyBQUk9WSURFRCAiQVMgSVMiIEFORCBUSEUgQVVUSE9SIERJU0NMQUlNUyBBTEwgV0FSUkFOVElFUwpXSVRIIFJFR0FSRCBUTyBUSElTIFNPRlRXQVJFIElOQ0xVRElORyBBTEwgSU1QTElFRCBXQVJSQU5USUVTIE9GCk1FUkNIQU5UQUJJTElUWSBBTkQgRklUTkVTUy4gSU4gTk8gRVZFTlQgU0hBTEwgVEhFIEFVVEhPUiBCRSBMSUFCTEUgRk9SCkFOWSBTUEVDSUFMLCBESVJFQ1QsIElORElSRUNULCBPUiBDT05TRVFVRU5USUFMIERBTUFHRVMgT1IgQU5ZIERBTUFHRVMKV0hBVFNPRVZFUiBSRVNVTFRJTkcgRlJPTSBMT1NTIE9GIFVTRSwgREFUQSBPUiBQUk9GSVRTLCBXSEVUSEVSIElOIEFOCkFDVElPTiBPRiBDT05UUkFDVCwgTkVHTElHRU5DRSBPUiBPVEhFUiBUT1JUSU9VUyBBQ1RJT04sIEFSSVNJTkcgT1VUIE9GCk9SIElOIENPTk5FQ1RJT04gV0lUSCBUSEUgVVNFIE9SIFBFUkZPUk1BTkNFIE9GIFRISVMgU09GVFdBUkUuPC9tZXRhZGF0YT48ZyBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2Utd2lkdGg9IjIiPjxwYXRoIGQ9Ik0xMiAyMlYxMm00IDVoNm0tMy0zdjZtMi05LjQ2NVY4YTIgMiAwIDAgMC0xLTEuNzNsLTctNGEyIDIgMCAwIDAtMiAwbC03IDRBMiAyIDAgMCAwIDMgOHY4YTIgMiAwIDAgMCAxIDEuNzI5bDcgNGEyIDIgMCAwIDAgMiAuMDAxbDEuNjc1LS45NTUiLz48cGF0aCBkPSJNMy4yOSA3TDEyIDEybDguNzEtNU03LjUgNC4yN2w4Ljk5NyA1LjE0OCIvPjwvZz48L3N2Zz4=]
// [origin: backup/一键安装依赖_v0_By.601712460.py]
// [depe: []]

const { promisify } = require("node:util");
const { execFile } = require("node:child_process");
const { sender: s, plugin } = require("sillygirl");
const run = promisify(execFile);
const form = new plugin.Form({
  install_python: plugin.Form.boolean().title("安装 Python 依赖").default(true),
  install_node: plugin.Form.boolean().title("安装 Node.js 依赖").default(true),
  timeout_ms: plugin.Form.integer().title("单项安装超时毫秒").min(10000).max(600000).default(180000),
});
const PYTHON = ["colorlog", "js2py", "pycryptodome", "sseclient", "fake_useragent", "urllib3==1.25.11", "redis"];
const NODE = ["moment", "axios@0.27.2", "request", "md5", "jsencrypt"];

async function install(command, args, label, timeout) {
  try {
    await run(command, args, { timeout, windowsHide: true });
    return `${label}：安装成功`;
  } catch (error) {
    return `${label}：安装失败（${String(error?.stderr || error?.message || error)
      .replace(/[\r\n]+/g, " ")
      .slice(0, 160)}）`;
  }
}
async function main() {
  if (!(await s.isAdmin())) return s.reply("仅管理员可执行依赖安装");
  const cfg = (await form.get()) || {},
    timeout = Number(cfg.timeout_ms) || 180000,
    out = [];
  await s.reply("开始安装依赖，请耐心等待");
  if (cfg.install_python !== false)
    for (const name of PYTHON) {
      const result = await install("python", ["-m", "pip", "install", name], `Python ${name}`, timeout);
      out.push(result);
      await s.reply(result);
    }
  if (cfg.install_node !== false)
    for (const name of NODE) {
      const result = await install("npm", ["install", name], `Node ${name}`, timeout);
      out.push(result);
      await s.reply(result);
    }
  return s.reply(`依赖安装结束：成功 ${out.filter((x) => x.includes("安装成功")).length}/${out.length}`);
}
main().catch((error) => s.reply(`依赖安装失败：${error.message}`));
