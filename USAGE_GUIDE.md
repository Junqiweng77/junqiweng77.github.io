# 站点使用说明（简版）

适合快速上手：文件都是纯 HTML/CSS/JS，没有构建工具和依赖。

## 本地预览
1. 直接双击 `index.html` 在浏览器打开；或
2. 在项目根目录运行：
   ```bash
   python -m http.server 8000
   ```
   打开浏览器访问 `http://localhost:8000` 查看。

## 目录速览
- `index.html`：主页，包含简介、研究方向和成果摘要。
- `about.html`：经历与研究详情。
- `contact.html`：联系方式与留言表单。
- `assets/css/main.css`：全站样式与颜色变量。
- `assets/js/site.js`：移动端导航与表单的简单校验。
- `assets/images/`：头像和站点图标。

## 常改内容
- **基本信息**：在三个 HTML 文件的头部和页脚替换姓名、电话、邮箱、所在单位。
- **简介与研究方向**：修改 `index.html` 中的文案即可，卡片结构简单，每段文字都是常规段落或列表。
- **论文/项目列表**：在 `index.html` 和 `about.html` 的无序列表（`<ul>`）里增删 `<li>`。
- **联系方式**：`contact.html` 中的卡片和表单占位文字，可直接改成自己的需求。

## 调整样式
打开 `assets/css/main.css`，最上方的变量即可快速换色或修改圆角/阴影：
```css
:root {
  --bg: #f4f6fb;
  --surface: #ffffff;
  --text: #0f172a;
  --muted: #4b5563;
  --accent: #0f766e;
  --accent-strong: #0ea5e9;
  --radius: 14px;
}
```
字体使用 Google Fonts 的 Manrope + Noto Sans SC，如需离线可改成本地字体。

## 部署小贴士
- 如果有自己的域名，把 `sitemap.xml`、`robots.txt` 里的 `https://yourwebsite.com` 换成真实域名。
- 确认 `manifest.json` 中的名称、主题色符合你的品牌。
- 建议开启 HTTPS，方便后续接入 PWA 或表单服务。

## 常见问题
 - **导航在手机不展开**：检查 `assets/js/site.js` 是否被加载，或是否有其它脚本报错。
 - **样式没变化**：浏览器可能缓存了旧版，刷新或清理缓存后再看。
 - **中文乱码**：保存文件为 UTF-8（无 BOM），并确保服务器响应头也是 UTF-8。
