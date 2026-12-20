# Gryt Guest Web

这是 [Gryt Chat 客户端](https://github.com/Gryt-chat/client) 的社区分支，重点是让同学从邀请链接直接进入自托管语音房间，一起打游戏、看视频和分享屏幕。

## 本地开发

使用 Node.js 22.18+ 或 24 和 Yarn Classic 1.22。网页开发不需要下载 Electron 二进制文件。

```sh
git clone https://github.com/weepsdanky/gryt-guest-web.git
cd gryt-guest-web
yarn install --frozen-lockfile --ignore-scripts --ignore-engines
yarn vite --host 127.0.0.1
```

打开 [本地网页](http://127.0.0.1:3666/)。想检查邀请弹窗，可以在地址后加 `invite?host=chat.example.org&code=demo`。这是示例地址，实际通话需要一个运行中的 [Gryt Server](https://github.com/Gryt-chat/server)、语音服务和有效邀请。

## 分支改动（2026-12-20）

- 浏览器默认开启 `GRYT_GUEST_WEB`。新访客打开邀请时跳过 OIDC 自动登录和账号服务探测，直接查看邀请。服务器仍会校验邀请码和成员权限。
- 主动登录会先询问是否另开官方网页。邀请码和自托管页面地址不会随这次跳转传过去。配对设备沿用自己的令牌，Electron 继续走桌面登录流程。
- 当服务器和网页使用同一个 HTTPS 域名与端口时，复制的邀请链接留在当前站点。其他服务器沿用官方格式。Docker 版不缓存网页入口和运行时配置，静态资源使用构建生成的文件名。

入口代码见 [访客模式](src/lib/guestWeb.ts)、[账号初始化](src/packages/common/src/auth/keycloak.ts) 和 [邀请链接](src/packages/common/src/utils/invite.ts)。本仓库只包含客户端。线上站点独立部署，合并代码不会自动上线。

## 网页语言

网页提供简体中文和英文。首次打开可在欢迎页或邀请弹窗选择语言。加入服务器后，打开左下角个人菜单，选择「设置」，在标题旁切换。选择保存在当前浏览器的当前站点，切换时无需刷新。桌面版保持英文。

Docker 可用 `GRYT_WEB_LANGUAGE=zh-CN` 指定简体中文，也可设为 `en` 或默认的 `auto`（跟随浏览器）。用户手动选择的语言优先。多个站点可以部署同一份镜像，各自设置默认语言。

翻译从 [src/i18n](src/i18n/README.md) 开始。当前覆盖邀请、入服、聊天、语音、屏幕共享、常用设置和部分管理界面。部分高级功能、第三方组件以及服务器返回的提示仍可能显示英文。

## 测试和协作

```sh
yarn test:i18n
yarn test:settings-index
yarn test:invite-link
yarn test:auth-outage
yarn test:service-status
yarn test:identity-claim
yarn build
```

首次参与可先 fork 本仓库，建功能分支，完成后向 **weepsdanky/gryt-guest-web 的 main** 提交 Pull Request。GitHub 可能默认选中上游，请检查目标仓库。欢迎在 [Issues](https://github.com/weepsdanky/gryt-guest-web/issues) 写下浏览器版本、复现步骤和预期结果。请把真实邀请码、登录参数、密钥和私人消息从截图或日志中去掉。

## 本地 Docker 预览

```sh
docker build -t gryt-guest-web .
docker run --rm -p 127.0.0.1:8080:80 gryt-guest-web
```

如已配置允许当前域名回调的身份服务，可在 Docker 中设置 `GRYT_GUEST_WEB=false` 恢复上游网页登录流程。开发环境的开关位于 [public/config.js](public/config.js)。

---

以下为上游客户端说明。上游发布的镜像和安装包不包含本分支的修改。许可证见 [LICENSE](LICENSE)。

<div align="center">
  <img src="https://raw.githubusercontent.com/Gryt-chat/client/main/public/logo.svg" width="80" alt="Gryt logo" />
  <h1>Gryt Client</h1>
  <p>The Gryt client, for the web and the desktop: one React app, shipped as a browser build and as an Electron app.<br />Built with TypeScript, Vite and <a href="https://github.com/Gryt-chat/ui">@gryt/ui</a>.</p>
  <p>Hosted at <strong><a href="https://app.gryt.chat">app.gryt.chat</a></strong>, or download the desktop app from <a href="https://github.com/Gryt-chat/gryt/releases/latest">Releases</a>.</p>
  <p>
    <a href="LICENSE"><img src="https://img.shields.io/badge/license-AGPL--3.0-968FF8?style=flat-square" alt="License: AGPL-3.0" /></a>
    <a href="https://docs.gryt.chat"><img src="https://img.shields.io/badge/docs-docs.gryt.chat-968FF8?style=flat-square" alt="Docs" /></a>
    <a href="https://ghcr.io/gryt-chat/client"><img src="https://img.shields.io/badge/docker-ghcr.io-968FF8?style=flat-square&logo=docker&logoColor=white" alt="Docker" /></a>
  </p>
</div>

<br />

## Docker

```bash
docker pull ghcr.io/gryt-chat/client:latest
docker run -p 80:80 ghcr.io/gryt-chat/client:latest
```

The entrypoint injects runtime configuration via environment variables:

| Variable | Default | Description |
|----------|---------|-------------|
| `GRYT_OIDC_ISSUER` | `https://auth.gryt.chat/realms/gryt` | OIDC issuer URL |
| `GRYT_OIDC_REALM` | `gryt` | Keycloak realm |
| `GRYT_OIDC_CLIENT_ID` | `gryt-web` | OIDC client ID |
| `GRYT_AUTH_API` | `https://auth.gryt.chat` | Auth API base URL |
| `GRYT_AUTH_CALLBACK_URL` | `https://gryt.chat/auth/callback` | OAuth callback URL (used by Electron login) |

Browse tags at [ghcr.io/gryt-chat/client](https://github.com/Gryt-chat/client/pkgs/container/client).

## Quick start

```bash
yarn install
yarn dev
```

Open **http://localhost:3666**.

## Build

```bash
yarn build
yarn preview
```

## Desktop

The same source builds the Electron app. `electron/` holds the main process,
which is where the tray, auto-updates, global shortcuts, native screen and audio
capture, and the embedded server live. `electron-builder.yml` configures the
AppImage, deb, snap, Windows and macOS builds.

Releases are cut from the [main Gryt repository](https://github.com/Gryt-chat/gryt/releases/latest),
not from here.

## Documentation

Full docs at **[docs.gryt.chat/docs/use](https://docs.gryt.chat/docs/use)**:

- [Audio Processing](https://docs.gryt.chat/docs/use/audio) — noise gate, volume control, visualization
- [Voice Communication](https://docs.gryt.chat/docs/use/voice) — WebRTC, SFU connection, mute/deafen
- [User Interface](https://docs.gryt.chat/docs/use/interface) — components, theming, responsive design

## Issues

Please report bugs and request features in the [main Gryt repository](https://github.com/Gryt-chat/gryt/issues).

## Sponsors

What sponsoring pays for, the tiers, and everyone who has sponsored:
[gryt.chat/sponsors](https://gryt.chat/sponsors). To sponsor:
[GitHub Sponsors](https://github.com/sponsors/Gryt-chat).

The list itself lives in the [Gryt README](https://github.com/Gryt-chat/gryt#sponsors),
in one place rather than ten, so it cannot fall out of step across repositories.

## License

[AGPL-3.0](https://github.com/Gryt-chat/gryt/blob/main/LICENSE) — Part of [Gryt](https://github.com/Gryt-chat/gryt)
