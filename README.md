# Snoopy Christmas Card

[在线体验](https://little-christmas-post-7m42.cycemily.chatgpt.site/?v=5)

四幕互动圣诞贺卡，支持中英文手写祝福、拖拽贴纸、独立回忆相册、隐藏惊喜和专属分享链接。

## 本地运行

在仓库根目录执行 `python3 build.py`，再用浏览器打开生成的 `Christmas.html`。预览和导出可以离线使用。少数未内嵌的汉字会联网加载霞鹜文楷，加载失败时采用系统字体。

## 分享服务

构建同时生成 Cloudflare Worker 入口 `dist/server/index.js`。部署时将 R2 存储桶绑定为 `BUCKET`。分享接口在同一域名的 `/cards`，单次请求上限为 8 MB。GitHub Pages 无法直接运行该接口。

每次分享会创建独立快照。任何持有链接的人都能查看其中的照片与祝福。仓库不含用户生成的快照。

## 文件

- `story.js` 管理互动、编辑器、回忆相册与分享。
- `index.html` 和 `look.css` 定义页面及适配样式。
- `assets/` 包含 SVG、音频、字体与字体许可。修改素材后重新构建。
- `worker.mjs` 提供页面和快照读写。

角色和录音权利归各自权利人所有。公开分发素材前请确认授权。

## GitHub Pages 与本机草稿

在 Settings → Pages 选择 Deploy from a branch、main 和 /docs。运行 `python3 build.py` 后提交更新的 docs/index.html。此版本通过原站点的 Worker 保存分享快照。

自动草稿保存在浏览器 IndexedDB 内。主页和每个分享链接分开保存，手动选择本机草稿才能恢复。不同浏览器或域名之间不会同步，共用同一浏览器配置的人可以查看本机草稿。仅在点击分享时将快照上传至云端。
