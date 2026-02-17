# edu-wechat-mini 小程序项目文档

## 项目概述

教育平台微信小程序前端，用户可以浏览课程、查看课程详情、购买课程。

## 技术栈

- **框架**: 微信小程序原生开发
- **基础库**: 3.3.4
- **后端 API**: edu-server（Spring Boot，端口 8080）
- **开发工具**: 微信开发者工具 + Antigravity（代码编写）

## 项目结构

```
edu-wechat-mini/
├── app.js                          # 小程序入口，存放 globalData（含 baseUrl）
├── app.json                        # 全局配置：页面路由、tabBar、窗口样式
├── app.wxss                        # 全局样式：CSS 变量、通用工具类
├── project.config.json             # 项目配置
├── sitemap.json                    # 站点地图配置
├── images/                         # 图标资源
│   ├── tab-home.png / tab-home-active.png
│   └── tab-mine.png / tab-mine-active.png
├── utils/
│   └── request.js                  # HTTP 请求封装（wx.request + Promise）
├── pages/
│   ├── index/                      # 首页（tabBar 页面）
│   │   ├── index.wxml              #   - 轮播图 + 分类导航 + 课程列表
│   │   ├── index.wxss
│   │   ├── index.js                #   - 加载分类、课程列表、分类筛选
│   │   └── index.json
│   ├── course/detail/              # 课程详情页
│   │   ├── detail.wxml             #   - 封面 + 信息卡片 + 简介 + 购买按钮
│   │   ├── detail.wxss
│   │   ├── detail.js               #   - 加载课程详情、收藏/购买操作
│   │   └── detail.json
│   └── mine/                       # 个人中心（tabBar 页面）
│       ├── mine.wxml               #   - 用户信息 + 功能菜单
│       ├── mine.wxss
│       ├── mine.js
│       └── mine.json
└── docs/
    └── PROJECT.md                  # 本文档
```

## 页面说明

| 页面 | 路径 | 类型 | 说明 |
|------|------|------|------|
| 首页 | pages/index/index | tabBar | 轮播图 + 课程分类 + 课程列表 |
| 课程详情 | pages/course/detail/detail | 普通页面 | 课程封面、信息、简介、购买按钮 |
| 个人中心 | pages/mine/mine | tabBar | 用户信息、菜单（Demo 占位） |

## 后端 API 依赖

本小程序调用以下后端 API（edu-server）：

| 页面 | API | 说明 |
|------|-----|------|
| 首页 | GET /api/categories | 获取课程分类列表 |
| 首页 | GET /api/courses | 获取课程列表（支持 ?categoryId 筛选） |
| 课程详情 | GET /api/courses/{id} | 获取课程详情 |

## 配置说明

### API 地址配置

在 `app.js` 的 `globalData.baseUrl` 中配置后端地址：
- 开发环境：`http://127.0.0.1:8080`
- 生产环境：`https://your-domain.com`（需 HTTPS + 域名备案）

### 小程序 AppID

在 `project.config.json` 中配置 `appid` 字段。  
Demo 阶段未配置 AppID，使用测试号模式。

## 主题色

通过 CSS 变量统一管理（`app.wxss`）：

| 变量 | 值 | 用途 |
|------|-----|------|
| --primary-color | #4A90D9 | 主色（导航栏、按钮、标签） |
| --text-primary | #333333 | 主要文字 |
| --text-secondary | #666666 | 次要文字 |
| --text-light | #999999 | 辅助文字 |
| --price-color | #e74c3c | 价格文字 |

## 后续扩展计划

以下页面/功能将在正式开发阶段添加：

- **用户登录**：微信授权登录 + 手机号登录
- **课程搜索页**：关键词搜索课程
- **视频播放页**：使用 `<video>` 组件播放课程视频
- **订单页面**：订单列表、订单详情
- **支付流程**：微信支付集成
- **课程核销**：线下课扫码核销
