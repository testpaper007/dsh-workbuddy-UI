window.__ModuleLoader__.load({
  id: "@local/dsh-workbuddy-guard",
  factory: (require) => {
    const React = require("react");
    const h = React.createElement;
    window.__WB_ERR__ = window.__WB_ERR__ || [];
    const note = (where, error) => {
      try {
        window.__WB_ERR__.push(where + ": " + String((error && error.stack) || error));
      } catch {}
    };

    /** Host routes (literal here and in the host half: the two bundles build independently). */
    const BASE = "/plugins/dsh-workbuddy-guard";
    const STATUS_PATH = `${BASE}/status`;
    const LOGIN_PATH = `${BASE}/login`;
    const MODELS_PATH = `${BASE}/models`;
    const AUTH_PATH = `${BASE}/auth`;
    const ACCOUNTS_PATH = `${BASE}/accounts`;
    const CHECKIN_PATH = `${BASE}/checkin`;
const COOLDOWN_PATH = `${BASE}/cooldown`;

    const zh = {
      title: "WorkBuddy",
      subtitle: "接入 WorkBuddy 模型（国际版 / 国内版）。",
      signIn: "登录 WorkBuddy",
      importDesktop: "从桌面 App 导入",
      signInHint: "点击后在新标签页打开 WorkBuddy 授权页，完成登录后回到这里。",
      waiting: "等待授权中…",
      slowLogin: "等待较久？如果授权页只显示一串 JSON，请点“打开授权页面”重新打开同一链接，或重新登录。",
      diagnostic: "诊断",
      polls: "次轮询",
      openLogin: "打开授权页面",
      signedIn: "已登录",
      signedOut: "未登录",
      nickname: "账号",
      expires: "访问令牌有效期",
      domain: "域",
      catalog: "模型目录",
      catalogLive: "实时列表",
      catalogSaved: "上次保存的列表",
      catalogFallback: "内置列表",
      catalogUpdated: "更新于",
      catalogError: "最近刷新失败：",
      refresh: "刷新目录",
      refreshing: "刷新中…",
      models: "模型开关",
      search: "搜索模型 / ID",
      enableAll: "全部开启",
      disableAll: "全部关闭",
      freeTag: "免费",
      paidTag: "需积分",
      modelCount: "个模型",
      accounts: "当前账号",
      removeCurrent: "删除当前",
      clearAll: "清除全部",
      checkIn: "每日签到",
      checkInOn: "自动签到",
      checkInHint: "每天自动为每个账号领取 Buddy 加油站积分",
      checkInTime: "签到时间（UTC+8）",
      checkInNow: "立即签到",
      checkInLogs: "签到日志",
      checkInClear: "清空日志",
      checkInEmpty: "还没有签到记录",
      checkInClaimed: (n) => `已领取 ${n} 积分`,
      checkInAlready: "今天已领取",
      checkInNoCampaign: "当前没有签到活动",
      checkInBefore: "活动窗口尚未开启",
      checkInError: "签到失败",
      removeAccount: "移除",
      accountExpired: "已过期",
      accountActive: "当前",
      accountsCurrent: "当前账号",
      addAccount: "添加账号",
      addAccountHint: "添加新账号，当前帐号会被保留",
      accountSwitched: "已切换账号",
      accountRemoved: "已移除账号",
      removeConfirm: "移除这个账号？它的登录信息会从本机删除。",
      rateTag: "倍率",
      ctxTag: "上下文",
      imgTag: "图片",
      effortTag: "推理",
      maxWindow: "使用上游声明的最大上下文窗口",
      maxWindowHint: "关闭时按上游的默认窗口发送请求（300K），开启时按最大窗口（1M）",
      credits: "额度",
      creditsNone: "暂无额度信息",
      creditsRemain: "剩余",
      creditsRemaining: "剩余",
      creditsUnlimited: "不限",
      creditsEnd: "到期",
      creditsError: "额度读取失败：",
      identity: "客户端身份",
      errorLoad: "无法读取连接器状态",
      retry: "重试",
      failed: "操作失败",
      signedOutHint: "登录后才会出现模型分组。",
      issues: {
        directory: "服务商设置注册失败，已加载的模型仍可使用。",
        registration: "模型注册失败，请重启 DSH 并检查连接器版本。",
        loopback: "本地连接服务启动失败，请重启 DSH。",
        upstream: "最近一次模型请求失败，请查看对话中的错误提示。",
        status: "暂时无法读取此区域的状态，请重试。",
      },
      sessionStale: "登录已失效，请重新登录或从桌面 App 导入。",
      accountRestricted: "上游已限制这个账号（不是凭据问题，重新登录或重新导入都无效）。只有申诉才能解除：在 WorkBuddy 里提交反馈。",
      tabGlobal: "国际版",
      tabCN: "国内版",
    };
    const en = {
      title: "WorkBuddy",
      subtitle: "WorkBuddy models (Global / CN) in DSH.",
      signIn: "Sign in to WorkBuddy",
      importDesktop: "Import from the desktop app",
      signInHint: "Opens the WorkBuddy authorization page in a new tab; come back here when it is done.",
      waiting: "waiting for authorization…",
      slowLogin: "Taking a while? If the authorization page only shows raw JSON, open the same link again below or sign in again.",
      diagnostic: "Diagnostic",
      polls: "polls",
      openLogin: "Open the authorization page",
      signedIn: "Signed in",
      signedOut: "Signed out",
      nickname: "Account",
      expires: "Access token expires",
      domain: "Domain",
      catalog: "Model catalog",
      catalogLive: "live list",
      catalogSaved: "saved list",
      catalogFallback: "built-in list",
      catalogUpdated: "updated",
      catalogError: "last refresh failed: ",
      refresh: "Refresh catalog",
      refreshing: "Refreshing…",
      models: "Model toggles",
      search: "search models / id",
      enableAll: "Enable all",
      disableAll: "Disable all",
      freeTag: "free",
      paidTag: "uses credits",
      modelCount: "models",
      accounts: "Current account",
      removeCurrent: "Delete current",
      clearAll: "Clear all",
      checkIn: "Daily check-in",
      checkInOn: "Auto check-in",
      checkInHint: "Claim the Buddy 加油站 credits for every account each day",
      checkInTime: "Check-in time (UTC+8)",
      checkInNow: "Check in now",
      checkInLogs: "Check-in log",
      checkInClear: "Clear log",
      checkInEmpty: "No check-ins recorded yet",
      checkInClaimed: (n) => `Claimed ${n} credits`,
      checkInAlready: "Already claimed today",
      checkInNoCampaign: "No active campaign",
      checkInBefore: "Window not open yet",
      checkInError: "Check-in failed",
      removeAccount: "Remove",
      accountExpired: "expired",
      accountActive: "active",
      accountsCurrent: "Active account",
      addAccount: "Add account",
      addAccountHint: "Add another account; the current one is kept.",
      accountSwitched: "Account switched",
      accountRemoved: "Account removed",
      removeConfirm: "Remove this account? Its sign-in will be deleted from this machine.",
      rateTag: "rate",
      ctxTag: "ctx",
      imgTag: "image",
      effortTag: "reasoning",
      maxWindow: "Use the upstream's maximum context window",
      maxWindowHint: "Off sends the upstream's default window (300K); on sends the largest one (1M)",
      credits: "Quota",
      creditsNone: "No quota information yet",
      creditsRemain: "remaining",
      creditsRemaining: "remaining",
      creditsUnlimited: "unlimited",
      creditsEnd: "expires",
      creditsError: "Could not read the quota: ",
      identity: "client identity",
      errorLoad: "Cannot read connector status",
      retry: "Retry",
      failed: "Action failed",
      signedOutHint: "The model group appears after you sign in.",
      issues: {
        directory: "Provider settings could not be registered. Loaded models are still available.",
        registration: "Model registration failed. Restart DSH and check the connector version.",
        loopback: "The local connection failed to start. Restart DSH.",
        upstream: "The last model request failed. See the conversation for details.",
        status: "Could not read this region’s status. Try again.",
      },
      sessionStale: "Your session has expired. Sign in again or import from the desktop app.",
      accountRestricted: "The upstream has restricted this account — this is not a credential problem, so signing in or importing again will not help. Only an appeal lifts it: submit feedback in WorkBuddy.",
      tabGlobal: "Global",
      tabCN: "China",
    };
    const L = typeof navigator !== "undefined" && /^zh/i.test(navigator.language || "") ? zh : en;

    const css = `
      .wb-card{border:.5px solid var(--dsw-alias-border-l2,#dedee3);border-radius:var(--dsw-radius-panel,12px);background:var(--dsw-alias-bg-layer-1,#fff);overflow:hidden}
      .wb-head{display:flex;align-items:center;gap:10px;width:100%;padding:14px 16px;border:0;background:transparent;color:inherit;font:inherit;text-align:left;cursor:pointer}
      .wb-head:hover{background:var(--dsw-alias-interactive-bg-hover,#f1f1f3)}
      .wb-title{font-size:14px;font-weight:600}
      .wb-sub{color:var(--dsw-alias-label-secondary,#74747c);font-size:12px;margin-top:2px}
      .wb-chev{margin-left:auto;color:var(--dsw-alias-label-tertiary,#9a9aa3);transition:transform .15s}
      .wb-chev.wb-open{transform:rotate(90deg)}
      .wb-tabs{display:flex;gap:4px;padding:3px;border-radius:var(--dsw-radius-md,8px);background:var(--dsw-alias-bg-layer-2,#f1f1f3);width:fit-content}
      .wb-tab{display:flex;align-items:center;gap:6px;height:28px;padding:0 12px;border:0;border-radius:6px;background:transparent;color:var(--dsw-alias-label-secondary,#74747c);font:inherit;font-size:13px;cursor:pointer}
      .wb-tab:hover{color:var(--dsw-alias-label-primary,#25252a)}
      .wb-tab[aria-selected="true"]{background:var(--dsw-alias-bg-layer-1,#fff);color:var(--dsw-alias-label-primary,#25252a);box-shadow:0 .5px 2px rgba(0,0,0,.08)}
      .wb-dot{width:7px;height:7px;border-radius:99px;background:var(--dsw-alias-label-tertiary,#9a9aa3);flex:none}
      .wb-dot.wb-dot-on{background:var(--dsw-alias-state-success-primary,#2f9e44)}
      .wb-dot.wb-dot-load{background:var(--dsw-alias-state-warning-primary,#d98416)}
      .wb-body{padding:2px 16px 16px;display:flex;flex-direction:column;gap:14px}
      .wb-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
      /* The account toolbar has to stay on ONE line: with flex-wrap the three
         actions slid onto a second line under the dropdown, so the row read as
         two unrelated groups. */
      .wb-row.wb-row-nowrap{flex-wrap:nowrap;min-width:0}
      .wb-row-nowrap .wb-account-label{flex:none}
      .wb-row-nowrap .wb-dd{flex:0 1 auto;min-width:120px;max-width:280px}
      .wb-row-nowrap .wb-row-actions{flex:none;white-space:nowrap}
      .wb-row-actions{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-left:auto}
      .wb-label{font-size:12px;font-weight:600;color:var(--dsw-alias-label-secondary,#74747c)}
      .wb-badge{font-size:11px;padding:2px 8px;border-radius:99px;border:.5px solid var(--dsw-alias-border-l2,#dedee3);color:var(--dsw-alias-label-secondary,#74747c);white-space:nowrap}
      .wb-badge.wb-good{color:var(--dsw-alias-state-business-primary,#4176e6);border-color:currentColor}
      .wb-badge.wb-free{color:var(--dsw-alias-state-success-primary,#2f9e44);border-color:currentColor}
      /* An upstream-declared label (limit-time free, night discount) is
         information, so it stays quiet rather than warning-coloured. */
      .wb-badge.wb-upstream{color:var(--dsw-alias-state-business-primary,#4176e6);border-color:currentColor}
      .wb-input,.wb-button{height:30px;padding:0 10px;color:var(--dsw-alias-label-primary,#25252a);background:var(--dsw-alias-bg-layer-1,#fff);border:.5px solid var(--dsw-alias-border-l4,#d4d6db);border-radius:var(--dsw-radius-md,8px);font:inherit;font-size:13px}
      .wb-input{flex:1;min-width:160px}
      .wb-button{cursor:pointer;white-space:nowrap}
      .wb-button:hover{background:var(--dsw-alias-interactive-bg-hover,#f1f1f3)}
      .wb-button:disabled{opacity:.5;cursor:default}
      .wb-button.wb-primary{background:var(--dsw-alias-state-business-primary,#4176e6);border-color:transparent;color:#fff}
      .wb-button.wb-primary:hover{filter:brightness(1.05)}
      .wb-note{font-size:11px;color:var(--dsw-alias-label-tertiary,#9a9aa3);line-height:1.5}
      .wb-error{font-size:12px;color:var(--dsw-alias-state-error-primary,#bd4747)}
      .wb-models{display:flex;flex-direction:column;gap:2px;max-height:280px;overflow:auto;border:.5px solid var(--dsw-alias-border-l2,#dedee3);border-radius:var(--dsw-radius-md,8px);padding:6px}
      .wb-model{display:flex;align-items:center;gap:8px;padding:5px 8px;border-radius:6px;font-size:13px;flex-wrap:nowrap;min-width:0}
      .wb-model:hover{background:var(--dsw-alias-interactive-bg-hover,#f1f1f3)}
      .wb-model input{accent-color:var(--dsw-alias-state-business-primary,#4176e6);flex:none}
      .wb-model-name{flex:1 1 auto;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .wb-model-id{flex:0 1 auto;min-width:0;max-width:38%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--dsw-alias-label-tertiary,#9a9aa3);font-size:11px}
      .wb-model .wb-badge{flex:none}
      /* Settings-row shape, matching the DSH settings page (and the usage
         dashboard plugin): title + description on the left, one control right. */
      .wb-account-block{margin-top:2px}
      .wb-checkin{margin-top:6px;border-top:.5px solid var(--dsw-alias-border-l2,#dedee3);padding-top:4px}
      .wb-checkin-log{display:flex;align-items:center;gap:8px;padding:3px 0}
      .wb-checkin-logs{max-height:160px;overflow-y:auto}
      .wb-account-label{display:flex;align-items:center;gap:6px}
      .wb-config-row{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:10px 0;border-bottom:.5px solid var(--dsw-alias-border-l2,#dedee3)}
      .wb-config-label{display:flex;flex-direction:column;gap:2px;min-width:0}
      .wb-config-title{font-size:13px;font-weight:500;line-height:20px;color:var(--dsw-alias-label-primary,#25252a)}
      .wb-config-desc{font-size:12px;line-height:18px;color:var(--dsw-alias-label-secondary,#74747c)}
      .wb-config-control{display:flex;align-items:center;gap:8px;flex:none}
      .wb-config-value{font-size:13px;color:var(--dsw-alias-label-primary,#25252a);max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      /* Same dropdown as the DSH usage dashboard: a settings-style trigger and a
         themed panel, rather than the OS-native menu a <select> produces. */
      .wb-dd{position:relative;min-width:0;max-width:100%}
      .wb-dd-trigger{box-sizing:border-box;display:flex;align-items:center;gap:8px;height:32px;padding:0 12px;border:none;border-radius:var(--dsw-radius-md,8px);background-color:var(--dsw-alias-bg-module-platform,#f5f6f7);color:var(--dsw-alias-label-primary,#25252a);font:inherit;font-size:13px;line-height:20px;cursor:pointer;max-width:100%;transition:background-color .15s ease}
      .wb-dd-trigger:hover{background-color:var(--dsw-alias-interactive-bg-hover,#f1f1f3)}
      .wb-dd-trigger:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary,#4176e6);outline-offset:1px}
      .wb-dd-trigger[disabled]{color:var(--dsw-alias-label-tertiary,#9a9aa3);cursor:default}
      .wb-dd-value{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .wb-dd-caret{margin-left:auto;flex:none;color:var(--dsw-alias-label-secondary,#74747c);transition:transform .15s ease}
      .wb-dd-open .wb-dd-caret{transform:rotate(180deg)}
      .wb-dd-panel{position:absolute;z-index:40;top:calc(100% + 6px);left:0;min-width:100%;max-height:320px;overflow-y:auto;padding:6px;border-radius:var(--dsw-radius-panel,12px);background:var(--dsw-alias-bg-layer-1,#fff);box-shadow:0 8px 24px rgba(0,0,0,.14);border:.5px solid var(--dsw-alias-border-l2,#dedee3)}
      .wb-dd-option{display:flex;align-items:center;gap:12px;padding:9px 12px;border-radius:var(--dsw-radius-sm,6px);color:var(--dsw-alias-label-primary,#25252a);font-size:13px;line-height:20px;cursor:pointer;white-space:nowrap}
      .wb-dd-option-label{min-width:0;overflow:hidden;text-overflow:ellipsis}
      .wb-dd-active{background:var(--dsw-alias-interactive-bg-hover,#f1f1f3)}
      .wb-dd-selected{font-weight:500}
      .wb-dd-check{margin-left:auto;flex:none;color:var(--dsw-alias-label-primary,#25252a)}
      /* Danger actions share the ordinary button's shape (border, radius,
         background) and only change the colour, so the card reads as one set
         of controls rather than a mix of buttons and bare links. */
      .wb-button.wb-danger{color:var(--dsw-alias-state-danger-primary,#d94a4a);border-color:currentColor}
      .wb-button.wb-danger:hover{background:var(--dsw-alias-interactive-bg-hover,#f1f1f3)}
      .wb-quota{display:flex;flex-direction:column;gap:6px}
      .wb-quota-row{display:flex;align-items:center;gap:8px;font-size:12px}
      .wb-bar{flex:1;height:6px;border-radius:99px;background:var(--dsw-alias-border-l2,#dedee3);overflow:hidden}
      .wb-bar span{display:block;height:100%;background:var(--dsw-alias-state-business-primary,#4176e6)}
      .wb-check{display:flex;align-items:center;gap:8px;font-size:12px;color:var(--dsw-alias-label-secondary,#74747c);cursor:pointer}
      .wb-check input{accent-color:var(--dsw-alias-state-business-primary,#4176e6)}
      .wb-link{color:var(--dsw-alias-state-business-primary,#4176e6);text-decoration:none;cursor:pointer}
      @media(prefers-reduced-motion:reduce){.wb-chev{transition:none}}
    `;

    const timeText = (ms) => {
      if (typeof ms !== "number" || !Number.isFinite(ms) || ms <= 0) return ""
      const d = new Date(ms)
      return `${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")} ${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`
    }

    /** Full local date-time for a rate-limit reset moment, e.g. 2026-12-18 00:26:23. */
    const wbxDateTime = (ms) => {
      if (typeof ms !== "number" || !Number.isFinite(ms) || ms <= 0) return ""
      const d = new Date(ms)
      const p = (n) => String(n).padStart(2, "0")
      return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`
    }

    /** 200,000 tokens reads as 200K, 1,048,576 as 1M — never 195K or 1024K. */
    const ctxText = (n) => {
      if (!Number.isFinite(n) || n <= 0) return ""
      if (n >= 1e6) return `${Math.round(n / 1e5) / 10}M`
      return `${Math.round(n / 1e3)}K`
    }

    /**
     * Time choices for the check-in dropdown. Every half hour from 10:00 to
     * 23:30, plus 00:00–09:30 for people who prefer a late-night claim; the
     * upstream window opens at 10:00 UTC+8 so earlier slots simply re-attempt
     * the previous window, which is harmless (the endpoint is idempotent).
     */
    const checkInTimeOptions = () => {
      const out = []
      for (let minute = 0; minute < 1440; minute += 30) {
        out.push({
          value: String(minute),
          label: `${String(Math.floor(minute / 60)).padStart(2, "0")}:${String(minute % 60).padStart(2, "0")}`,
        })
      }
      return out
    }
    /** One log row's short result label. */
    const checkInStatusText = (log) => {
      if (log.status === "claimed") return L.checkInClaimed(log.amount ?? 100)
      if (log.status === "already-claimed") return L.checkInAlready
      if (log.status === "no-campaign") return L.checkInNoCampaign
      if (log.status === "before-window") return L.checkInBefore
      return `${L.checkInError}: ${log.message ?? ""}`.slice(0, 60)
    }

    const isStatus = (value) => typeof value === "object" && value !== null && !Array.isArray(value) && value.status === "ok"

    /**
     * A dropdown shaped exactly like the DSH settings' own select and the usage
     * dashboard's picker: a trigger on the module-platform background, a panel
     * with a check on the selected row. The native <select> rendered the OS menu
     * shown in the screenshot, which does not belong to this theme; keeping the
     * same markup and --dsw-* tokens makes the account switcher read as part of
     * the settings page rather than an embedded widget.
     */
    function Dropdown({ label, value, options, onChange, disabled }) {
      const [open, setOpen] = React.useState(false)
      const [active, setActive] = React.useState(-1)
      const rootRef = React.useRef(null)
      const triggerRef = React.useRef(null)
      const listRef = React.useRef(null)
      const listId = React.useMemo(() => "wb-dd-" + Math.random().toString(36).slice(2, 9), [])
      const current = options.find((option) => option.value === value)
      const choose = (index) => {
        const option = options[index]
        if (option !== undefined) onChange(option.value)
        setOpen(false)
        setActive(-1)
        triggerRef.current?.focus?.()
      }
      const onKeyDown = (event) => {
        if (event.key === "Escape") { setOpen(false); return }
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault()
          if (!open) { setOpen(true); setActive(Math.max(0, options.findIndex((o) => o.value === value))); return }
          const delta = event.key === "ArrowDown" ? 1 : -1
          setActive((i) => (i + delta + options.length) % options.length)
          return
        }
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          if (open) choose(active);
          else setOpen(true)
        }
      }
      React.useEffect(() => {
        if (!open) return
        const onPointerDown = (event) => {
          if (!rootRef.current?.contains?.(event.target)) setOpen(false)
        }
        document.addEventListener("pointerdown", onPointerDown)
        return () => document.removeEventListener("pointerdown", onPointerDown)
      }, [open])
      React.useEffect(() => {
        if (!open || active < 0 || listRef.current === null) return
        listRef.current.querySelector(`[data-index="${active}"]`)?.scrollIntoView?.({ block: "nearest" })
      }, [open, active])

      return h("div", { className: "wb-dd", ref: rootRef },
        h("button", {
          type: "button",
          className: `wb-dd-trigger${open ? " wb-dd-open" : ""}`,
          ref: triggerRef,
          disabled: disabled === true,
          "aria-label": label,
          "aria-haspopup": "listbox",
          "aria-expanded": open,
          onClick: () => setOpen((v) => !v),
          onKeyDown,
        },
          h("span", { className: "wb-dd-value" }, current?.label ?? ""),
          h("svg", { className: "wb-dd-caret", width: 12, height: 12, viewBox: "0 0 12 12", fill: "none", "aria-hidden": "true", focusable: "false" },
            h("path", { d: "M3 4.5L6 7.5L9 4.5", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" }))),
        open ? h("div", { className: "wb-dd-panel", role: "listbox", ref: listRef, "aria-label": label, "aria-activedescendant": active >= 0 ? `${listId}-${active}` : undefined },
          options.map((option, index) => h("div", {
            key: option.value,
            "data-index": index,
            id: `${listId}-${index}`,
            role: "option",
            "aria-selected": option.value === value,
            className: `wb-dd-option${option.value === value ? " wb-dd-selected" : ""}${index === active ? " wb-dd-active" : ""}`,
            onPointerEnter: () => setActive(index),
            onClick: () => choose(index),
          },
            h("span", { className: "wb-dd-option-label" }, option.label),
            option.value === value
              ? h("svg", { className: "wb-dd-check", width: 16, height: 16, viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", focusable: "false" },
                  h("path", { d: "M3.5 8.5L6.5 11.5L12.5 4.5", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round" }))
              : null))) : null);
    }

    /** One row of the model list: the toggle, the name, the id, and its badges. */
    function modelRow(m, rowOptions) {
      const { busy, setModelEnabled } = rowOptions
      return h("label", { key: m.id, className: "wb-model" },
        h("input", {
          type: "checkbox",
          checked: m.enabled !== false,
          disabled: busy,
          onChange: (e) => {
            // The toggle names ONE model and its new state; it never sends a
            // list derived from a snapshot of the page. A snapshot is stale
            // the moment the catalog refreshes, and a complement computed from
            // a stale one can disable every model but the one clicked.
            void setModelEnabled(m.id, e.target.checked)
          },
        }),
        h("span", { className: "wb-model-name", title: m.name }, m.name),
        h("span", { className: "wb-model-id", title: m.id }, m.id),
        // The upstream's own labels (限时免费 / 夜间折扣 / any future 订阅优先)
        // are rendered verbatim. That is the whole point: the plugin shows what
        // the upstream declares rather than guessing at a tier — the same rule
        // the reasoning levels follow.
        //
        // Our own "free" badge is therefore only a fallback: when the upstream
        // already says why the row is free, repeating it in our own words puts
        // two labels on one line saying the same thing.
        m.free && !(Array.isArray(m.badges) && m.badges.length > 0)
          ? h("span", { className: "wb-badge wb-free" }, L.freeTag)
          : null,
        ...(Array.isArray(m.badges) ? m.badges.map((b) => h("span", { key: "b-" + b, className: "wb-badge wb-upstream" }, b)) : []),
        m.rate ? h("span", { className: "wb-badge" }, `${L.rateTag} ${m.rate}`) : null,
        m.rateUnknown ? h("span", { className: "wb-badge" }, "—") : null,
        m.contextWindow ? h("span", { className: "wb-badge" }, `${L.ctxTag} ${ctxText(m.contextWindow)}`) : null)
    }

    /**
     * One variant's section: sign-in, catalog, model toggles, quota.
     *
     * The status document carries both variants and belongs to the card
     * shell, so switching tabs never refetches and never loses the other
     * variant's data.
     */
    function VariantSection(props) {
      const { provider, status, load, loading } = props
      const [busy, setBusy] = React.useState(false)
      const [notice, setNotice] = React.useState(null)
      const [query, setQuery] = React.useState("")
      const [login, setLogin] = React.useState(null)
      const [slow, setSlow] = React.useState(false)
      const [loginInfo, setLoginInfo] = React.useState(null)
      const loginWindow = React.useRef(null)
      const mounted = React.useRef(true)
      React.useEffect(() => {
        mounted.current = true
        return () => { mounted.current = false }
      }, [])

      const variant = status?.variants?.[provider]

      const post = React.useCallback(async (path, body, key) => {
        setBusy(true)
        setNotice(null)
        try {
          const res = await fetch(path, {
            method: "POST",
            headers: { "content-type": "application/json", "x-dsh-workbuddy-guard-key": key ?? "" },
            body: JSON.stringify(body),
          })
          if (!res.ok) throw new Error(String(res.status))
          await load()
          return true
        } catch {
          setNotice(L.failed)
          return false
        } finally {
          setBusy(false)
        }
      }, [load])

      /** Begin the device-authorization flow and start polling for its outcome. */
      const beginLogin = React.useCallback(async () => {
        setBusy(true)
        setNotice(null)
        try {
          const res = await fetch(LOGIN_PATH, {
            method: "POST",
            headers: { "content-type": "application/json", "x-dsh-workbuddy-guard-key": status?.loginKey ?? "" },
            body: JSON.stringify({ action: "begin", provider }),
          })
          if (!res.ok) throw new Error(String(res.status))
          const doc = await res.json()
          if (!mounted.current) return
          if (doc?.status === "pending" && doc.authUrl) {
            setLogin({ url: doc.authUrl, state: doc.state })
            setSlow(false)
            setLoginInfo(null)
            // Open the authorization page straight away, keeping the window
            // handle so a finished attempt can close it. The opener is cut
            // before navigating so the page cannot reach back into DSH. The
            // link below stays as a fallback when a popup is blocked.
            try {
              const popup = window.open("about:blank", "_blank")
              if (popup) {
                loginWindow.current = popup
                try { popup.opener = null } catch {}
                popup.location.replace(doc.authUrl)
              }
            } catch {
              // A blocked popup is not a failed login — the link remains.
            }
          }
          else setNotice(doc?.error ?? L.failed)
        } catch {
          if (mounted.current) setNotice(L.failed)
        } finally {
          if (mounted.current) setBusy(false)
        }
      }, [provider, status])

      /** Adopt the session the WorkBuddy desktop app is already signed in to. */
      const importDesktop = React.useCallback(async () => {
        setBusy(true)
        setNotice(null)
        try {
          const res = await fetch(AUTH_PATH, {
            method: "POST",
            headers: { "content-type": "application/json", "x-dsh-workbuddy-guard-key": status?.authKey ?? "" },
            body: JSON.stringify({ action: "import-desktop", provider }),
          })
          if (!res.ok) throw new Error(String(res.status))
          const doc = await res.json()
          if (!mounted.current) return
          if (doc?.ok === true) await load()
          else setNotice(doc?.error ?? L.failed)
        } catch {
          if (mounted.current) setNotice(L.failed)
        } finally {
          if (mounted.current) setBusy(false)
        }
      }, [provider, status, load])

      /** Poll the pending attempt until the human finishes in the browser. */
      React.useEffect(() => {
        if (!login) return undefined
        let cancelled = false
        const slowTimer = setTimeout(() => { if (!cancelled && mounted.current) setSlow(true) }, 20_000)
        const closeWindow = () => {
          const popup = loginWindow.current
          loginWindow.current = null
          try { popup?.close?.() } catch {}
        }
        const timer = setInterval(async () => {
          try {
            const res = await fetch(LOGIN_PATH, {
              method: "POST",
              headers: { "content-type": "application/json", "x-dsh-workbuddy-guard-key": status?.loginKey ?? "" },
              body: JSON.stringify({ action: "poll", provider, state: login.state }),
            })
            if (!res.ok) throw new Error(String(res.status))
            const doc = await res.json()
            if (cancelled || !mounted.current) return
            if (doc?.diagnostic) setLoginInfo(doc.diagnostic)
            if (doc?.status === "complete") {
              closeWindow()
              setLogin(null)
              await load()
            } else if (doc?.status === "error") {
              closeWindow()
              setLogin(null)
              setNotice(doc.error ?? L.failed)
            }
          } catch {
            // A transient poll failure is not a failed login: keep polling.
          }
        }, 2500)
        return () => { cancelled = true; clearTimeout(slowTimer); clearInterval(timer) }
      }, [login, provider, status, load])
      // Leaving the card (or switching editions) abandons the attempt: do not
      // leave its authorization window orphaned behind the settings page.
      React.useEffect(() => () => {
        const popup = loginWindow.current
        loginWindow.current = null
        try { popup?.close?.() } catch {}
      }, [])

      const auth = variant?.auth
      const catalog = variant?.catalog
      const models = Array.isArray(catalog?.models) ? catalog.models : []
      const shown = query.trim() === "" ? models : models.filter((m) => `${m.name} ${m.id}`.toLowerCase().includes(query.trim().toLowerCase()))
      // Both mutations name what they change, never a list derived from the
      // page: the server owns the catalog and computes the rest.
      const setModelEnabled = (model, enabled) => post(MODELS_PATH, { action: "set-model", provider, model, enabled }, status?.modelsKey)
      const setAllEnabled = (enabled) => post(MODELS_PATH, { action: "set-all", provider, enabled }, status?.modelsKey)
      // Guarded: an older host does not send this field at all, and the card must
      // keep working against one. Declared before the handlers below, which read it.
      const accounts = Array.isArray(variant?.accounts) ? variant.accounts : []
      const checkIn = variant?.checkIn
      const setCheckIn = (patch) => post(CHECKIN_PATH, { action: "set", provider, ...patch }, status?.checkInKey)
      /** Make a stored account active. The server refreshes catalog and credits. */
      const switchAccount = (hash) => post(ACCOUNTS_PATH, { action: "activate", provider, hash }, status?.accountsKey)
      /** Forget one account. Removing the active one promotes another server-side. */
      const removeAccount = (hash) => post(ACCOUNTS_PATH, { action: "remove", provider, hash }, status?.accountsKey)
      /** Delete the active account; server promotes another if one is left. */
      const removeCurrent = () => {
        const current = accounts.find((a) => a.active) ?? accounts[0]
        return current ? removeAccount(current.hash) : Promise.resolve(false)
      }
      /** Clear every account of this edition (never the other realm). */
      const clearAccounts = () => post(ACCOUNTS_PATH, { action: "clear", provider }, status?.accountsKey)
      const credits = variant?.credits
      const creditAccounts = Array.isArray(credits?.accounts) ? credits.accounts : []
      // The remaining allowance, not the plan's capacity: the rows above already
      // show `remain / size` per package, so this line answers "how much is left
      // in total" — the number a user checks before a long session.
      const creditRemaining = credits?.total ?? creditAccounts.reduce((sum, a) => sum + (Number(a.remain) || 0), 0)

      if (variant?.issue === "status") return h("div", { className: "wb-error" }, L.issues.status,
        h("button", { type: "button", className: "wb-button", onClick: () => void load() }, L.retry))
      return h(React.Fragment, null,
        h("div", null,
          L.issues[variant?.issue] ? h("div", { className: "wb-error" }, L.issues[variant.issue]) : null,
          h("div", { className: "wb-row" },
            h("span", { className: "wb-label" }, auth?.state === "signed-in" ? L.signedIn : L.signedOut),
            auth?.state === "signed-in"
              ? h("span", { className: "wb-badge wb-good" }, auth.nickname ?? variant?.appName)
              : null,
            h("div", { className: "wb-row-actions" },
              auth?.state === "signed-in"
                ? h(React.Fragment, null,
                    // The desktop app can rotate its session behind the plugin's
                    // back, so this stays reachable while signed in.
                    variant?.desktopAvailable === true
                      ? h("button", { type: "button", className: "wb-button", disabled: busy, onClick: () => void importDesktop() }, L.importDesktop)
                      : null)
                : h(React.Fragment, null,
                    h("button", { type: "button", className: "wb-button wb-primary", disabled: busy, onClick: () => void beginLogin() }, L.signIn),
                    variant?.desktopAvailable === true
                      ? h("button", { type: "button", className: "wb-button", disabled: busy, onClick: () => void importDesktop() }, L.importDesktop)
                      : null))),
          auth?.state === "signed-in" ? h("div", { className: "wb-note", style: { marginTop: 4 } },
            [auth.domain ? `${L.domain}: ${auth.domain}` : null, (auth.expiresAtMs ?? auth.expiresAt) ? ` · ${L.expires}: ${timeText(auth.expiresAtMs ?? auth.expiresAt)}` : null].filter(Boolean).join("")) : null,
          // The account area.
          //
          // Shaped after the DSH settings rows the usage dashboard uses: a title,
          // a description, and one control — because that is where this card
          // lives and a row that does not match its neighbours reads as an
          // embedded widget rather than part of the page.
          //
          // The switcher is a select, not a list of buttons: with two accounts a
          // list is noisy, and with five it is unusable. "Add account" is always
          // available, including while signed in — that is the only way a second
          // account can ever get in here, and hiding it while signed in was the
          // reason there was no way to add one at all.
          // Account toolbar, in the same shape Qoder uses for its PATs: a
          // labelled dropdown naming the active account, then add / delete
          // current / clear all. The token is an account credential here rather
          // than a PAT, but the management operations are the same four.
          // Both editions render this identical block — only the realm's account
          // list behind it differs.
          h("div", { className: "wb-account-block" },
            h("div", { className: "wb-row wb-row-nowrap" },
              h("span", { className: "wb-label wb-account-label" },
                h("span", { className: "wb-dot wb-dot-on", "aria-hidden": "true" }),
                L.accounts),
              accounts.length > 0
                ? h(Dropdown, {
                    label: L.accounts,
                    value: (accounts.find((a) => a.active) ?? accounts[0]).hash,
                    disabled: busy,
                    options: accounts.map((account) => ({
                      value: account.hash,
                      label: `${account.nickname ?? account.uidShort}${account.expired ? ` · ${L.accountExpired}` : ""}`,
                    })),
                    onChange: (hash) => void switchAccount(hash),
                  })
                : h("span", { className: "wb-config-value" }, "—"),
              h("div", { className: "wb-row-actions" },
                h("button", {
                  type: "button",
                  className: "wb-button",
                  disabled: busy,
                  onClick: () => void beginLogin(),
                }, L.addAccount),
                accounts.length > 0
                  ? h("button", {
                      type: "button",
                      className: "wb-button",
                      disabled: busy,
                      onClick: () => void removeCurrent(),
                    }, L.removeCurrent)
                  : null,
                accounts.length > 0
                  ? h("button", {
                      type: "button",
                      className: "wb-button",
                      disabled: busy,
                      onClick: () => void clearAccounts(),
                    }, L.clearAll)
                  : null)),
            h("div", { className: "wb-note", style: { margin: "4px 0 0" } }, L.addAccountHint)),
          // Daily check-in, in the same settings-row shape Qoder uses. The
          // schedule is opt-in: no claim is made until the user enables it.
          auth?.state === "signed-in" ? h("div", { className: "wb-checkin" },
            h("div", { className: "wb-config-row" },
              h("div", { className: "wb-config-label" },
                h("div", { className: "wb-config-title" }, L.checkIn),
                h("div", { className: "wb-config-desc" }, L.checkInHint)),
              h("div", { className: "wb-config-control" },
                h("label", { className: "wb-check" },
                  h("input", {
                    type: "checkbox",
                    checked: checkIn?.enabled === true,
                    disabled: busy,
                    onChange: (e) => void setCheckIn({ enabled: e.target.checked }),
                  }),
                  h("span", null, L.checkInOn)))),
            h("div", { className: "wb-row", style: { marginTop: 4 } },
              h("label", { className: "wb-label" }, L.checkInTime),
              h(Dropdown, {
                label: L.checkInTime,
                value: String(checkIn?.minuteOfDay ?? 605),
                disabled: busy,
                options: checkInTimeOptions(),
                onChange: (value) => void setCheckIn({ minuteOfDay: Number(value) }),
              }),
              h("div", { className: "wb-row-actions" },
                h("button", {
                  type: "button",
                  className: "wb-button",
                  disabled: busy,
                  onClick: () => void post(CHECKIN_PATH, { action: "now", provider }, status?.checkInKey),
                }, L.checkInNow))),
            Array.isArray(checkIn?.record?.logs) && checkIn.record.logs.length > 0
              ? h(React.Fragment, null,
                  // The title row stays OUTSIDE the scroll container: its
                  // scrollbar steals ~12px and pushed this button left of the
                  // two above it. Only the log lines need to scroll.
                  h("div", { className: "wb-row", style: { marginTop: 6 } },
                    h("span", { className: "wb-label" }, L.checkInLogs),
                    h("div", { className: "wb-row-actions" },
                      h("button", {
                        type: "button",
                        className: "wb-button wb-danger",
                        disabled: busy,
                        onClick: () => void post(CHECKIN_PATH, { action: "clear-logs", provider }, status?.checkInKey),
                      }, L.checkInClear))),
                  h("div", { className: "wb-checkin-logs" },
                    checkIn.record.logs.slice(0, 5).map((log) => h("div", { key: log.id, className: "wb-checkin-log" },
                      h("span", { className: "wb-note" }, new Date(log.timestamp).toLocaleString("zh-CN", { hour12: false })),
                      h("span", { className: `wb-badge${log.status === "claimed" ? " wb-free" : ""}` }, checkInStatusText(log)),
                      h("span", { className: "wb-account-name" }, log.account?.nickname ?? log.account?.uidShort ?? "")))))
              : null)
          : null,
          auth?.accountRestricted ? h("div", { className: "wb-error", style: { marginTop: 4 } },
            L.accountRestricted,
            h("div", { className: "wb-note", style: { marginTop: 2 } }, String(auth.accountRestricted))) : null,
          auth?.sessionStale === true && !auth?.accountRestricted ? h("div", { className: "wb-error", style: { marginTop: 4 } }, L.sessionStale) : null,
          auth?.state !== "signed-in" ? h("div", { className: "wb-note", style: { marginTop: 4 } }, L.signedOutHint) : null,
          auth?.reason ? h("div", { className: "wb-error", style: { marginTop: 4 } }, auth.reason) : null,
          login ? h("div", { style: { marginTop: 8 } },
            h("div", { className: "wb-row" },
              h("span", { className: "wb-note" }, L.waiting),
              h("a", { className: "wb-link", href: login.url, target: "_blank", rel: "noreferrer" }, L.openLogin)),
            slow ? h("div", { className: "wb-note", style: { marginTop: 4 } }, L.slowLogin) : null,
            slow && loginInfo ? h("div", { className: "wb-note", style: { marginTop: 2 } },
              `${L.diagnostic}: HTTP ${loginInfo.httpStatus ?? "—"} · ${loginInfo.contentType || "—"}${loginInfo.code === undefined ? "" : ` · code ${loginInfo.code}`} · ${loginInfo.polls ?? 0} ${L.polls}`) : null) : null),
        variant?.auth?.state === "signed-in" ? h("div", null,
          h("div", { className: "wb-row" },
            h("span", { className: "wb-label" }, L.catalog),
            h("div", { className: "wb-row-actions" },
              // The source/timestamp badge is deliberately gone: it duplicated
              // information and took the whole row hostage. Only the action stays.
              h("button", { type: "button", className: "wb-button", disabled: busy || loading, onClick: () => void post(MODELS_PATH, { action: "refresh", provider }, status.modelsKey) }, loading ? L.refreshing : L.refresh))),
          catalog.error ? h("div", { className: "wb-error", style: { marginTop: 4 } }, L.catalogError + catalog.error) : null,
          h("div", { className: "wb-row", style: { marginTop: 6 } },
            h("label", { className: "wb-check" },
              h("input", {
                type: "checkbox",
                checked: variant?.useMaximumContextWindow === true,
                disabled: busy,
                onChange: (e) => void post(MODELS_PATH, { action: "set-max-window", provider, enabled: e.target.checked }, status.modelsKey),
              }),
              h("span", null, L.maxWindow)),
            h("span", { className: "wb-note" }, L.maxWindowHint)),
          h("div", { className: "wb-row", style: { marginTop: 10 } },
            h("span", { className: "wb-label" }, L.models),
            h("input", { className: "wb-input", style: { maxWidth: 180, marginLeft: "auto" }, placeholder: L.search, value: query, onChange: (e) => setQuery(e.target.value) })),
          // A bare count: the paid count and the cache-hit readout were removed
          // — neither helped somebody picking a model.
          h("div", { className: "wb-note", style: { margin: "0 0 6px" } },
            `${shown.length} ${L.modelCount} · ${L.freeTag} ${shown.filter((m) => m.free).length}`),
          h("div", { className: "wb-models" },
            shown.length === 0
              ? h("div", { className: "wb-note" }, "—")
              : shown.map((m) => modelRow(m, { busy, setModelEnabled }))),
          h("div", { className: "wb-row", style: { marginTop: 6 } },
            h("button", { type: "button", className: "wb-button", disabled: busy, onClick: () => void setAllEnabled(true) }, L.enableAll),
            h("button", { type: "button", className: "wb-button", disabled: busy, onClick: () => void setAllEnabled(false) }, L.disableAll))) : null,
        variant?.auth?.state === "signed-in" ? h("div", null,
          h("div", { className: "wb-row" },
            h("span", { className: "wb-label" }, L.credits),
            variant?.creditsError ? h("span", { className: "wb-badge" }, L.creditsError + variant.creditsError) : null),
          credits && creditAccounts.length > 0 ? h("div", { className: "wb-quota", style: { marginTop: 6 } },
            creditAccounts.map((a, i) => {
              const size = Number(a.size) || 0
              const remain = Number(a.remain) || 0
              const pct = size > 0 ? Math.max(0, Math.min(100, Math.round((remain / size) * 100))) : 0
              return h("div", { key: `${a.packageName}-${i}`, className: "wb-quota-row" },
                h("span", { style: { minWidth: 96, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, title: a.packageName }, a.packageName),
                h("span", { className: "wb-bar" }, h("span", { style: { width: `${pct}%` } })),
                h("span", { style: { whiteSpace: "nowrap" } }, `${remain} / ${size}`),
                a.packageEndTime ? h("span", { className: "wb-note" }, `${L.creditsEnd} ${a.packageEndTime}`) : null)
            }),
            creditRemaining > 0 ? h("div", { className: "wb-note" }, `${L.creditsRemaining}: ${creditRemaining}`) : null)
            : credits ? h("div", { className: "wb-note" }, L.creditsNone) : null) : null,
        notice ? h("div", { className: "wb-error" }, notice) : null)
    }

    /**
     * The one card for both WorkBuddy editions.
     *
     * One panel with a variant tab, the way the Qoder connector does it: the
     * two editions share a card, a header and a status poll, and only the
     * section under the active tab differs.
     */
    /*
     * Sidebar dashboard
     * -----------------
     * The connector's full controls still live in its settings card.  This
     * surface is the short path: one native sidebar row opens the account,
     * remaining quota and the model catalogue that the card already knows how
     * to read.  It is read-only apart from the existing catalogue/credits
     * refresh action, and it never renders a credential.
     */
    const WBX_PANEL_ID = "dsh-workbuddy-guard";

    const wbxCss = `
      .wbx-page{box-sizing:border-box;height:100vh;max-height:100vh;min-height:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;padding:calc(28px + var(--dsh-frame-top-clearance,0px)) clamp(18px,3.2vw,44px) 56px;color:var(--dsw-alias-label-primary,#25252a);font-family:inherit;background:transparent;scrollbar-gutter:stable}
      .wbx-shell{max-width:1180px;margin:0 auto;display:flex;flex-direction:column;gap:22px}
      .wbx-header{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}
      .wbx-brand{display:flex;align-items:center;gap:14px;min-width:0}
      .wbx-mark{display:grid;place-items:center;width:44px;height:44px;border-radius:14px;flex:none;color:#fff;background:linear-gradient(145deg,#4f8ef7,#2b63d9);box-shadow:0 5px 14px rgba(50,105,230,.22)}
      .wbx-h1{margin:0;font-size:24px;line-height:1.25;font-weight:650;letter-spacing:-.01em}
      .wbx-sub{margin-top:5px;font-size:13px;color:var(--dsw-alias-label-secondary,#74747c);line-height:1.5}
      .wbx-actions{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
      .wbx-meta{font-size:12px;color:var(--dsw-alias-label-tertiary,#9a9aa3);white-space:nowrap;font-variant-numeric:tabular-nums}
      .wbx-btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;gap:6px;height:34px;padding:0 14px;border:.5px solid var(--dsw-alias-border-l4,#d4d6db);border-radius:9px;background:var(--dsw-alias-bg-layer-1,#fff);color:var(--dsw-alias-label-primary,#25252a);font:inherit;font-size:13px;font-weight:500;cursor:pointer;white-space:nowrap;transition:background .15s,border-color .15s}
      .wbx-btn:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover,#f1f1f3)}
      .wbx-btn:disabled{opacity:.55;cursor:default}
      .wbx-btn.primary{border-color:transparent;background:var(--dsw-alias-state-business-primary,#4176e6);color:#fff}
      .wbx-btn.primary:hover:not(:disabled){background:color-mix(in srgb,var(--dsw-alias-state-business-primary,#4176e6) 88%,#000)}
      .wbx-btn:focus-visible,.wbx-tab:focus-visible,.wbx-search:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary,#4176e6);outline-offset:2px}
      .wbx-spin{animation:wbx-spin 1s linear infinite}
      @keyframes wbx-spin{to{transform:rotate(360deg)}}
      .wbx-tabs{display:flex;align-items:center;gap:4px;padding:4px;width:fit-content;max-width:100%;border-radius:11px;background:var(--dsw-alias-bg-module-platform,#f3f4f6);border:.5px solid var(--dsw-alias-border-l2,#dedee3)}
      .wbx-tab{appearance:none;display:inline-flex;align-items:center;gap:8px;height:34px;padding:0 18px;border:0;border-radius:8px;background:transparent;color:var(--dsw-alias-label-secondary,#74747c);font:inherit;font-size:13px;cursor:pointer}
      .wbx-tab:hover{color:var(--dsw-alias-label-primary,#25252a)}
      .wbx-tab[aria-selected="true"]{background:var(--dsw-alias-bg-layer-1,#fff);color:var(--dsw-alias-label-primary,#25252a);font-weight:550;box-shadow:0 1px 3px rgba(0,0,0,.10)}
      .wbx-dot{display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--dsw-alias-label-tertiary,#9a9aa3);flex:none}
      .wbx-dot.on{background:var(--dsw-alias-state-success-primary,#2f9e44)}
      .wbx-dot.load{background:var(--dsw-alias-state-warning-primary,#d98416)}
      .wbx-notice{padding:11px 14px;border-radius:10px;font-size:13px;line-height:1.5;border:.5px solid transparent;background:color-mix(in srgb,var(--dsw-alias-state-error-primary,#bd4747) 9%,transparent);color:var(--dsw-alias-state-error-primary,#bd4747)}
      .wbx-login-wait{display:flex;align-items:center;flex-wrap:wrap;gap:8px 14px;border-color:color-mix(in srgb,var(--dsw-alias-state-business-primary,#4176e6) 24%,transparent);background:color-mix(in srgb,var(--dsw-alias-state-business-primary,#4176e6) 7%,transparent);color:var(--dsw-alias-label-primary,#25252a)}
      .wbx-login-wait .wbx-link{color:var(--dsw-alias-state-business-primary,#4176e6);text-decoration:underline;text-underline-offset:2px;white-space:nowrap}
      .wbx-login-wait .wbx-btn{height:28px;padding:0 11px;font-size:12px;margin-left:auto}
      .wbx-overview{display:grid;grid-template-columns:minmax(250px,.9fr) minmax(300px,1.35fr);gap:16px}
      .wbx-card{border:.5px solid var(--dsw-alias-border-l2,#dedee3);border-radius:16px;background:var(--dsw-alias-bg-layer-1,#fff);padding:20px 22px;min-width:0;box-sizing:border-box;box-shadow:0 1px 2px rgba(15,23,42,.025)}
      .wbx-kicker{display:flex;align-items:center;gap:7px;font-size:12px;font-weight:600;letter-spacing:.02em;color:var(--dsw-alias-label-secondary,#74747c)}
      .wbx-account-main{display:flex;align-items:center;gap:13px;margin-top:15px;min-width:0}
      .wbx-avatar{display:grid;place-items:center;flex:none;width:42px;height:42px;border-radius:50%;background:color-mix(in srgb,var(--dsw-alias-state-business-primary,#4176e6) 12%,transparent);color:var(--dsw-alias-state-business-primary,#4176e6);font-size:17px;font-weight:650;text-transform:uppercase}
      .wbx-account-text{min-width:0}
      .wbx-account-name{font-size:19px;line-height:1.35;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
      .wbx-account-sub{font-size:12px;line-height:1.6;color:var(--dsw-alias-label-tertiary,#9a9aa3);margin-top:2px}
      .wbx-account-tools{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-top:15px}
      .wbx-select-wrap{position:relative;display:inline-flex;align-items:center;max-width:100%}
      .wbx-select{appearance:none;-webkit-appearance:none;box-sizing:border-box;max-width:100%;height:32px;padding:0 30px 0 11px;border:.5px solid var(--dsw-alias-border-l4,#d4d6db);border-radius:9px;background:var(--dsw-alias-bg-layer-1,#fff);color:var(--dsw-alias-label-primary,#25252a);font:inherit;font-size:13px;font-weight:500;cursor:pointer;text-overflow:ellipsis}
      .wbx-select:disabled{opacity:.55;cursor:default}
      .wbx-select:focus-visible{outline:2px solid var(--dsw-alias-state-business-primary,#4176e6);outline-offset:2px}
      .wbx-select-chevron{position:absolute;right:10px;top:50%;transform:translateY(-50%);pointer-events:none;color:var(--dsw-alias-label-secondary,#74747c)}
      .wbx-pill{display:inline-flex;align-items:center;gap:5px;padding:2px 8px;border-radius:99px;font-size:11px;line-height:1.55;white-space:nowrap;background:var(--dsw-alias-bg-layer-2,#f1f1f3);color:var(--dsw-alias-label-secondary,#74747c);border:.5px solid transparent}
      .wbx-pill.good,.wbx-pill.free{color:var(--dsw-alias-state-success-primary,#2f9e44);background:color-mix(in srgb,var(--dsw-alias-state-success-primary,#2f9e44) 11%,transparent)}
      .wbx-pill.accent{color:var(--dsw-alias-state-business-primary,#4176e6);background:color-mix(in srgb,var(--dsw-alias-state-business-primary,#4176e6) 10%,transparent)}
      .wbx-pill.muted{opacity:.75}
      .wbx-credit-top{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-top:12px;flex-wrap:wrap}
      .wbx-credit-number{display:flex;align-items:baseline;gap:8px;min-width:0}
      .wbx-big{font-size:40px;line-height:1.15;font-weight:650;letter-spacing:-.025em;font-variant-numeric:tabular-nums}
      .wbx-unit{font-size:13px;color:var(--dsw-alias-label-secondary,#74747c);padding-bottom:3px}
      .wbx-credit-total{font-size:12px;color:var(--dsw-alias-label-tertiary,#9a9aa3);padding-bottom:4px;font-variant-numeric:tabular-nums}
      .wbx-progress{height:7px;border-radius:99px;background:var(--dsw-alias-border-l2,#e6e7ea);overflow:hidden;margin-top:15px}
      .wbx-progress > span{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,#3e7df3,#62a8ff);transition:width .25s ease}
      .wbx-progress-caption{display:flex;justify-content:space-between;gap:10px;margin-top:7px;font-size:11px;color:var(--dsw-alias-label-tertiary,#9a9aa3)}
      .wbx-section{display:flex;flex-direction:column;gap:12px;min-width:0}
      .wbx-section-head{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
      .wbx-h2{display:flex;align-items:center;gap:8px;margin:0;font-size:15px;font-weight:600;line-height:1.5}
      .wbx-count{display:inline-flex;align-items:center;justify-content:center;min-width:22px;padding:1px 7px;border-radius:99px;background:var(--dsw-alias-bg-layer-2,#f1f1f3);color:var(--dsw-alias-label-secondary,#74747c);font-size:11px;font-weight:500;line-height:1.6}
      .wbx-hint{font-size:12px;color:var(--dsw-alias-label-tertiary,#9a9aa3);line-height:1.5}
      .wbx-packages{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px}
      .wbx-package{padding:16px 18px;border:.5px solid var(--dsw-alias-border-l2,#dedee3);border-radius:13px;background:var(--dsw-alias-bg-layer-1,#fff);min-width:0}
      .wbx-package-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}
      .wbx-package-name{font-size:13px;font-weight:550;line-height:1.5;min-width:0;overflow-wrap:anywhere}
      .wbx-package-remain{font-size:22px;line-height:1.4;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}
      .wbx-package-remain small{font-size:12px;font-weight:400;color:var(--dsw-alias-label-tertiary,#9a9aa3);margin-left:3px}
      .wbx-package .wbx-progress{height:5px;margin-top:10px}
      .wbx-package-foot{display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;font-size:11px;line-height:1.5;margin-top:8px;color:var(--dsw-alias-label-tertiary,#9a9aa3);font-variant-numeric:tabular-nums}
      .wbx-search{box-sizing:border-box;width:220px;max-width:100%;height:34px;padding:0 12px 0 32px;border:.5px solid var(--dsw-alias-border-l4,#d4d6db);border-radius:9px;background:var(--dsw-alias-bg-layer-1,#fff);color:var(--dsw-alias-label-primary,#25252a);font:inherit;font-size:13px;outline:none}
      .wbx-search::placeholder{color:var(--dsw-alias-label-tertiary,#9a9aa3)}
      .wbx-search-wrap{position:relative;display:flex;align-items:center}
      .wbx-search-icon{position:absolute;left:10px;top:50%;transform:translateY(-50%);color:var(--dsw-alias-label-tertiary,#9a9aa3);pointer-events:none}
      .wbx-models{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:10px}
      .wbx-model{display:flex;flex-direction:column;gap:10px;padding:14px 16px;border:.5px solid var(--dsw-alias-border-l2,#dedee3);border-radius:12px;background:var(--dsw-alias-bg-layer-1,#fff);min-width:0;transition:border-color .15s,box-shadow .15s}
      .wbx-model:hover{border-color:var(--dsw-alias-border-l4,#c6c9d1);box-shadow:0 3px 12px rgba(15,23,42,.05)}
      .wbx-model.off .wbx-model-name,.wbx-model.off .wbx-model-id{opacity:.55}
      .wbx-model-top{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;min-width:0}
      .wbx-model-name{font-size:14px;font-weight:600;line-height:1.45;min-width:0;overflow-wrap:anywhere}
      .wbx-model-id{font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-size:11px;line-height:1.5;color:var(--dsw-alias-label-tertiary,#9a9aa3);margin-top:2px;overflow-wrap:anywhere}
      .wbx-badges{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
      .wbx-model-foot{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:11px;line-height:1.5;color:var(--dsw-alias-label-secondary,#74747c);font-variant-numeric:tabular-nums}
      .wbx-model-foot b{font-weight:600;color:var(--dsw-alias-label-primary,#25252a)}
      .wbx-empty{padding:34px 22px;text-align:center;border:.5px dashed var(--dsw-alias-border-l3,#d8dae0);border-radius:14px;color:var(--dsw-alias-label-secondary,#74747c);font-size:13px;line-height:1.7;background:var(--dsw-alias-bg-layer-1,#fff)}
      .wbx-empty strong{display:block;font-size:15px;font-weight:600;color:var(--dsw-alias-label-primary,#25252a);margin-bottom:4px}
      .wbx-empty-actions{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px;margin-top:14px}
      .wbx-inline-error{margin-top:9px;font-size:12px;color:var(--dsw-alias-state-error-primary,#bd4747);line-height:1.5;overflow-wrap:anywhere}
      .wbx-pill.warn{color:var(--dsw-alias-state-warning-primary,#b26a00);background:color-mix(in srgb,var(--dsw-alias-state-warning-primary,#d98416) 13%,transparent)}
      .wbx-cooldown{margin-top:14px;padding-top:14px;border-top:.5px dashed var(--dsw-alias-border-l2,#dedee3);display:flex;flex-direction:column;gap:8px}
      .wbx-cooldown-state{display:flex;flex-wrap:wrap;align-items:center;gap:6px;font-size:12px;line-height:1.6;color:var(--dsw-alias-label-primary,#25252a);font-variant-numeric:tabular-nums}
      .wbx-cooldown-edit{display:flex;flex-wrap:wrap;align-items:center;gap:8px}
      .wbx-cooldown-input{flex:1 1 220px;min-width:0;width:auto;padding-left:12px}
      .wbx-cooldown-list{display:flex;flex-direction:column;gap:2px}
      .wbx-loading{padding:36px 0;display:flex;align-items:center;justify-content:center;gap:9px;font-size:13px;color:var(--dsw-alias-label-secondary,#74747c)}
      .wbx-skeleton{display:grid;gap:16px}
      .wbx-sk-block{border-radius:16px;background:var(--dsw-alias-bg-layer-2,#f1f1f3);animation:wbx-pulse 1.5s ease-in-out infinite}
      @keyframes wbx-pulse{50%{opacity:.55}}
      @media(max-width:760px){.wbx-overview{grid-template-columns:1fr}.wbx-header{align-items:flex-start}.wbx-big{font-size:34px}.wbx-models{grid-template-columns:1fr}}
      @media(prefers-reduced-motion:reduce){.wbx-spin{animation:none}.wbx-sk-block{animation:none}.wbx-progress > span{transition:none}}
    `;

    /** The connector's own line glyph: a chat bubble carrying a WorkBuddy "W". */
    function WorkBuddyGlyph({ size = 24, strokeWidth = 1.7 }) {
      return h("svg", {
        width: size, height: size, viewBox: "0 0 24 24", fill: "none",
        "aria-hidden": "true", focusable: "false",
      },
        h("path", {
          d: "M4.25 7.5A2.75 2.75 0 0 1 7 4.75h10a2.75 2.75 0 0 1 2.75 2.75v7.5A2.75 2.75 0 0 1 17 17.75h-6.25l-4.52 3.1c-.63.43-1.48-.02-1.48-.78V7.5Z",
          stroke: "currentColor", strokeWidth, strokeLinejoin: "round",
        }),
        h("path", {
          d: "M7.7 8.7l1.8 5 2.5-4 2.5 4 1.8-5",
          stroke: "currentColor", strokeWidth, strokeLinecap: "round", strokeLinejoin: "round",
        }));
    }

    /** Receives the native sidebar row's `size`; the row itself supplies the label. */
    function WorkBuddyNavIcon(props) {
      return h(WorkBuddyGlyph, { size: typeof props?.size === "number" ? props.size : 16 });
    }

    const wbxValue = (n) => {
      if (typeof n === "number" && Number.isFinite(n)) return n
      if (typeof n === "string" && n.trim() !== "" && Number.isFinite(Number(n))) return Number(n)
      return undefined
    }
    const wbxNumberText = (n) => {
      const v = wbxValue(n)
      return v === undefined ? "—" : v.toLocaleString("zh-CN", { maximumFractionDigits: 2 })
    }
    const wbxPct = (part, whole) => {
      if (part === undefined || whole === undefined || whole <= 0) return undefined
      return Math.max(0, Math.min(100, part / whole * 100))
    }
    const wbxProviderName = (id) => id === "workbuddy-guard-cn" ? "国内版" : "国际版"

    /** One catalogue entry. Enabled state is the connector's own switch, not a guess. */
    function WorkBuddyModelCard({ model: m }) {
      const badges = Array.isArray(m.badges) ? m.badges : []
      const enabled = m.enabled !== false
      return h("article", { className: `wbx-model${enabled ? "" : " off"}`, "data-wbx-model": m.id },
        h("div", { className: "wbx-model-top" },
          h("div", { style: { minWidth: 0 } },
            h("div", { className: "wbx-model-name" }, m.name ?? m.id ?? "—"),
            h("div", { className: "wbx-model-id", title: m.id }, m.id ?? "")),
          h("div", { className: "wbx-badges", style: { flexShrink: 0 } },
            enabled
              ? h("span", { className: "wbx-pill good" }, "已启用")
              : h("span", { className: "wbx-pill muted" }, "已停用"))),
        h("div", { className: "wbx-badges" },
          m.free && badges.length === 0 ? h("span", { className: "wbx-pill free" }, "免费") : null,
          badges.map((b, i) => h("span", { key: "wbx-badge-" + i, className: "wbx-pill accent" }, String(b))),
          m.rate ? h("span", { className: "wbx-pill" }, `倍率 ${m.rate}`) : null,
          m.rateUnknown ? h("span", { className: "wbx-pill" }, "倍率 —") : null),
        h("div", { className: "wbx-model-foot" },
          m.contextWindow ? h("span", null, "上下文 ", h("b", null, ctxText(m.contextWindow))) : null,
          m.maxTokens ? h("span", null, "最大输出 ", h("b", null, ctxText(m.maxTokens))) : null,
          m.supportsImages === true ? h("span", null, "支持图片") : null,
          Array.isArray(m.efforts) && m.efforts.length > 0 ? h("span", null, "推理档位 ", h("b", null, String(m.efforts.length))) : null));
    }

    /**
     * Native `main` page for the sidebar row. Everything shown here comes from
     * the connector's own status document; a failed refresh keeps the last
     * good values visible and reports the failure separately.
     */
    function WorkBuddyDashboard() {
      const [active, setActive] = React.useState("workbuddy-guard-global")
      const [status, setStatus] = React.useState(null)
      const [loadError, setLoadError] = React.useState(null)
      const [loading, setLoading] = React.useState(true)
      const [busy, setBusy] = React.useState(false)
      const [busyAction, setBusyAction] = React.useState(null)
      const [actionError, setActionError] = React.useState(null)
      const [updatedAt, setUpdatedAt] = React.useState(null)
      const [query, setQuery] = React.useState("")
      const [loginPending, setLoginPending] = React.useState(null)
      const [loginSlow, setLoginSlow] = React.useState(false)
      const [cooldownDraft, setCooldownDraft] = React.useState("")
      const [cooldownBusy, setCooldownBusy] = React.useState(false)
      const [cooldownNote, setCooldownNote] = React.useState(null)
      const loadId = React.useRef(0)
      const touchedTab = React.useRef(false)
      const mounted = React.useRef(true)
      const loginWindow = React.useRef(null)

      React.useEffect(() => {
        mounted.current = true
        return () => {
          mounted.current = false
          loadId.current++
          const popup = loginWindow.current
          loginWindow.current = null
          try { popup?.close?.() } catch {}
        }
      }, [])

      const load = React.useCallback(async (silent = false) => {
        const requestId = ++loadId.current
        if (!silent) setLoading(true)
        try {
          const res = await fetch(STATUS_PATH, { headers: { accept: "application/json" } })
          if (!res.ok) throw new Error("HTTP " + res.status)
          const doc = await res.json()
          if (requestId !== loadId.current) return
          if (isStatus(doc)) {
            setStatus(doc)
            setLoadError(null)
            setUpdatedAt(Date.now())
          } else setLoadError(L.errorLoad)
        } catch {
          if (requestId === loadId.current) setLoadError(L.errorLoad)
        } finally {
          if (!silent && requestId === loadId.current) setLoading(false)
        }
      }, [])

      React.useEffect(() => {
        void load()
        const timer = setInterval(() => {
          if (document.visibilityState !== "hidden") void load(true)
        }, 30_000)
        return () => clearInterval(timer)
      }, [load])

      // Open the edition that actually has an account. Once the user picks a
      // tab, later polls never steal their choice.
      React.useEffect(() => {
        if (!status || touchedTab.current) return
        const global = status.variants?.["workbuddy-guard-global"]
        const cn = status.variants?.workbuddy
        if (global?.auth?.state !== "signed-in" && cn?.auth?.state === "signed-in") setActive("workbuddy-guard-cn")
      }, [status])

      React.useEffect(() => {
        setQuery("")
        setActionError(null)
        setLoginPending(null)
        setLoginSlow(false)
        setCooldownDraft("")
        setCooldownBusy(false)
        setCooldownNote(null)
        const popup = loginWindow.current
        loginWindow.current = null
        try { popup?.close?.() } catch {}
      }, [active])

      const variant = status?.variants?.[active] ?? null

      const refresh = React.useCallback(async () => {
        if (busy) return
        setBusy(true)
        setBusyAction("refresh")
        setActionError(null)
        try {
          if (status && variant?.auth?.state === "signed-in") {
            // The same authenticated refresh the settings card uses. The host
            // refreshes both the catalogue and credits, then answers 204.
            const res = await fetch(MODELS_PATH, {
              method: "POST",
              headers: {
                "content-type": "application/json",
                "x-dsh-workbuddy-guard-key": status.modelsKey ?? "",
              },
              body: JSON.stringify({ action: "refresh", provider: active }),
            })
            if (!res.ok) throw new Error("HTTP " + res.status)
          }
          await load(true)
        } catch {
          setActionError(L.failed)
        } finally {
          setBusy(false)
          setBusyAction(null)
        }
      }, [busy, status, variant, active, load])

      const chooseTab = (id) => {
        touchedTab.current = true
        setBusy(false)
        setBusyAction(null)
        setActive(id)
      }

      /** Make a saved account active. The host refreshes its catalog and credits. */
      const switchAccount = async (hash) => {
        if (busy || !hash) return
        setBusy(true)
        setBusyAction("account")
        setActionError(null)
        try {
          const res = await fetch(ACCOUNTS_PATH, {
            method: "POST",
            headers: { "content-type": "application/json", "x-dsh-workbuddy-guard-key": status?.accountsKey ?? "" },
            body: JSON.stringify({ action: "activate", provider: active, hash }),
          })
          if (!res.ok) throw new Error("HTTP " + res.status)
          const doc = await res.json().catch(() => null)
          if (doc?.ok !== true) throw new Error(doc?.error ? String(doc.error) : "switch failed")
          if (!mounted.current) return
          setCooldownDraft("")
          setCooldownNote(null)
          await load(true)
        } catch {
          if (mounted.current) setActionError("切换账号失败，请稍后重试。")
        } finally {
          if (mounted.current) { setBusy(false); setBusyAction(null) }
        }
      }

      /**
       * Record a manual "usable again" time for one account. The host parses the
       * text (a pasted upstream error, or just a date-time) so the automatic and
       * manual paths share one parser. `hash` defaults to the active account.
       */
      const saveCooldown = async (hash, text) => {
        const target = hash || activeHash
        const raw = typeof text === "string" ? text.trim() : ""
        if (!target || raw === "" || cooldownBusy) return
        setCooldownBusy(true)
        setCooldownNote(null)
        try {
          const res = await fetch(COOLDOWN_PATH, {
            method: "POST",
            headers: { "content-type": "application/json", "x-dsh-workbuddy-guard-key": status?.cooldownKey ?? "" },
            body: JSON.stringify({ action: "set", provider: active, hash: target, text: raw }),
          })
          if (!res.ok) throw new Error("HTTP " + res.status)
          const doc = await res.json().catch(() => null)
          if (!mounted.current) return
          if (doc?.ok === true) {
            setCooldownDraft("")
            setCooldownNote({ tone: "good", text: `已记录：该账号的免费模型将于 ${wbxDateTime(doc.resetAtMs)} 恢复使用。` })
            await load(true)
          } else if (doc?.error === "no-reset-time") {
            setCooldownNote({ tone: "bad", text: "没有识别到恢复时间。请粘贴完整报错，或直接输入如 2026-12-18 00:26:23 的时间。" })
          } else {
            setCooldownNote({ tone: "bad", text: "未能保存生效时间，请稍后重试。" })
          }
        } catch {
          if (mounted.current) setCooldownNote({ tone: "bad", text: "未能保存生效时间，请稍后重试。" })
        } finally {
          if (mounted.current) setCooldownBusy(false)
        }
      }

      const clearCooldown = async (hash) => {
        const target = hash || activeHash
        if (!target || cooldownBusy) return
        setCooldownBusy(true)
        setCooldownNote(null)
        try {
          const res = await fetch(COOLDOWN_PATH, {
            method: "POST",
            headers: { "content-type": "application/json", "x-dsh-workbuddy-guard-key": status?.cooldownKey ?? "" },
            body: JSON.stringify({ action: "clear", provider: active, hash: target }),
          })
          if (!res.ok) throw new Error("HTTP " + res.status)
          const doc = await res.json().catch(() => null)
          if (!mounted.current) return
          if (doc?.ok === true) {
            setCooldownNote({ tone: "good", text: "已清除该账号的生效时间记录。" })
            await load(true)
          } else {
            setCooldownNote({ tone: "bad", text: "未能清除记录，请稍后重试。" })
          }
        } catch {
          if (mounted.current) setCooldownNote({ tone: "bad", text: "未能清除记录，请稍后重试。" })
        } finally {
          if (mounted.current) setCooldownBusy(false)
        }
      }

      /** Start the connector's own sign-in flow for this edition (also used to add an account). */
      const beginLogin = async () => {
        if (busy) return
        setBusy(true)
        setBusyAction("login")
        setActionError(null)
        setLoginSlow(false)
        try {
          const res = await fetch(LOGIN_PATH, {
            method: "POST",
            headers: { "content-type": "application/json", "x-dsh-workbuddy-guard-key": status?.loginKey ?? "" },
            body: JSON.stringify({ action: "begin", provider: active }),
          })
          if (!res.ok) throw new Error("HTTP " + res.status)
          const doc = await res.json()
          if (!mounted.current) return
          if (doc?.status === "pending" && doc.authUrl) {
            setLoginPending({ url: doc.authUrl, state: doc.state })
            // The same browser authorization as the original settings card.
            // Keep a visible link as fallback when the popup is blocked.
            try {
              const popup = window.open("about:blank", "_blank")
              if (popup) {
                loginWindow.current = popup
                try { popup.opener = null } catch {}
                popup.location.replace(doc.authUrl)
              }
            } catch {}
          } else {
            setActionError(doc?.error ? String(doc.error) : "无法开始登录，请稍后重试。")
          }
        } catch {
          if (mounted.current) setActionError("无法开始登录，请稍后重试。")
        } finally {
          if (mounted.current) { setBusy(false); setBusyAction(null) }
        }
      }

      const cancelLogin = async () => {
        const pending = loginPending
        if (!pending) return
        const popup = loginWindow.current
        loginWindow.current = null
        try { popup?.close?.() } catch {}
        setLoginPending(null)
        setLoginSlow(false)
        try {
          await fetch(LOGIN_PATH, {
            method: "POST",
            headers: { "content-type": "application/json", "x-dsh-workbuddy-guard-key": status?.loginKey ?? "" },
            body: JSON.stringify({ action: "cancel", provider: active, state: pending.state }),
          })
        } catch {}
      }

      // Poll the pending browser authorization for this edition. A completed
      // login becomes the active account and refreshes quota and models.
      React.useEffect(() => {
        if (!loginPending) return undefined
        let cancelled = false
        const slowTimer = setTimeout(() => {
          if (!cancelled && mounted.current) setLoginSlow(true)
        }, 20_000)
        const timer = setInterval(async () => {
          try {
            const res = await fetch(LOGIN_PATH, {
              method: "POST",
              headers: { "content-type": "application/json", "x-dsh-workbuddy-guard-key": status?.loginKey ?? "" },
              body: JSON.stringify({ action: "poll", provider: active, state: loginPending.state }),
            })
            if (!res.ok) throw new Error("HTTP " + res.status)
            const doc = await res.json()
            if (cancelled || !mounted.current) return
            if (doc?.status === "complete") {
              const popup = loginWindow.current
              loginWindow.current = null
              try { popup?.close?.() } catch {}
              setLoginPending(null)
              setLoginSlow(false)
              await load(true)
            } else if (doc?.status === "error") {
              const popup = loginWindow.current
              loginWindow.current = null
              try { popup?.close?.() } catch {}
              setLoginPending(null)
              setLoginSlow(false)
              setActionError(doc?.error ? "登录失败：" + String(doc.error) : "登录失败，请稍后重试。")
            }
          } catch {
            // A transient poll failure is not a failed login: keep polling.
          }
        }, 2500)
        return () => { cancelled = true; clearTimeout(slowTimer); clearInterval(timer) }
      }, [loginPending, active, load, status?.loginKey])

      const header = h("header", { className: "wbx-header" },
        h("div", { className: "wbx-brand" },
          h("div", { className: "wbx-mark" }, h(WorkBuddyGlyph, { size: 25 })),
          h("div", { style: { minWidth: 0 } },
            h("h1", { className: "wbx-h1" }, "WorkBuddy 连接器 · 限流提醒副本"),
            h("div", { className: "wbx-sub" }, "账号额度与可用模型", status?.version ? ` · v${status.version}` : ""))),
        h("div", { className: "wbx-actions" },
          updatedAt
            ? h("span", { className: "wbx-meta" }, "更新于 " + new Date(updatedAt).toLocaleTimeString("zh-CN", { hour12: false }))
            : null,
          h("button", {
            type: "button", className: "wbx-btn", disabled: busy || loading,
            onClick: () => void refresh(), title: "重新读取账号额度与模型目录",
          },
            h("svg", { className: busy ? "wbx-spin" : "", width: 14, height: 14, viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true", focusable: "false" },
              h("path", { d: "M13.2 6.1A5.5 5.5 0 1 0 13.5 9.5M13.2 2.8v3.3H9.9", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" })),
            busy && busyAction === "refresh" ? "刷新中…" : "刷新")))

      if (!status) {
        return h("div", { className: "wbx-page", "data-wbx": "page" },
          h("style", null, wbxCss),
          h("div", { className: "wbx-shell" }, header,
            loadError
              ? h("div", { className: "wbx-empty", role: "alert" },
                  h("strong", null, "暂时无法读取 WorkBuddy 状态"),
                  loadError,
                  h("div", { style: { marginTop: 12 } },
                    h("button", { type: "button", className: "wbx-btn", onClick: () => void load() }, "重试")))
              : h(React.Fragment, null,
                  h("div", { className: "wbx-skeleton", "aria-busy": "true" },
                    h("div", { className: "wbx-sk-block", style: { height: 42, width: 190 } }),
                    h("div", { className: "wbx-sk-block", style: { height: 176 } }),
                    h("div", { className: "wbx-sk-block", style: { height: 224 } })),
                  h("div", { className: "wbx-loading" },
                    h("svg", { className: "wbx-spin", width: 16, height: 16, viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true" },
                      h("path", { d: "M8 1.8a6.2 6.2 0 1 1-5.3 3", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" })),
                    "正在读取 WorkBuddy 账号信息…"))))
      }

      const tabs = h("div", { className: "wbx-tabs", role: "tablist", "aria-label": "WorkBuddy 版本" },
        ["workbuddy-guard-global", "workbuddy-guard-cn"].map((id) => {
          const v = status.variants?.[id]
          const on = v?.auth?.state === "signed-in"
          return h("button", {
            key: id, type: "button", role: "tab", className: "wbx-tab",
            "aria-selected": active === id, onClick: () => chooseTab(id),
          },
            h("span", { className: "wbx-dot" + (on ? " on" : status ? "" : " load"), "aria-hidden": "true" }),
            h("span", null, wbxProviderName(id)))
        }))

      const notices = h(React.Fragment, null,
        loadError ? h("div", { className: "wbx-notice", role: "alert" }, loadError) : null,
        actionError ? h("div", { className: "wbx-notice", role: "alert" }, actionError) : null,
        loginPending ? h("div", { className: "wbx-notice wbx-login-wait", role: "status" },
          h("svg", { className: "wbx-spin", width: 15, height: 15, viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true" },
            h("path", { d: "M8 1.8a6.2 6.2 0 1 1-5.3 3", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" })),
          h("span", null, `正在等待${wbxProviderName(active)}浏览器授权…`,
            loginSlow ? " 请在新打开的页面完成登录；若没有自动弹出，可点右侧链接。" : ""),
          h("a", { className: "wbx-link", href: loginPending.url, target: "_blank", rel: "noreferrer" }, "打开登录页"),
          h("button", { type: "button", className: "wbx-btn", onClick: () => void cancelLogin() }, "取消")) : null)

      if (!variant || variant.auth?.state !== "signed-in") {
        const other = active === "workbuddy-guard-global" ? "workbuddy-guard-cn" : "workbuddy-guard-global"
        const otherOn = status.variants?.[other]?.auth?.state === "signed-in"
        return h("div", { className: "wbx-page", "data-wbx": "page" },
          h("style", null, wbxCss),
          h("div", { className: "wbx-shell" }, header, tabs, notices,
            h("div", { className: "wbx-empty", "data-wbx": "signed-out" },
              h("strong", null, `${wbxProviderName(active)}尚未登录`),
              `登录${wbxProviderName(active)}后即可在这里查看账号剩余额度和可用模型。登录成功会自动切回这里。`,
              h("div", { className: "wbx-empty-actions" },
                h("button", { type: "button", className: "wbx-btn primary", disabled: busy || !!loginPending, onClick: () => void beginLogin() },
                  loginPending ? "等待浏览器授权…" : `登录${wbxProviderName(active)}`),
                otherOn
                  ? h("button", { type: "button", className: "wbx-btn", onClick: () => chooseTab(other) }, `查看已登录的${wbxProviderName(other)}`)
                  : null))))
      }

      const auth = variant.auth ?? {}
      const accounts = Array.isArray(variant.accounts) ? variant.accounts : []
      const activeAccount = accounts.find((a) => a.active) ?? accounts[0]
      const accountName = auth.nickname ?? activeAccount?.nickname ?? variant.appName ?? auth.uidShort ?? activeAccount?.uidShort ?? "WorkBuddy"
      const initial = Array.from(String(accountName).trim())[0] ?? "W"
      const regionName = wbxProviderName(active)
      const accountSub = [auth.domain ? auth.domain : null, auth.expiresAtMs ? `登录有效期至 ${timeText(auth.expiresAtMs)}` : null].filter(Boolean).join(" · ")

      const credits = variant.credits
      const creditAccounts = Array.isArray(credits?.accounts) ? credits.accounts : []
      const creditsError = variant.creditsError
      const creditSum = creditAccounts.reduce((sum, a) => sum + (wbxValue(a.remain) ?? 0), 0)
      const capacitySum = creditAccounts.reduce((sum, a) => sum + (wbxValue(a.size) ?? 0), 0)
      const remaining = wbxValue(credits?.total) ?? (credits ? creditSum : undefined)
      const capacity = wbxValue(credits?.totalSize) ?? (credits ? capacitySum : undefined)
      const remainingPct = wbxPct(remaining, capacity)

      const allModels = Array.isArray(variant.catalog?.models) ? variant.catalog.models : []
      const enabledCount = allModels.filter((m) => m.enabled !== false).length
      const needle = query.trim().toLowerCase()
      const shownModels = needle === ""
        ? allModels
        : allModels.filter((m) => `${m.name ?? ""} ${m.id ?? ""}`.toLowerCase().includes(needle))
      const variantIssue = variant.issue ? (L.issues?.[variant.issue] ?? String(variant.issue)) : null
      const securityNotice = auth.accountRestricted ? L.accountRestricted : auth.sessionStale ? L.sessionStale : null
      const activeHash = activeAccount?.hash ?? ""
      const nowMs = Date.now()
      const cooldownOf = (account) => (typeof account?.resetAtMs === "number" && account.resetAtMs > nowMs ? account.resetAtMs : 0)
      const remainText = (ms) => {
        const diff = ms - nowMs
        if (diff <= 0) return "已恢复可用"
        if (diff < 60_000) return "不到 1 分钟后恢复"
        if (diff < 3_600_000) return `约 ${Math.ceil(diff / 60_000)} 分钟后恢复`
        return `约 ${Math.floor(diff / 3_600_000)} 小时 ${Math.round((diff % 3_600_000) / 60_000)} 分钟后恢复`
      }
      const cooldownAccounts = accounts.filter((a) => cooldownOf(a) > 0)
      const accountLabel = (account) => `${account.nickname ?? account.uidShort ?? "WorkBuddy"}${account.expired ? " · 登录已过期" : ""}${cooldownOf(account) ? ` · ${timeText(cooldownOf(account))} 恢复` : ""}`

      const accountCard = h("article", { className: "wbx-card", "data-wbx": "account" },
        h("div", { className: "wbx-kicker" }, h("span", { className: "wbx-dot on", "aria-hidden": "true" }), "当前账号"),
        h("div", { className: "wbx-account-main" },
          h("div", { className: "wbx-avatar", "aria-hidden": "true" }, initial),
          h("div", { className: "wbx-account-text" },
            h("div", { className: "wbx-account-name", title: String(accountName) }, String(accountName)),
            accountSub ? h("div", { className: "wbx-account-sub" }, accountSub) : null)),
        h("div", { className: "wbx-badges", style: { marginTop: 14 } },
          h("span", { className: "wbx-pill good" }, "已登录"),
          h("span", { className: "wbx-pill" }, regionName),
          accounts.length > 1 ? h("span", { className: "wbx-pill" }, `已保存 ${accounts.length} 个账号`) : null,
          activeAccount?.expired ? h("span", { className: "wbx-pill" }, "账号已过期") : null),
        h("div", { className: "wbx-account-tools" },
          accounts.length > 0
            ? h("label", { className: "wbx-select-wrap" },
                h("span", { style: { position: "absolute", width: 1, height: 1, overflow: "hidden", clipPath: "inset(50%)" } }, "切换账号"),
                h("select", {
                  className: "wbx-select", "aria-label": "切换账号", title: "切换当前账号",
                  value: activeHash, disabled: busy || !!loginPending,
                  onChange: (e) => { if (e.target.value !== activeHash) void switchAccount(e.target.value) },
                }, accounts.map((account) => h("option", { key: account.hash, value: account.hash }, accountLabel(account)))),
                h("svg", { className: "wbx-select-chevron", width: 12, height: 12, viewBox: "0 0 12 12", fill: "none", "aria-hidden": "true" },
                  h("path", { d: "m2.5 4.5 3.5 3.5 3.5-3.5", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" })))
            : null,
          h("button", {
            type: "button", className: "wbx-btn", disabled: busy || !!loginPending,
            onClick: () => void beginLogin(), title: `登录${regionName}的另一个账号`,
          }, accounts.length > 0 ? "添加账号" : `登录${regionName}`),
          busy && busyAction === "account" ? h("span", { className: "wbx-hint", role: "status" }, "正在切换账号并更新额度…") : null),
        variantIssue || securityNotice ? h("div", { className: "wbx-inline-error" }, variantIssue ?? securityNotice) : null,
        h("div", { className: "wbx-cooldown", "data-wbx": "cooldown" },
          h("div", { className: "wbx-kicker" }, "免费模型生效时间",
            h("span", { className: "wbx-pill", title: "只做记录和提醒，不会拦截请求；免费模型限流通常只影响该模型，其他模型可能仍可用。" }, "仅提醒 · 不拦截")),
          cooldownAccounts.length > 0
            ? h("div", { className: "wbx-cooldown-list" }, cooldownAccounts.map((a) => h("div", { key: "cd-" + a.hash, className: "wbx-cooldown-state", "data-wbx-cooldown": a.hash },
                h("span", { className: "wbx-pill warn" }, (a.nickname ?? a.uidShort ?? "WorkBuddy") + (a.active ? " · 当前" : "")),
                h("span", null, `${wbxDateTime(cooldownOf(a))} 恢复`),
                h("span", { className: "wbx-hint" }, remainText(cooldownOf(a)) + (a.cooldownSource === "auto" ? " · 自动识别自报错" : " · 手动设置") + (a.cooldownModel ? ` · ${a.cooldownModel}` : "")),
                h("button", {
                  type: "button", className: "wbx-btn", disabled: cooldownBusy,
                  style: { height: 26, padding: "0 10px", fontSize: 12 },
                  title: "清除这个账号的生效时间记录",
                  onClick: () => void clearCooldown(a.hash),
                }, "清除"))))
            : h("div", { className: "wbx-hint" }, activeAccount?.expired ? "当前账号登录已过期。" : "当前没有账号处于免费模型限流期。"),
          h("div", { className: "wbx-cooldown-edit" },
            h("input", {
              type: "text", className: "wbx-search wbx-cooldown-input", value: cooldownDraft,
              "aria-label": "免费模型恢复可用时间",
              placeholder: "粘贴报错，或输入 2026-12-18 00:26:23",
              onChange: (e) => setCooldownDraft(e.target.value),
              onKeyDown: (e) => { if (e.key === "Enter") { e.preventDefault(); void saveCooldown(activeHash, cooldownDraft) } },
            }),
            h("button", {
              type: "button", className: "wbx-btn primary", disabled: cooldownBusy || cooldownDraft.trim() === "" || !activeHash,
              title: "把恢复时间记到当前账号后面",
              onClick: () => void saveCooldown(activeHash, cooldownDraft),
            }, cooldownBusy ? "保存中…" : `记为当前账号生效时间`)),
          cooldownNote
            ? h("div", { className: cooldownNote.tone === "bad" ? "wbx-inline-error" : "wbx-hint", role: "status", "data-wbx-cooldown-note": cooldownNote.tone }, cooldownNote.text)
            : null,
          h("div", { className: "wbx-hint" },
            "发送免费模型（如 DeepSeek-V4.1-Flash 0.00×）被限流时，会自动识别报错里的恢复时间并记到该账号后面；没识别到，就把报错整段粘贴到上面，或直接输入时间。")))

      const creditCard = h("article", { className: "wbx-card", "data-wbx": "credits", "aria-label": "剩余额度" },
        h("div", { className: "wbx-kicker" }, "剩余额度",
          creditsError && credits ? h("span", { className: "wbx-pill" }, "上次读取的数据") : null),
        credits && remaining !== undefined
          ? h(React.Fragment, null,
              h("div", { className: "wbx-credit-top" },
                h("div", { className: "wbx-credit-number" },
                  h("span", { className: "wbx-big" }, wbxNumberText(remaining)),
                  h("span", { className: "wbx-unit" }, "可用")),
                capacity !== undefined && capacity > 0
                  ? h("span", { className: "wbx-credit-total" }, "总额度 " + wbxNumberText(capacity))
                  : null),
              remainingPct !== undefined
                ? h(React.Fragment, null,
                    h("div", { className: "wbx-progress", role: "progressbar", "aria-label": "剩余额度占比", "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": Math.round(remainingPct) },
                      h("span", { style: { width: `${remainingPct}%` } })),
                    h("div", { className: "wbx-progress-caption" },
                      h("span", null, `剩余占比 ${Math.round(remainingPct)}%`),
                      h("span", null, `已用 ${Math.max(0, 100 - Math.round(remainingPct))}%`)))
                : null,
              creditAccounts.length === 0 ? h("div", { className: "wbx-hint", style: { marginTop: 10 } }, "当前账号暂无套餐额度明细") : null,
              creditsError ? h("div", { className: "wbx-inline-error" }, L.creditsError + creditsError) : null)
          : h(React.Fragment, null,
              h("div", { className: "wbx-credit-top" },
                h("span", { className: "wbx-big" }, creditsError ? "—" : "…"),
                h("span", { className: "wbx-unit" }, creditsError ? "额度暂不可用" : "正在读取额度")),
              creditsError
                ? h("div", { className: "wbx-inline-error" }, L.creditsError + creditsError)
                : h("div", { className: "wbx-hint", style: { marginTop: 10 } }, "点击右上角刷新，重新读取账号额度。"),
              creditsError
                ? h("div", { style: { marginTop: 10 } },
                    h("button", { type: "button", className: "wbx-btn", disabled: busy, onClick: () => void refresh() }, busy ? "刷新中…" : "重新读取额度"))
                : null))

      const packages = creditAccounts.length > 0
        ? h("section", { className: "wbx-section", "data-wbx": "packages" },
            h("div", { className: "wbx-section-head" },
              h("h2", { className: "wbx-h2" }, "额度明细", h("span", { className: "wbx-count" }, creditAccounts.length)),
              h("span", { className: "wbx-hint" }, "各套餐的剩余额度与有效期")),
            h("div", { className: "wbx-packages" },
              creditAccounts.map((a, i) => {
                const remain = wbxValue(a.remain)
                const size = wbxValue(a.size)
                const pct = wbxPct(remain, size)
                const name = a.packageName ?? "未命名套餐"
                return h("article", { key: `${name}-${i}`, className: "wbx-package" },
                  h("div", { className: "wbx-package-head" },
                    h("div", { style: { minWidth: 0 } },
                      h("div", { className: "wbx-package-name", title: String(name) }, String(name)),
                      a.packageEndTime ? h("div", { className: "wbx-hint" }, `到期 ${a.packageEndTime}`) : null),
                    h("div", { className: "wbx-package-remain" }, wbxNumberText(remain), h("small", null, "/ " + wbxNumberText(size)))),
                  pct !== undefined
                    ? h("div", { className: "wbx-progress", role: "progressbar", "aria-label": `${name} 剩余占比`, "aria-valuemin": 0, "aria-valuemax": 100, "aria-valuenow": Math.round(pct) },
                        h("span", { style: { width: `${pct}%` } }))
                    : null,
                  h("div", { className: "wbx-package-foot" },
                    h("span", null, remain === 0 ? "已用完" : pct !== undefined ? `剩余 ${Math.round(pct)}%` : "剩余额度"),
                    a.cycleEndTime ? h("span", null, `周期至 ${a.cycleEndTime}`) : null))
              })))
        : null

      const modelsSection = h("section", { className: "wbx-section", "data-wbx": "models" },
        h("div", { className: "wbx-section-head" },
          h("div", null,
            h("h2", { className: "wbx-h2" }, "支持的模型", h("span", { className: "wbx-count" }, allModels.length)),
            h("div", { className: "wbx-hint", style: { marginTop: 3 } },
              `已启用 ${enabledCount} 个` + (allModels.length !== enabledCount ? ` · 已停用 ${allModels.length - enabledCount} 个` : "") + " · 模型开关仍在原插件设置中")),
          allModels.length > 0
            ? h("div", { className: "wbx-search-wrap" },
                h("svg", { className: "wbx-search-icon", width: 14, height: 14, viewBox: "0 0 16 16", fill: "none", "aria-hidden": "true" },
                  h("circle", { cx: 7, cy: 7, r: 4.5, stroke: "currentColor", strokeWidth: 1.4 }),
                  h("path", { d: "m10.4 10.4 3.1 3.1", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round" })),
                h("input", {
                  type: "search", className: "wbx-search", placeholder: "搜索模型名称或 ID",
                  "aria-label": "搜索模型", value: query, onChange: (e) => setQuery(e.target.value),
                }))
            : null),
        variant.catalog?.error ? h("div", { className: "wbx-notice" }, L.catalogError + variant.catalog.error) : null,
        allModels.length === 0
          ? h("div", { className: "wbx-empty" }, h("strong", null, "暂无模型目录"), "当前账号尚未返回可用模型，点击右上角刷新重试。")
          : shownModels.length === 0
            ? h("div", { className: "wbx-empty" }, h("strong", null, "没有匹配的模型"), `没有名称或 ID 包含“${query.trim()}”的模型。`)
            : h("div", { className: "wbx-models" }, shownModels.map((m) => h(WorkBuddyModelCard, { key: m.id, model: m }))))

      return h("div", { className: "wbx-page", "data-wbx": "page" },
        h("style", null, wbxCss),
        h("div", { className: "wbx-shell" },
          header, tabs, notices,
          h("div", { className: "wbx-overview" }, accountCard, creditCard),
          packages,
          modelsSection))
    }

    function WorkBuddyCard() {
      const [open, setOpen] = React.useState(false)
      const [active, setActive] = React.useState("workbuddy-guard-global")
      const [status, setStatus] = React.useState(null)
      const [loadError, setLoadError] = React.useState(null)
      const [loading, setLoading] = React.useState(false)
      const loadId = React.useRef(0)
      React.useEffect(() => () => { loadId.current++ }, [])

      const load = React.useCallback(async () => {
        const requestId = ++loadId.current
        setLoading(true)
        try {
          const res = await fetch(STATUS_PATH, { headers: { accept: "application/json" } })
          if (!res.ok) throw new Error(String(res.status))
          const doc = await res.json()
          if (requestId !== loadId.current) return
          if (isStatus(doc)) { setStatus(doc); setLoadError(null) }
          else setLoadError(L.errorLoad)
        } catch {
          if (requestId === loadId.current) setLoadError(L.errorLoad)
        } finally {
          if (requestId === loadId.current) setLoading(false)
        }
      }, [])

      // The status is cheap (it reads the cached catalog and the stored
      // credential — never the upstream), and the collapsed header shows the
      // sign-in state, so it is loaded whether the card is open or not.
      React.useEffect(() => {
        void load()
        const timer = setInterval(() => void load(), 60_000)
        return () => clearInterval(timer)
      }, [load])

      const variant = status?.variants?.[active]
      /** A tab's dot: green when that edition has usable models, amber while loading. */
      const dotClass = v => (v?.auth?.state === "signed-in" && v.available !== false ? "wb-dot wb-dot-on" : status === null ? "wb-dot wb-dot-load" : "wb-dot")

      return h("div", { className: "wb-card" },
        h("style", null, css),
        h("button", { type: "button", className: "wb-head", onClick: () => setOpen((v) => !v), "aria-expanded": open },
          h("span", null,
            h("span", { className: "wb-title" }, L.title),
            h("div", { className: "wb-sub" }, L.subtitle, status?.version ? ` · v${status.version}` : null)),
          variant?.auth?.state === "signed-in"
            ? h("span", { className: "wb-badge wb-good" }, variant.auth.nickname ?? variant.displayName)
            : status
              ? h("span", { className: "wb-badge" }, L.signedOut)
              : null,
          h("span", { className: `wb-chev${open ? " wb-open" : ""}`, "aria-hidden": "true" }, "›")),
        open ? h("div", { className: "wb-body" },
          h("div", { className: "wb-tabs", role: "tablist", "aria-label": L.title },
            h("button", { type: "button", role: "tab", className: "wb-tab", "aria-selected": active === "workbuddy-guard-global", onClick: () => setActive("workbuddy-guard-global") },
              h("span", { className: dotClass(status?.variants?.["workbuddy-guard-global"]), "aria-hidden": "true" }),
              h("span", null, L.tabGlobal)),
            h("button", { type: "button", role: "tab", className: "wb-tab", "aria-selected": active === "workbuddy-guard-cn", onClick: () => setActive("workbuddy-guard-cn") },
              h("span", { className: dotClass(status?.variants?.["workbuddy-guard-cn"]), "aria-hidden": "true" }),
              h("span", null, L.tabCN))),
          loadError ? h("div", { className: "wb-error" }, loadError, " ", h("button", { type: "button", className: "wb-button", onClick: () => void load() }, L.retry)) : null,
          status ? h(VariantSection, { key: active, provider: active, status, load, loading }) : h("div", { className: "wb-note" }, loading ? "…" : "—")) : null)
    }

    /**
     * Join the shared 《插件设置》 block with the same rendezvous protocol the
     * sibling connect plugins use: wait for the host's `settings.section`,
     * attach to the existing container when one is registered, otherwise
     * register it (falling back to attaching when a sibling wins the race).
     */
    const SHARED_SECTION_SLOT = "settings.section"
    const SHARED_SECTION_ID = "plugin-settings"
    const SHARED_SECTION_ORDER = 900
    const SHARED_ITEM_SLOT = "plugin-settings.item"
    const SHARED_ITEM_ID = "dsh-workbuddy-guard"
    const SHARED_SECTION_LABEL = "插件设置"

    function PluginSettingsSection(props) {
      return h("ul", {
        style: { display: "flex", flexDirection: "column", gap: 6, padding: 0, listStyle: "none" },
      }, props.renderSlot(SHARED_ITEM_SLOT, {}))
    }

    const inject = ["slots"]

    function apply(ctx) {
      // Native global sidebar row + the page it opens. They are one feature:
      // dispose both together when the plugin is disabled or reloaded. The
      // existing settings card below stays untouched as the place for account
      // management, model switches, check-in and login.
      try {
        const disposeSidebarRow = ctx.slots.inject("sidebar.panellist", () => ctx.slots.register({
          name: "sidebar.panellist",
          id: WBX_PANEL_ID,
          order: 30,
          label: () => "WorkBuddy 限流提醒",
        }, WorkBuddyNavIcon));
        const disposeDashboard = ctx.slots.inject("main", () => ctx.slots.register({
          name: "main",
          key: WBX_PANEL_ID,
        }, WorkBuddyDashboard));
        ctx.effect?.(() => () => {
          try { disposeDashboard?.() } catch (error) { note("dispose-dashboard", error) }
          try { disposeSidebarRow?.() } catch (error) { note("dispose-sidebar", error) }
        }, "dsh-workbuddy-connect: sidebar dashboard");
      } catch (error) {
        console.error("[dsh-workbuddy-connect] could not register the sidebar dashboard:", error)
        note("sidebar-dashboard", error)
      }
      try {
        ctx.slots.inject(SHARED_SECTION_SLOT, () => {
          try {
            /**
             * Register the shared block unless a sibling already owns it.
             *
             * The registrant OWNS the child declaration `plugin-settings.item`,
             * and a slot's entries and its declaration die together: disposing
             * the owner collapses the child slot and cascades every sibling's
             * card away with it. That is why disabling whichever connector
             * happened to register the block first used to remove the whole
             * 《插件设置》 entry, taking the still-enabled connectors' cards with
             * it.
             */
            const registerContainer = () => {
              if (ctx.slots.entries(SHARED_SECTION_SLOT).some((entry) => entry.options?.id === SHARED_SECTION_ID)) return undefined
              try {
                return ctx.slots.register({
                  name: SHARED_SECTION_SLOT,
                  id: SHARED_SECTION_ID,
                  order: SHARED_SECTION_ORDER,
                  label: () => SHARED_SECTION_LABEL,
                  children: { [SHARED_ITEM_SLOT]: { kind: "list", scope: "root" } },
                }, PluginSettingsSection)
              } catch (error) {
                // A sibling won the race between the check and the register.
                console.error("[dsh-workbuddy-connect] shared plugin-settings block lost the race; attaching to the winner:", error)
                note("container", error)
                return undefined
              }
            }
            // Depends on the ITEM slot, not the container: the item slot's
            // declaration epoch is what changes when an owner collapses, so
            // this re-fires and re-registers the card after a recovery.
            const disposeItem = ctx.slots.inject(SHARED_ITEM_SLOT, () => ctx.slots.register({
              name: SHARED_ITEM_SLOT,
              id: SHARED_ITEM_ID,
              order: 50,
            }, () => h(WorkBuddyCard)))
            let disposeContainer = registerContainer()
            // Recovery: `settings.section` stays declared by the host, so this
            // subscription outlives a sibling's collapse. Re-adopt the block so
            // the survivors' cards come back without a page reload.
            const unsubscribe = ctx.slots.subscribe(SHARED_SECTION_SLOT, () => {
              disposeContainer = registerContainer() ?? disposeContainer
            })
            return () => {
              unsubscribe()
              disposeItem()
              disposeContainer?.()
            }
          } catch (error) {
            console.error("[dsh-workbuddy-connect] could not register the settings item:", error)
            note("section-inject", error)
          }
        })
      } catch (error) {
        console.error("[dsh-workbuddy-connect] could not register the settings card:", error)
        note("apply", error)
      }
    }

    return { inject, apply }
  },
})
