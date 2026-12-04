// [title: 王者战力查询]
// [name: wangZheZhanLiChaXun]
// [desc: 查询王者荣耀英雄最低战力地区]
// [author: sillyGirl]
// [version: v2.0.0]
// [rule: ^战力查询$]
// [status: true]
// [admin: false]
// [public: true]
// [priority: 0]
// [class: 娱乐]
// [icon: data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48bWV0YWRhdGE+SVNDIExpY2Vuc2UKCkNvcHlyaWdodCAoYykgMjAyNiBMdWNpZGUgSWNvbnMgYW5kIENvbnRyaWJ1dG9ycwoKUGVybWlzc2lvbiB0byB1c2UsIGNvcHksIG1vZGlmeSwgYW5kL29yIGRpc3RyaWJ1dGUgdGhpcyBzb2Z0d2FyZSBmb3IgYW55CnB1cnBvc2Ugd2l0aCBvciB3aXRob3V0IGZlZSBpcyBoZXJlYnkgZ3JhbnRlZCwgcHJvdmlkZWQgdGhhdCB0aGUgYWJvdmUKY29weXJpZ2h0IG5vdGljZSBhbmQgdGhpcyBwZXJtaXNzaW9uIG5vdGljZSBhcHBlYXIgaW4gYWxsIGNvcGllcy4KClRIRSBTT0ZUV0FSRSBJUyBQUk9WSURFRCAiQVMgSVMiIEFORCBUSEUgQVVUSE9SIERJU0NMQUlNUyBBTEwgV0FSUkFOVElFUwpXSVRIIFJFR0FSRCBUTyBUSElTIFNPRlRXQVJFIElOQ0xVRElORyBBTEwgSU1QTElFRCBXQVJSQU5USUVTIE9GCk1FUkNIQU5UQUJJTElUWSBBTkQgRklUTkVTUy4gSU4gTk8gRVZFTlQgU0hBTEwgVEhFIEFVVEhPUiBCRSBMSUFCTEUgRk9SCkFOWSBTUEVDSUFMLCBESVJFQ1QsIElORElSRUNULCBPUiBDT05TRVFVRU5USUFMIERBTUFHRVMgT1IgQU5ZIERBTUFHRVMKV0hBVFNPRVZFUiBSRVNVTFRJTkcgRlJPTSBMT1NTIE9GIFVTRSwgREFUQSBPUiBQUk9GSVRTLCBXSEVUSEVSIElOIEFOCkFDVElPTiBPRiBDT05UUkFDVCwgTkVHTElHRU5DRSBPUiBPVEhFUiBUT1JUSU9VUyBBQ1RJT04sIEFSSVNJTkcgT1VUIE9GCk9SIElOIENPTk5FQ1RJT04gV0lUSCBUSEUgVVNFIE9SIFBFUkZPUk1BTkNFIE9GIFRISVMgU09GVFdBUkUuPC9tZXRhZGF0YT48ZyBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2Utd2lkdGg9IjIiPjxwYXRoIGQ9Ik0xMiA4VjRIOCIvPjxyZWN0IHdpZHRoPSIxNiIgaGVpZ2h0PSIxMiIgeD0iNCIgeT0iOCIgcng9IjIiLz48cGF0aCBkPSJNMiAxNGgybTE2IDBoMm0tNy0xdjJtLTYtMnYyIi8+PC9nPjwvc3ZnPg==]
// [origin: backup/王者战力查询_v1.1.0_By.yuhualhh.py]
// [depe: []]

const { plugin, sender: s } = require("sillygirl");

const config = new plugin.Form({
  api_url: plugin.Form.string().title("查询接口").default("https://api.key5.site/API/king/new/index.php"),
  api_key: plugin.Form.string()
    .title("接口 Key")
    .default("50e7099a396e7cefcba6a5f1170f01a152334cd1bb36610d916c31cc1abb5819"),
  default_platform: plugin.Form.string().title("默认平台").default("ios_wx"),
});

async function main() {
  const cfg = (await config.get()) || {};
  s.reply("请发送：英雄名 平台；平台可选 qq、wx、ios_qq、ios_wx，省略时使用默认平台。");
  return s.listen({
    rules: ["raw ^([^\\s]+)(?:\\s+(qq|wx|ios_qq|ios_wx))?$"],
    timeout: 60000,
    user_id: await s.getUserId(),
    chat_id: await s.getChatId(),
    handle: (next) => lookup(next, cfg),
  });
}

async function lookup(next, cfg) {
  try {
    const hero = String((await next.param(1)) || "").trim();
    const type = String((await next.param(2)) || cfg.default_platform || "ios_wx").trim();
    if (!hero) throw new Error("英雄名为空");
    if (!/^(qq|wx|ios_qq|ios_wx)$/.test(type)) throw new Error("平台参数错误");
    const url = new URL(String(cfg.api_url || "https://api.key5.site/API/king/new/index.php"));
    const platformType = { qq: "0", wx: "1", ios_qq: "2", ios_wx: "3" }[type];
    url.search = new URLSearchParams({
      apikey: String(cfg.api_key || ""),
      heroName: hero,
      type: platformType,
      areaType: "1",
    });
    const response = await fetch(url, { headers: { accept: "application/json" } });
    const data = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    if (data?.code !== undefined && Number(data.code) !== 200 && Number(data.code) !== 0)
      throw new Error(data.msg || `接口状态 ${data.code}`);
    const result = typeof data?.data === "string" ? data.data : JSON.stringify(data?.data ?? data, null, 2);
    return next.reply(`${hero}（${type}）\n${result.slice(0, 1800)}\n数据：夏柔 API / 墨白 API`);
  } catch (error) {
    return next.reply(`战力查询失败：${message(error)}`);
  }
}

function message(error) {
  return String(error?.message || error)
    .replace(/[\r\n]+/g, " ")
    .slice(0, 300);
}

main();
