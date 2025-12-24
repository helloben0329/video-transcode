
# 🎬 影片转档使用手册（H.264 + AAC｜Web 全浏览器）

本工具用于 **将客户提供的 MP4 影片，统一转档为「H.264 + AAC」并自动压缩大小**，确保可在 **所有主流浏览器（Chrome / Safari / Firefox / Edge / iOS / Android）** 正常播放。

适合使用场景：
- 大型 Web / RWD 专案
- Vite / Lit / Vue / React 前端专案
- 客户提供来源复杂、编码不统一的影片

---

## ✅ 功能特色

- 🎯 **全浏览器相容**：H.264 + AAC
- 📦 **自动压缩体积**（兼顾画质）
- ⏱️ **依影片长度自动选择 CRF**
- 🚀 支援批次处理
- 🧩 可整合进 npm script / CI pipeline

---

## 📁 专案结构说明

```text
project/
├─ videos/
│  ├─ input/      # 客户给的原始 MP4（不进 Git）
│  ├─ output/     # 转档后的网页用影片（不进 Git）
│  └─ .gitkeep
├─ scripts/
│  └─ transcode-mp4.js
├─ package.json
└─ .gitignore
```

## 前置需求

### macOS 安装 FFmpeg
```bash
brew install ffmpeg
```

## 使用方式

### Step 1：放入影片

将客户给的 .mp4 档案放入 `videos/input/` 文件夹。

### Step 2：运行脚本

```bash
node scripts/transcode-mp4.js
```

