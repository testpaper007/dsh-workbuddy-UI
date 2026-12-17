# WorkBuddy 免费模型限流提醒

这是从原 `@sixzjd/dsh-workbuddy-connect` 复制出来的独立插件 `@local/dsh-workbuddy-guard`（界面名 **WorkBuddy 限流提醒**，版本 0.3.18）。原插件的账号、设置、模型选择都保留不动；副本有自己的数据目录和 provider，因此不会和原插件抢账号或挤掉当前对话使用的模型。

## 怎么用

1. 在 DSH 左侧栏点 **WorkBuddy 限流提醒**（原 **WorkBuddy** 仍在）。
2. 面板「免费模型生效时间」在账号下方：
   - **自动**：用副本的免费模型（如 DeepSeek-V4.1-Flash，0.00×）被上游限流时，只要报错里带有恢复时间（`reset at 2026-12-18 00:26:23 UTC+8`、`"resetAt":1797524783`、ISO 时间等），会自动识别并把时间挂到该账号上。记录按副本自己的 provider 存放，不依赖其它对话。
   - **手动**：把报错整段粘贴到输入框，或直接输入 `2026-12-18 00:26:23`，再点 **记为当前账号生效时间**。
   - 生效后，账号下拉框会显示 `账号名 · 12-18 00:26 恢复`，下面会列出恢复时刻、剩余时间、来源（自动识别/手动设置），旁边有 **清除**。
3. 这是**提醒**，不是拦截：到时间前不会禁止你发请求；时间到了记录会自动过期消失。过期时间按本机时区（UTC+8）解释。

## 设计上的取舍

- 原插件 `@sixzjd/dsh-workbuddy-connect` 仍是默认模型 `workbuddy-global / deepseek-v4.1-flash-sg` 的来源，未被停用。
- 副本的 provider id 是 `workbuddy-guard-global` / `workbuddy-guard-cn`，数据目录是 `<profile>/.dsh-workbuddy-guard`，路由是 `/plugins/dsh-workbuddy-guard/*`。
- 为了让常用的原 WorkBuddy 面板也看得到限流时间，副本在保存/自动识别/清除时会尽力把同样的只读提醒镜像到原插件的 `state/rate-limits.json`（原插件只展示，不据此拦截请求）。镜像失败不影响副本自己的记录。

## 文件

- `lib/` — 宿主端代码（账号、认证、上游请求、限流时间解析与冷却记录等）。
- `client.js` — 面板界面。
- `locale/` — 中英文文案；`assets/` — 插件图标。
- `package.json`、`cordis.patch.yml` — 插件清单与 DSH 补丁配置。

安装位置：DSH profile 的 `node_modules\@local\dsh-workbuddy-guard`（指向本目录的目录链接），并在该 profile 的 `package.json` 注册。停用/启用副本可在 DSH「插件」里操作。