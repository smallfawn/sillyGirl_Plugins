// [title: app_武义]
// [name: appWuYi]
// [desc: 掌上武义账号登录、金华学习阅读、点赞分享、抽奖滑块、积分查询、账号管理、收费续期、代理与青龙同步。]
// [author: 601712460]
// [version: v1.0.0]
// [rule: raw ^武义(登陆|登录|签到|管理|超管|配置)$|^wyfk$]
// [cron: 12 7 * * *]
// [status: true]
// [admin: false]
// [public: true]
// [priority: 0]
// [class: 工具类]
// [icon: data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48bWV0YWRhdGE+SVNDIExpY2Vuc2UKCkNvcHlyaWdodCAoYykgMjAyNiBMdWNpZGUgSWNvbnMgYW5kIENvbnRyaWJ1dG9ycwoKUGVybWlzc2lvbiB0byB1c2UsIGNvcHksIG1vZGlmeSwgYW5kL29yIGRpc3RyaWJ1dGUgdGhpcyBzb2Z0d2FyZSBmb3IgYW55CnB1cnBvc2Ugd2l0aCBvciB3aXRob3V0IGZlZSBpcyBoZXJlYnkgZ3JhbnRlZCwgcHJvdmlkZWQgdGhhdCB0aGUgYWJvdmUKY29weXJpZ2h0IG5vdGljZSBhbmQgdGhpcyBwZXJtaXNzaW9uIG5vdGljZSBhcHBlYXIgaW4gYWxsIGNvcGllcy4KClRIRSBTT0ZUV0FSRSBJUyBQUk9WSURFRCAiQVMgSVMiIEFORCBUSEUgQVVUSE9SIERJU0NMQUlNUyBBTEwgV0FSUkFOVElFUwpXSVRIIFJFR0FSRCBUTyBUSElTIFNPRlRXQVJFIElOQ0xVRElORyBBTEwgSU1QTElFRCBXQVJSQU5USUVTIE9GCk1FUkNIQU5UQUJJTElUWSBBTkQgRklUTkVTUy4gSU4gTk8gRVZFTlQgU0hBTEwgVEhFIEFVVEhPUiBCRSBMSUFCTEUgRk9SCkFOWSBTUEVDSUFMLCBESVJFQ1QsIElORElSRUNULCBPUiBDT05TRVFVRU5USUFMIERBTUFHRVMgT1IgQU5ZIERBTUFHRVMKV0hBVFNPRVZFUiBSRVNVTFRJTkcgRlJPTSBMT1NTIE9GIFVTRSwgREFUQSBPUiBQUk9GSVRTLCBXSEVUSEVSIElOIEFOCkFDVElPTiBPRiBDT05UUkFDVCwgTkVHTElHRU5DRSBPUiBPVEhFUiBUT1JUSU9VUyBBQ1RJT04sIEFSSVNJTkcgT1VUIE9GCk9SIElOIENPTk5FQ1RJT04gV0lUSCBUSEUgVVNFIE9SIFBFUkZPUk1BTkNFIE9GIFRISVMgU09GVFdBUkUuPC9tZXRhZGF0YT48ZyBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2Utd2lkdGg9IjIiPjxwYXRoIGQ9Ik0xMiA2LjUyOFYzYTEgMSAwIDAgMSAxLTEiLz48cGF0aCBkPSJNMTguMjM3IDIxQTE1IDE1IDAgMCAwIDIyIDExYTYgNiAwIDAgMC0xMC00LjQ3MkE2IDYgMCAwIDAgMiAxMWExNS4xIDE1LjEgMCAwIDAgMy43NjMgMTBhMyAzIDAgMCAwIDMuNjQ4LjY0OGE1LjUgNS41IDAgMCAxIDUuMTc4IDBBMyAzIDAgMCAwIDE4LjIzNyAyMSIvPjwvZz48L3N2Zz4=]
// [origin: backup/app_武义_v0_By.601712460.py]
// [depe: ["./tmuyunJinhuaRuntime.js"]]

const { sender: s } = require("sillygirl");
const { createRuntime } = require("./tmuyunJinhuaRuntime");

const runtime = createRuntime({
  name: "武义",
  prefix: "vhook_zhangshangwuyi_",
  defaultEnvName: "ZS_WUYI",
  tenantId: "73",
  clientId: "10024",
  jinhuaAppId: "vKmnytOp9GrPa7kLbWTx",
  jinhuaKey: "35c782a2",
  configChannelId: "657a5b3d79f6be03b8fd7fb1",
  configSize: 20,
  configMode: "column",
  taskChannelId: "6423f0a579f6be58d033d816",
  taskSize: 20,
  visitStudyArticles: true,
  localServiceTask: true,
  prizeMode: "legacy",
  adminRunCommand: "wyfk",
  jinhuaUa:
    "Mozilla/5.0 (Linux; Android 11; wv) AppleWebKit/537.36 Chrome/94.0.4606.85 Mobile Safari/537.36;xsb_wuyi;xsb_wuyi;3.1.0;native_app;6.6.1",
});

runtime.main().catch(async (error) => s.reply(`武义执行失败：${error?.message || error}`));
