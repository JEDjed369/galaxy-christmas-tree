# 专属版 · 星河粒子圣诞树

本项目基于 [zwxll/galaxy-christmas-tree](https://github.com/zwxll/galaxy-christmas-tree) 改动，做成一个**固定文案、无后端、可直接扫码访问**的个人圣诞树静态站点。

- 在线地址：https://jedjed369.github.io/galaxy-christmas-tree/
- 模板原创：**zwxll** · 抖音号 **`Vvxxx1223`**

## 这个版本改了什么

- **固定专属文案**：所有访客扫码/打开页面，看到的是同一份写在代码里的标题与祝福，不再依赖访客浏览器的 `localStorage`，也不再需要登录或后端服务。
- **移除了可编辑入口**：标题、祝福信、祝福者名字、烟花文字都只从 `src/config/personalization.js` 读取，网页里不能改。
- **移除了云端分享和赞赏入口**：不再请求 Supabase，不显示“分享圣诞树”“赞赏二维码”等按钮；分享页 `?s=` 逻辑已删除。
- **字体本地化**：`Great Vibes` 和 `Long Cang` 通过 npm 包随站点一起打包，不再依赖 jsDelivr 外链字体。
- **保留原项目署名**：页面右下角保留模板原创链接；请勿删除或抹除原创署名。
- **移除照片挂件**：不再显示照片上传/管理入口，画布不再出现照片，手势捏合改为撒星光。
- **保留原有互动功能**：粒子圣诞树、4 套主题、音乐、烟花秀、手势交互、移动端横屏等仍可使用。

## 修改你的专属文案

只需改一个文件：`src/config/personalization.js`。

```js
export const PERSONALIZATION = {
  greeting: '页面左上方的大标题',
  blessing: {
    to: '祝福信抬头，例如 TO: 亲爱的你',
    lines: [
      '祝福正文第一行',
      '祝福正文第二行',
    ],
    sender: '落款（可留空，显示在祝福信末尾）',
    fireworkText: '烟花上显示的短文字（留空则不显示）',
  },
};
```

改完后重新构建并推送即可，所有扫码访问者都会看到新文案：

```bash
pnpm build
git add .
git commit -m "update personal greeting"
git push
```

`pnpm build` 会把成品输出到 `docs/`。推送到 `main` 后，
GitHub Pages 直接从 `main` 分支的 `/docs` 目录发布，无需 Actions 或服务器。

## 本地开发

需要 Node.js 22+ 和 pnpm：

```bash
pnpm install
pnpm dev
pnpm test
pnpm build
pnpm preview
```

## 快捷键

| 操作 | 功能 |
| --- | --- |
| 鼠标拖拽 / 单指滑动 | 旋转 3D 视角 |
| 滚轮 / 双指捏合 | 缩放远近 |
| 点击画布 | 撒落 3D 星光粒子与脉冲波纹 |
| `Space` | 暂停 / 继续自动旋转 |
| `I` | 重播开场动画 |
| `X` / `2` | 切换「圣诞树 ↔ 星云散开」 |
| `T` / `1` | 切回圣诞树形态 |
| `Esc` | 停止烟花秀 |
| `M` | 开启 / 静音音乐与音效 |
| `N` | 切换内置圣诞曲目 |
| `R` / `F` / `H` | 重置视角 / 切换全屏 / 收起或展开工具栏 |

## 开源说明与原创署名

原始项目由 **zwxll** 创作，代码与视觉/交互设计版权归原作者所有；抖音号 **`Vvxxx1223`** 有原项目演示与使用教程。

本仓库是基于原项目制作的个人定制部署版，**保留原创署名**。如基于原项目进行二次创作、转载、视频展示或其他用途，请务必明确标注原创来源与作者信息（原 GitHub 仓库及抖音号 `Vvxxx1223`）；未经授权严禁抹除署名、倒卖或违规商用。

- 原项目：https://github.com/zwxll/galaxy-christmas-tree
- 原项目在线体验：https://zwxll.github.io/galaxy-christmas-tree/
