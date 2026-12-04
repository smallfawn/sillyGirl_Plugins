// [title: OPPO商城助手]
// [name: oppoShangChengZhuShou]
// [desc: OPPO商城手机号/NEWOPPOSID批量绑定、实时积分查询、会话失效检测、授权和青龙/呆呆面板同步。]
// [author: 8165799]
// [version: v1.7.0]
// [rule: raw ^OPPO商城(登录|登陆|上车|查询|管理|授权|清理|教程)$]
// [cron: 15 9 * * *]
// [status: true]
// [admin: false]
// [public: true]
// [priority: 55]
// [class: 工具类]
// [icon: data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48cGF0aCBmaWxsPSJjdXJyZW50Q29sb3IiIGQ9Ik0yLjg1IDEyLjc4NkMxLjYzOSAxMi43NzQuODU4IDEyLjIuODU4IDExLjMyMXMuNzgxLTEuNDUyIDEuOTktMS40NjVjMS4yMS4wMTMgMS45OTIuNTg4IDEuOTkyIDEuNDY1cy0uNzgyIDEuNDUzLTEuOTkgMS40NjVtLjAzNC0zLjYzOGgtLjA3M0MxLjE1NiA5LjE3NSAwIDEwLjA2OCAwIDExLjMyczEuMTU2IDIuMTQ3IDIuODExIDIuMTc0aC4wNzNjMS42NTUtLjAyNyAyLjgxMS0uOTIxIDIuODExLTIuMTc0UzQuNTQgOS4xNzUgMi44ODUgOS4xNDh6bTE4LjI3IDMuNjM4Yy0xLjIxLS4wMTItMS45OTItLjU4Ny0xLjk5Mi0xLjQ2NXMuNzgyLTEuNDUyIDEuOTkxLTEuNDY1YzEuMjEuMDEzIDEuOTkxLjU4OCAxLjk5MSAxLjQ2NXMtLjc4MSAxLjQ1My0xLjk5IDEuNDY1bS4wMzUtMy42MzhoLS4wNzNjLTEuNjU1LjAyNy0yLjgxMS45Mi0yLjgxMSAyLjE3M3MxLjE1NiAyLjE0NyAyLjgxIDIuMTc0aC4wNzRDMjIuODQ0IDEzLjQ2OCAyNCAxMi41NzQgMjQgMTEuMzJzLTEuMTU2LTIuMTQ2LTIuODExLTIuMTczem0tNi4xMjYgMy42MzhjLTEuMjEtLjAxMi0xLjk5LS41ODctMS45OS0xLjQ2NXMuNzgtMS40NTIgMS45OS0xLjQ2NWMxLjIxLjAxMyAxLjk5MS41ODggMS45OTEgMS40NjVzLS43ODEgMS40NTMtMS45OSAxLjQ2NXptLjAzNi0zLjYzOGgtLjA3M2MtLjc4OS4wMTMtMS40NjQuMjIyLTEuOTU1LjU3NHYtLjM3aC0uODU3djUuNWguODU3di0xLjkzMWMuNDkuMzUxIDEuMTY2LjU2IDEuOTU0LjU3NGguMDc0YzEuNjU1LS4wMjcgMi44MS0uOTIxIDIuODEtMi4xNzRzLTEuMTU1LTIuMTQ2LTIuODEtMi4xNzNtLTYuMTQ0IDMuNjM4Yy0xLjIxLS4wMTItMS45OS0uNTg3LTEuOTktMS40NjVzLjc4LTEuNDUyIDEuOTktMS40NjVjMS4yMS4wMTMgMS45OTEuNTg4IDEuOTkxIDEuNDY1cy0uNzgxIDEuNDUzLTEuOTkgMS40NjV6bS4wMzctMy42MzhIOC45MmMtLjc4OS4wMTMtMS40NjQuMjIyLTEuOTU1LjU3NHYtLjM3aC0uODU2djUuNWguODU2di0xLjkzMWMuNDkxLjM1MSAxLjE2Ni41NiAxLjk1NS41NzRoLjA3M2MxLjY1NS0uMDI3IDIuODExLS45MjEgMi44MTEtMi4xNzRzLTEuMTU2LTIuMTQ2LTIuODEtMi4xNzN6Ii8+PC9zdmc+]
// [origin: backup/oppo商城_v1.7_By.8165799.py]
// [depe: ["./mrconliAccountRuntime.js"]]

const { sender: s } = require("sillygirl");
const { createAccountRuntime } = require("./mrconliAccountRuntime");
const URL = "https://store.oppo.com/api/mobile/account/user/credits";
function headers(token) {
  return {
    host: "store.oppo.com",
    connection: "keep-alive",
    "source-type": "501",
    "client-type": "1",
    accept: "application/json, text/plain, */*",
    xweb_xhr: "1",
    "user-agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/122.0.0.0 Safari/537.36 MicroMessenger/7.0.20 MiniProgramEnv/Windows",
    "content-type": "application/x-www-form-urlencoded",
    referer: "https://store.oppo.com/cn/m/task/center/index?clearance=1",
    "accept-language": "zh-CN,zh;q=0.9",
    cookie: `NEWOPPOSID=${token}`,
  };
}
async function credits(ctx, token) {
  const d = await ctx.requestJson(URL, { headers: headers(token) });
  if (Number(d?.code) !== 0) throw new Error(d?.msg || "积分查询失败");
  return d?.data?.credits ?? 0;
}
const rt = createAccountRuntime({
  title: "OPPO商城",
  shortName: "OPPO商城",
  prefix: "dd_oppo",
  defaultEnvName: "OPPOCK",
  orderPrefix: "OPPO",
  requireAuthForQuery: true,
  async login(ctx) {
    const input = await ctx.prompt(ctx.sender, "格式：手机号#NEWOPPOSID[#备注]，支持批量", 120000);
    if (input === null) return [];
    const rows = [];
    for (const line of input.split(/\r?\n/).filter(Boolean))
      try {
        const p = line.trim().split("#"),
          phone = p.shift(),
          token = p.shift(),
          remark = p.join("#") || phone;
        if (!/^1[3-9]\d{9}$/.test(phone) || !token) throw new Error("格式错误");
        await credits(ctx, token);
        rows.push({ account: phone, token, remark });
      } catch (e) {
        await ctx.sender.reply(`OPPO登录失败：${e?.message || e}`);
      }
    return rows;
  },
  async query(ctx, item) {
    return `📱 手机：${ctx.mask(item.account)}\n💰 当前积分：${await credits(ctx, item.token)}\n🔐 NEWOPPOSID：有效`;
  },
  async cronCheck(ctx, item) {
    try {
      return `会话有效，当前积分${await credits(ctx, item.token)}`;
    } catch (e) {
      return `NEWOPPOSID失效：${e?.message || e}`;
    }
  },
  envValue(_ctx, item) {
    return `${item.account}#${item.token}`;
  },
  tutorial:
    "=====OPPO商城教程=====\n抓包 store.oppo.com，从 Cookie 中取得 NEWOPPOSID\n格式：手机号#Token#备注，备注可省略，支持批量\n实时查询商城积分，并同步至青龙/呆呆面板\n指令：OPPO商城登录、查询、管理、授权、清理、教程\n==================",
});
rt.main().catch(async (e) => s.reply(`OPPO商城执行失败：${e?.message || e}`));
