# 学生奖项记录管理小程序

![Badge](https://img.shields.io/badge/Taro-4.2.0-blue)
![Badge](https://img.shields.io/badge/React-18.3.1-61dafb)
![Badge](https://img.shields.io/badge/License-ISC-green)

一个功能完整的学生竞赛获奖信息管理平台，支持微信小程序和 H5 Web。帮助学生记录、展示和管理各类竞赛获奖成就。

## ✨ 核心功能

- **📋 奖项记录** — 按类别浏览已获奖项，支持快速筛选和删除
- **➕ 智能添加** — 上传证书图片，自动识别关键信息（OCR），手动补充编辑
- **🎨 成就可视化** — ECharts 图表展示获奖统计、部门排名、时间分布
- **👤 身份管理** — 学生端和管理员端分离，支持学生信息编辑
- **🎭 主题系统** — 内置暗黑主题，支持自定义配色方案
- **📤 数据导出** — 支持 CSV 格式导出获奖记录
- **🔄 跨平台** — 同时支持微信小程序和 H5 Web 应用

## 📦 系统要求

- **Node.js** >= 14.0.0
- **npm** >= 6.0.0 或 **yarn** >= 1.22.0
- **taro-cli** (全局安装)

## 🚀 快速开始

### 1. 全局安装 Taro CLI

```bash
npm install -g @tarojs/cli
```

### 2. 克隆或下载项目

```bash
cd taro-app
```

### 3. 安装依赖

```bash
npm install
```

### 4. 开发环境运行

**微信小程序开发者工具预览：**
```bash
npm run dev:weapp
```

### 5. 构建生产版本

**微信小程序构建：**
```bash
npm run build:weapp
```

**H5 Web 构建：**
```bash
npm run build:h5
```

> **💡 可读模式**: 默认编译输出的代码是压缩的（minified），难以阅读。如需生成可读的未压缩代码用于调试，使用 `npm run build:weapp:readable` 或 `npm run dev:weapp:readable`。详见 [READABLE_MODE.md](READABLE_MODE.md)。

## 📁 项目结构

```
taro-app/
├── src/
│   ├── pages/                          # 页面组件
│   │   ├── home/
│   │   │   ├── index.tsx              # 记录列表页面
│   │   │   ├── index.config.ts        # 页面配置
│   │   │   └── index.scss             # 页面样式
│   │   ├── add/
│   │   │   ├── index.tsx              # 添加记录页面（含图片上传+OCR）
│   │   │   └── index.config.ts
│   │   ├── card/
│   │   │   ├── index.tsx              # 成就卡片可视化页面
│   │   │   └── index.config.ts
│   │   └── admin/
│   │       ├── index.tsx              # 管理员/个人信息页面
│   │       └── index.config.ts
│   ├── components/
│   │   └── ec-canvas/
│   │       └── index.tsx              # ECharts 容器组件
│   ├── store/
│   │   ├── index.tsx                  # 全局状态管理（React Context）
│   │   └── auth.ts                    # 认证状态管理
│   ├── styles/
│   │   ├── themes.ts                  # 主题配置和色彩系统
│   │   └── app.scss                   # 全局样式
│   ├── utils/
│   │   └── csvExport.ts               # CSV 导出工具函数
│   ├── app.tsx                        # 应用根组件
│   ├── app.config.ts                  # 应用全局配置
│   └── app.scss                       # 应用全局样式
├── config/
│   └── index.ts                       # Taro 编译配置
├── dist/                              # 构建输出目录（自动生成）
├── package.json                       # 项目依赖和脚本
└── tsconfig.json                      # TypeScript 配置
```

## 🎯 功能说明

### 📋 首页 - 记录列表 (`pages/home/`)

展示所有获奖记录，支持分类筛选。

**核心功能：**
- ✅ 分类标签页：全部、科创竞赛、文化艺术、体育竞技、社会实践
- ✅ 记录卡片：显示证书图片、奖项名称、等级、获奖日期
- ✅ 快速删除：点击卡片右上角删除按钮，确认后移除记录
- ✅ 空状态：暂无记录时显示提示

**使用场景：**
- 学生查看自己的获奖成就
- 管理员审核学生提交的记录
- 快速浏览特定类别的获奖项

### ➕ 添加页面 - 智能记录 (`pages/add/`)

三步流程添加新的获奖记录。

**工作流程：**

1. **上传阶段** (`upload`)
   - 点击上传证书图片
   - 支持拍照或选择相册

2. **识别阶段** (`scanning`)
   - 上传后自动进行 OCR 识别（模拟 2 秒）
   - 提示"数据提取成功"

3. **编辑阶段** (`form`)
   - 系统自动填充识别到的信息：
     - 竞赛名称
     - 奖项等级
     - 获奖日期
     - 奖项级别
   - 手动补充/修改其他字段：
     - 所属类别
     - 学生信息（学号、姓名、专业、班级）
     - 项目详情（作品名、团队名、团队规模、指导教师）
     - 备注说明

**表单字段说明：**

| 字段              | 类型   | 必填 | 说明                                      |
| ----------------- | ------ | ---- | ----------------------------------------- |
| `competitionName` | String | ✅    | 竞赛名称，如"全国大学生挑战杯"            |
| `awardLevel`      | String | ✅    | 奖项等级，如"一等奖"                      |
| `date`            | String | ✅    | 获奖日期，格式 YYYY-MM-DD                 |
| `category`        | Enum   | ✅    | 类别：科创竞赛/文化艺术/体育竞技/社会实践 |
| `studentId`       | String | ✅    | 学生学号                                  |
| `studentName`     | String | ✅    | 学生姓名                                  |
| `major`           | String | ✅    | 专业                                      |
| `className`       | String | ✅    | 班级                                      |
| `workName`        | String | ❌    | 项目作品名称                              |
| `teamName`        | String | ❌    | 团队名称                                  |
| `teamSize`        | Number | ❌    | 团队规模                                  |
| `advisor`         | String | ❌    | 指导教师                                  |
| `rank`            | String | ❌    | 排名                                      |
| `level`           | String | ❌    | 奖项级别（校级/省级/国家级）              |
| `remarks`         | String | ❌    | 备注                                      |

### 🎨 卡片页面 - 成就展示 (`pages/card/`)

可视化展示获奖统计数据。

**图表类型：**
- 📊 **分类饼图** — 各类别获奖数量占比
- 📈 **部门排行** — 各部门获奖数统计
- 📅 **时间分布** — 获奖时间趋势

**主题切换：**
- Apple (蓝色主题)
- Material Design 3 (紫色主题)
- Notion (灰色主题)
- Framer (彩色主题)
- Linear (极简黑白)

### 👤 管理页面 - 身份管理 (`pages/admin/`)

分学生端和管理员端。

**学生端：**
- 查看个人信息
- 编辑基本信息
- 查看提交的记录统计

**管理员端：**
- 审核学生提交的记录
- 批量操作（导出、删除）
- 系统设置

## 💾 数据模型

### AwardRecord

```typescript
interface AwardRecord {
  // 唯一标识
  id: string;

  // 奖项分类
  category: "科创竞赛" | "文化艺术" | "体育竞技" | "社会实践";

  // 奖项信息
  competitionName: string;  // 竞赛名称
  awardLevel: string;       // 奖项等级（一等奖、二等奖等）
  date: string;             // 获奖日期 (YYYY-MM-DD)
  image: string;            // 证书图片 URL

  // 学生信息
  studentId: string;        // 学号
  studentName: string;      // 姓名
  major: string;            // 专业
  className: string;        // 班级

  // 可选字段
  workName?: string;        // 项目/作品名称
  teamName?: string;        // 团队名称
  teamSize?: number;        // 团队人数
  advisor?: string;         // 指导教师
  rank?: string;            // 名次
  level?: string;           // 奖项级别（校级/省级/国家级）
  remarks?: string;         // 备注
  teamMembers?: string;     // 团队成员名单
}
```

### 状态管理 (Store Context)

```typescript
interface StoreContextType {
  records: AwardRecord[];                                    // 所有记录
  addRecord: (record: Omit<AwardRecord, "id">) => void;    // 添加记录
  updateRecord: (id: string, record: Partial<AwardRecord>) => void;  // 更新记录
  deleteRecord: (id: string) => void;                       // 删除记录
}
```

## 🎨 主题系统

项目使用自定义主题系统，支持深色和浅色模式。

### 主题配置 (`src/styles/themes.ts`)

```typescript
// 获取当前主题颜色
const colors = getThemeColors();

// 包含字段
{
  bg: string;              // 背景色
  surface: string;         // 表面色
  surfaceElevated: string; // 提升表面色
  border: string;          // 边框色
  text: string;            // 文本色
  textMuted: string;       // 浅文本色
  primary: string;         // 主色调
  primaryText: string;     // 主色文本
  radius: string;          // 圆角半径
  font: string;            // 字体堆栈
}
```

### 自定义主题

编辑 `src/styles/themes.ts` 修改全局色彩：

```typescript
function getThemeColors() {
  // 深色主题（默认）
  return {
    bg: '#0a0a0a',
    surface: '#1a1a1a',
    // ... 其他颜色
  }
}
```

## 🛠️ 开发指南

### 添加新页面

1. **创建页面目录：**
   ```bash
   mkdir src/pages/mypage
   ```

2. **创建文件：**
   - `index.tsx` — 页面组件
   - `index.config.ts` — 页面配置
   - `index.scss` — 页面样式

3. **在 `app.config.ts` 中注册：**
   ```typescript
   export default defineAppConfig({
     pages: [
       'pages/home/index',
       'pages/mypage/index'  // ← 新增
     ]
   })
   ```

### 使用全局状态

```typescript
import { useStore } from '../../store'

export default function MyComponent() {
  const { records, addRecord, deleteRecord } = useStore()
  
  // 使用状态...
}
```

### 使用主题颜色

```typescript
import { getThemeColors } from '../../styles/themes'

const t = getThemeColors()
const style = {
  backgroundColor: t.bg,
  color: t.text,
  borderRadius: t.radius
}
```

### 导出数据为 CSV

```typescript
import { exportRecordsToCSV } from '../../utils/csvExport'

// 导出所有记录
exportRecordsToCSV(records)
```

## 📱 部署说明

### 微信小程序部署

1. **构建项目：**
   ```bash
   npm run build:weapp
   ```

2. **使用微信开发者工具：**
   - 打开微信开发者工具
   - 选择项目目录（`taro-app`）
   - 配置 AppID 和项目设置
   - 点击"上传"提交审核

3. **项目配置文件：**
   - 修改 `project.config.json` 中的 `appid` 字段

### H5 Web 部署

1. **构建项目：**
   ```bash
   npm run build:h5
   ```

2. **生成的文件在 `dist/h5/` 目录**

3. **部署到服务器：**
   ```bash
   # 例如部署到 Nginx
   cp -r dist/h5/* /var/www/html/awards-tracker/
   ```

4. **配置 Web 服务器路由（支持 SPA）：**
   ```nginx
   location / {
     try_files $uri $uri/ /index.html;
   }
   ```

## 🔒 数据存储

### 当前实现

- **本地存储** — 使用 React State + Context，数据存储在内存中
- **持久化** — 每次刷新后丢失（开发环境）

### 生产环保

建议集成后端 API：

```typescript
// 获取记录列表
GET /api/awards
// 响应: { data: AwardRecord[] }

// 添加记录
POST /api/awards
// 请求体: Omit<AwardRecord, "id">
// 响应: { id: string }

// 删除记录
DELETE /api/awards/:id
```

## 📊 性能优化

- ✅ 代码分割 — Webpack 5 自动分离 common chunks
- ✅ 图片优化 — 使用 Unsplash 外链图片，支持 WebP
- ✅ 虚拟列表 — 长列表已使用 ScrollView 优化
- ✅ 懒加载 — 页面切换时动态导入

## 🧪 代码质量

### 运行 ESLint

```bash
npm run lint
```

### 代码风格

- **语言** — TypeScript 5.2
- **框架** — React 18.3 (Hooks)
- **样式** — SCSS + 内联样式
- **代码格式** — 2 空格缩进

## 🐛 常见问题

### Q: 如何添加真实的 OCR 功能？

A: 集成云服务 API（如阿里云 OCR、百度 OCR）：

```typescript
// 在 pages/add/index.tsx 中
const handleSimulateUpload = async () => {
  // 调用 OCR API
  const result = await alibabaOCR.recognize(imagePath)
  // 填充表单数据
  setFormData(prev => ({
    ...prev,
    competitionName: result.competitionName
  }))
}
```

### Q: 如何接入后端数据？

A: 修改 `src/store/index.tsx`，使用真实 API：

```typescript
const addRecord = async (record: Omit<AwardRecord, "id">) => {
  const response = await fetch('/api/awards', {
    method: 'POST',
    body: JSON.stringify(record)
  })
  const { id } = await response.json()
  setRecords([{ ...record, id }, ...records])
}
```

### Q: 如何自定义主题？

A: 编辑 `src/styles/themes.ts` 的 `getThemeColors()` 函数，修改颜色值。

### Q: 支持离线使用吗？

A: 当前版本需要网络才能加载图片和 ECharts。可集成 Service Worker 实现离线支持。


---

**最后更新：** 2026-05-18

**Taro 版本：** 4.2.0 | **React 版本：** 18.3.1 | **Node 版本：** 14.0.0+
