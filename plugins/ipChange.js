// [title: IP变动通知]
// [name: ipChange]
// [desc: 查询公网 IP，并在定时检查发现变化时通知管理员]
// [author: smallfawn]
// [version: v1.1.1]
// [rule: ^(IP|IP查询|ip)$]
// [cron: */5 * * * *]
// [status: true]
// [admin: true]
// [public: true]
// [priority: 0]
// [class: 工具]
// [icon: data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0Ij48bWV0YWRhdGE+SVNDIExpY2Vuc2UKCkNvcHlyaWdodCAoYykgMjAyNiBMdWNpZGUgSWNvbnMgYW5kIENvbnRyaWJ1dG9ycwoKUGVybWlzc2lvbiB0byB1c2UsIGNvcHksIG1vZGlmeSwgYW5kL29yIGRpc3RyaWJ1dGUgdGhpcyBzb2Z0d2FyZSBmb3IgYW55CnB1cnBvc2Ugd2l0aCBvciB3aXRob3V0IGZlZSBpcyBoZXJlYnkgZ3JhbnRlZCwgcHJvdmlkZWQgdGhhdCB0aGUgYWJvdmUKY29weXJpZ2h0IG5vdGljZSBhbmQgdGhpcyBwZXJtaXNzaW9uIG5vdGljZSBhcHBlYXIgaW4gYWxsIGNvcGllcy4KClRIRSBTT0ZUV0FSRSBJUyBQUk9WSURFRCAiQVMgSVMiIEFORCBUSEUgQVVUSE9SIERJU0NMQUlNUyBBTEwgV0FSUkFOVElFUwpXSVRIIFJFR0FSRCBUTyBUSElTIFNPRlRXQVJFIElOQ0xVRElORyBBTEwgSU1QTElFRCBXQVJSQU5USUVTIE9GCk1FUkNIQU5UQUJJTElUWSBBTkQgRklUTkVTUy4gSU4gTk8gRVZFTlQgU0hBTEwgVEhFIEFVVEhPUiBCRSBMSUFCTEUgRk9SCkFOWSBTUEVDSUFMLCBESVJFQ1QsIElORElSRUNULCBPUiBDT05TRVFVRU5USUFMIERBTUFHRVMgT1IgQU5ZIERBTUFHRVMKV0hBVFNPRVZFUiBSRVNVTFRJTkcgRlJPTSBMT1NTIE9GIFVTRSwgREFUQSBPUiBQUk9GSVRTLCBXSEVUSEVSIElOIEFOCkFDVElPTiBPRiBDT05UUkFDVCwgTkVHTElHRU5DRSBPUiBPVEhFUiBUT1JUSU9VUyBBQ1RJT04sIEFSSVNJTkcgT1VUIE9GCk9SIElOIENPTk5FQ1RJT04gV0lUSCBUSEUgVVNFIE9SIFBFUkZPUk1BTkNFIE9GIFRISVMgU09GVFdBUkUuPC9tZXRhZGF0YT48ZyBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBzdHJva2Utd2lkdGg9IjIiPjxyZWN0IHdpZHRoPSI2IiBoZWlnaHQ9IjYiIHg9IjE2IiB5PSIxNiIgcng9IjEiLz48cmVjdCB3aWR0aD0iNiIgaGVpZ2h0PSI2IiB4PSIyIiB5PSIxNiIgcng9IjEiLz48cmVjdCB3aWR0aD0iNiIgaGVpZ2h0PSI2IiB4PSI5IiB5PSIyIiByeD0iMSIvPjxwYXRoIGQ9Ik01IDE2di0zYTEgMSAwIDAgMSAxLTFoMTJhMSAxIDAgMCAxIDEgMXYzbS03LTRWOCIvPjwvZz48L3N2Zz4=]
// [origin: smallfawn/Bncr_Plugins]
// [depe: []]

const { sender: s, Bucket, plugin } = require("sillygirl");

const config = new plugin.Form({
  endpoint: plugin.Form.string().title("公网 IP 接口").default("https://api64.ipify.org"),
});
const store = new Bucket("ipChange");

async function getIP(endpoint) {
  const response = await fetch(endpoint, { signal: AbortSignal.timeout(10000) });
  if (!response.ok) throw new Error(`IP 接口 HTTP ${response.status}`);
  const ip = (await response.text()).trim();
  if (!ip) throw new Error("IP 接口返回为空");
  return ip;
}

async function main() {
  const { endpoint } = await config.get();
  const ip = await getIP(endpoint || "https://api64.ipify.org");
  const oldIP = await store.get("last_ip", "");
  const changed = Boolean(oldIP && oldIP !== ip);
  if (oldIP !== ip) await store.set("last_ip", ip);

  const command = String(await s.getMsg().catch(() => "")).trim();
  if (command) {
    await s.reply(changed ? `IP 已变动：${oldIP} -> ${ip}` : `当前 IP：${ip}`);
  } else if (changed) {
    await s.pushAdmin(`IP 已变动：${oldIP} -> ${ip}`);
  }
}

main().catch((error) => s.reply(`IP 查询失败：${error.message}`));
