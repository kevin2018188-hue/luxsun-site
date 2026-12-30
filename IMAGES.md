# LUXSUN 网站 — 图片维护说明

这个站的所有图片都在 `assets/img/`。要换图或加图，按下面来。

## 图片文件对照表

| 文件 | 用在哪个区块 | 建议尺寸 | 现在是什么 |
|---|---|---|---|
| `logo.png` | **全站 logo**（顶部导航 + 页脚） | 高度 60-120px，白底/透明底 | FB 主页 logo（占位） |
| `inverter.jpg` | 产品卡（1.2kVA 逆变器） | 1200×900 左右 | 逆变器实拍 |
| `installation-01.jpg` | 安装案例·缩略图 | ≥ 800px 宽 | 家用安装实拍 |
| `installation-02.jpg` | 安装案例·缩略图 | ≥ 800px 宽 | 现场安装 |
| `installation-03.jpg` | 安装案例·缩略图 | ≥ 800px 宽 | 锂电池备份 |
| `installation-04.jpg` | 安装案例·缩略图 | ≥ 800px 宽 | 家用电池系统 |
| `installation-05.jpg` | 安装案例·**主图**（大图） | ≥ 1200px 宽 | 完整安装现场 |
| `installation-06.jpg` | 安装案例·缩略图 | ≥ 800px 宽 | 商用安装 |
| `fb-logo.jpg` | 备用 | 方形 | FB 主页 logo |
| `fb-cover.jpg` | 备用 | 横版 | FB 封面 |

## 换 Logo（最重要）

把你们的官方 logo 命名为 **`logo.png`**，放到 `assets/img/` 覆盖同名文件即可。
（顶部导航和页脚会自动同时更新。最好用白底或透明底的 logo，高度建议 60-120px。）

## 怎么换一张图（最常用）

把新图**覆盖同名文件**即可，不用改代码：

```
把新图拖到  assets/img/installation-05.jpg   → 安装案例主图变了
把新图拖到  assets/img/inverter.jpg         → 1.2kVA 产品图变了
```

> 提示：直接用同名覆盖（如把新图重命名为 `installation-05.jpg` 拖进去）。
> 图片最好是 JPEG，尺寸别小于上表建议值，否则放大模糊。

## 怎么给更多产品配图

产品图由 `js/config.js` 控制。找到对应产品，加一个 `img` 字段：

```js
// 原来（无图）：
{ name: "5kWh Lithium Battery", spec: "48V · LiFePO4", kwh: 5, note: "Standard 48V home storage" }
// 改成（有图）：
{ name: "5kWh Lithium Battery", spec: "48V · LiFePO4", kwh: 5, note: "Standard 48V home storage", img: "assets/img/battery-5kwh.jpg" }
```

然后把图片命名为 `battery-5kwh.jpg` 放进 `assets/img/`。没有 `img` 字段的产品会自动显示一个太阳图标占位。

## 怎么换产品卡文案 / 型号

也在 `js/config.js`：改 `name` / `spec` / `note` 三个字段。卡片会自动更新。

## 怎么换安装案例的说明文字

在 `index.html` 的"Real Installations"区，改每张图的 `<figcaption>` 文字，或 `<img alt="...">`（alt 是给搜索引擎看的描述）。

## 怎么加一张新安装图

1. 图片放 `assets/img/installation-XX.jpg`（继续往下编号）
2. 在 `index.html` 的 `<div class="g-thumbs">` 里加一段：
```html
<figure class="g-item">
  <img src="assets/img/installation-07.jpg" alt="LUXSUN solar installation in Nigeria" loading="lazy">
  <figcaption>你想要的说明</figcaption>
</figure>
```
