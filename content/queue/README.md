# 云端定时发布队列目录（content/queue）

把提前备好的内容包按 `YYYY-MM-DD_主题.json` 放进此目录并推送到 GitHub 后：
- **GitHub Actions** 会在**每周一、周三、周五 20:00（北京时间）**自动运行（即使你的 Mac 关机也会准时执行）；
- 自动检查到期内容包（`publishDate <= 今天`），将其写入 `content/releases.json`，调用免费的 `edge-tts`（锁定 `zh-CN-XiaoxiaoNeural` 同一温柔女声）补齐任何缺失的离线 MP3，执行全量 0 破图/0 缺音校验，自动递增版本号并推送 `main` 分支；
- **Cloudflare Pages** 检测到推送后 30 秒内自动更新上线到 `https://warm-picture-book.pages.dev`。
