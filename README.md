# TrinityView.ai - 历史事件时空导航器

**TrinityView.ai** 是一个旨在通过时间和空间两个维度直观展现历史演变的 Web 交互工具。它打破了传统历史学习的枯燥感，让用户能够像通过“谷歌地图”一样在历史的长河中穿梭。

![Version](https://img.shields.io/badge/version-0.1.0--alpha-emerald)
![Tech Stack](https://img.shields.io/badge/tech-Next.js%20%7C%20Tailwind%20%7C%20Leaflet%20%7C%20Zustand-blue)

## 核心特性

- 🕰️ **智能时序导航**：支持从公元前 3000 年到公元后 2100 年的超长跨度，具备平滑滚动、缩放和自动播放功能。
- 🗺️ **复古时空底图**：采用羊皮纸纹理与真实地理地形结合的视觉风格，支持按需加载的高精度 GeoJSON 疆域数据。

### 界面预览

| 主视图 | 动态疆域展示 |
| :---: | :---: |
| ![Main View](docs/screenshots/main_view.png) | ![USA Expansion](docs/screenshots/usa_expansion.png) |

## 快速开始

### 开发环境启动
1. 安装依赖：
   ```bash
   npm install
   ```
2. 运行管理脚本（PowerShell）：
   ```powershell
   .\dev.ps1 start
   ```
3. 访问 [http://localhost:3000](http://localhost:3000)

## 技术架构

- **前端**: Next.js 16 (App Router) + TypeScript
- **地图引擎**: React-Leaflet (Leaflet.js)
- **状态管理**: Zustand
- **动效**: Framer Motion
- **数据格式**: GeoJSON (External files in `/public/data/geo`)

## 未来路线图 (F-XXX)

- [ ] **F-009**: 地图交互增强（点击区域弹出事件详情）
- [ ] **F-010**: 地图年份巨幕水印
- [ ] **F-012**: 自动化高精度地理数据抓取
- [ ] **F-013**: AI 驱动的智能事件探索器（用户输入，AI 自动生成时空路径）

## 贡献

本项目目前处于 Alpha 研发阶段。欢迎通过 GitHub Issue 提交你感兴趣的历史数据集。

---
Produced by Gemini CLI // 2026
