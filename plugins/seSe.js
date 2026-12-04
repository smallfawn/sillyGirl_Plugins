// [title: 涩涩]
// [name: seSe]
// [desc: jkapi 随机图片命令；默认禁用，与 Python 源保持一致]
// [author: Jray_P]
// [version: v1.1.0]
// [rule: ^我要(乃子|美女|黑丝|白丝|头像|壁纸)$]
// [status: false]
// [admin: false]
// [public: true]
// [priority: 0]
// [class: 娱乐]
// [icon: data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48bWV0YWRhdGE+SVNDIExpY2Vuc2UKCkNvcHlyaWdodCAoYykgMjAyNiBMdWNpZGUgSWNvbnMgYW5kIENvbnRyaWJ1dG9ycwoKUGVybWlzc2lvbiB0byB1c2UsIGNvcHksIG1vZGlmeSwgYW5kL29yIGRpc3RyaWJ1dGUgdGhpcyBzb2Z0d2FyZSBmb3IgYW55CnB1cnBvc2Ugd2l0aCBvciB3aXRob3V0IGZlZSBpcyBoZXJlYnkgZ3JhbnRlZCwgcHJvdmlkZWQgdGhhdCB0aGUgYWJvdmUKY29weXJpZ2h0IG5vdGljZSBhbmQgdGhpcyBwZXJtaXNzaW9uIG5vdGljZSBhcHBlYXIgaW4gYWxsIGNvcGllcy4KClRIRSBTT0ZUV0FSRSBJUyBQUk9WSURFRCAiQVMgSVMiIEFORCBUSEUgQVVUSE9SIERJU0NMQUlNUyBBTEwgV0FSUkFOVElFUwpXSVRIIFJFR0FSRCBUTyBUSElTIFNPRlRXQVJFIElOQ0xVRElORyBBTEwgSU1QTElFRCBXQVJSQU5USUVTIE9GCk1FUkNIQU5UQUJJTElUWSBBTkQgRklUTkVTUy4gSU4gTk8gRVZFTlQgU0hBTEwgVEhFIEFVVEhPUiBCRSBMSUFCTEUgRk9SCkFOWSBTUEVDSUFMLCBESVJFQ1QsIElORElSRUNULCBPUiBDT05TRVFVRU5USUFMIERBTUFHRVMgT1IgQU5ZIERBTUFHRVMKV0hBVFNPRVZFUiBSRVNVTFRJTkcgRlJPTSBMT1NTIE9GIFVTRSwgREFUQSBPUiBQUk9GSVRTLCBXSEVUSEVSIElOIEFOCkFDVElPTiBPRiBDT05UUkFDVCwgTkVHTElHRU5DRSBPUiBPVEhFUiBUT1JUSU9VUyBBQ1RJT04sIEFSSVNJTkcgT1VUIE9GCk9SIElOIENPTk5FQ1RJT04gV0lUSCBUSEUgVVNFIE9SIFBFUkZPUk1BTkNFIE9GIFRISVMgU09GVFdBUkUuPC9tZXRhZGF0YT48ZyBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2Utd2lkdGg9IjIiPjxwYXRoIGQ9Ik0xMiA4VjRIOCIvPjxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxMiIgeD0iNCIgeT0iOCIgcng9IjIiLz48cGF0aCBkPSJNMiAxNGgybTE2IDBoMm0tNy0xdjJtLTYtMnYyIi8+PC9nPjwvc3ZnPg==]
// [origin: backup/涩涩_v1.0.8_By.Jray_P.py]
// [depe: []]

const { plugin, sender: s, utils } = require("sillygirl");

const config = new plugin.Form({
  notify_admin: plugin.Form.boolean().title("触发后通知管理员").default(false),
  notify_text: plugin.Form.string().title("通知文案").default("触发了随机图片"),
});

const commands = {
  我要乃子: ["yo_cup", "9d02cd6e10c51f16ccc27cc164ac4b6d", "乃子"],
  我要美女: ["meinv_img", "5139167a391a2f282283bc8eb28fe6ab", "美女"],
  我要黑丝: ["heisi_img", "9f2132d1e1ace9d304afe3c4e999e0ad", "黑丝"],
  我要白丝: ["baisi_img", "efa4842cc08a1265d7fe54f5dd4f1f32", "白丝"],
  我要头像: ["avatar_woman", "", "头像"],
  我要壁纸: ["bing_img", "", "壁纸"],
};

async function main() {
  const content = String((await s.getMsg()) || "").trim();
  const item = commands[content];
  if (!item) return s.resume();
  const [type, key, feature] = item;
  const url = new URL(`https://jkapi.com/api/${type}`);
  if (key) url.searchParams.set("apiKey", key);
  try {
    const response = await fetch(url, { redirect: "follow", signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const cfg = await config.get();
    if (cfg.notify_admin)
      await s.pushAdmin(`${await s.getUserName()} ${cfg.notify_text || "触发了随机图片"} ${feature}`);
    return s.reply(utils.image(response.url));
  } catch (e) {
    return s.reply(`图片获取失败：${e.message}`);
  }
}

main();
