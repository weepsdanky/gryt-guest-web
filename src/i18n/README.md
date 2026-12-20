# 网页语言

- [index.ts](index.ts) 同步加载本地词典，设置页面语言。英文界面文案直接作为键，缺少译文时显示原文。句号和冒号都属于键名。
- [language.ts](language.ts) 管理每个站点的语言偏好，并在自动模式下根据浏览器语言选择简体中文或英文。
- [LanguagePicker.tsx](LanguagePicker.tsx) 是欢迎页、邀请弹窗和设置共用的切换控件。
- [zh-CN.json](zh-CN.json) 存放简体中文翻译。请保留占位符名称。组件用 `useTranslation()` 获取 `t`，只翻译固定界面文案，昵称、频道名和用户消息不要传给翻译函数。设置的定位标识从英文标题生成，翻译只在显示时应用。

修改后运行 `yarn test:i18n`、`yarn test:settings-index` 和 `yarn build`。有可用的 Playwright Chromium 时，可用 `node scripts/check-web-language.mjs https://chat.example.org` 测试网页，替换为你的站点地址。也可以设置 `CHROME_CHANNEL=chrome` 使用已安装的 Chrome。测试以全新会话预览示例邀请，检查窄屏、切换、刷新和取消，不加入服务器。第二个参数可指定不同的服务器主机名。

Docker 访客模式在容器启动时将配置写入 HTML，避免单独请求 /config.js 失败时触发账号登录。对默认简体中文的 Docker 站点，用 `GRYT_TEST_INLINE_CONFIG=true` 运行上述浏览器测试，模拟英文浏览器无法下载单独的配置文件。
