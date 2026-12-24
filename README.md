# 秘密花园 · 手机网页版

PICO 空间应用「秘密花园」的手机浏览器版本，扫码即玩，无需安装。头显版在 [pico-secret-garden-app-liz](https://github.com/zhan43000-ops/pico-secret-garden-app-liz)，两者代码相互独立。

- 在线地址：https://zhan43000-ops.github.io/secret-garden-web/
- 操作：左侧摇杆行走，右侧滑动看四周，点击垃圾或「拾起」按钮让它开花；第二章上滑抛花。
- 技术：Three.js + Spark（高斯泼溅）+ Vite

```bash
npm install
npm run dev     # 本地预览 http://localhost:5199
npm run build   # 输出到 dist/
```

推送到 `main` 后，GitHub Actions 会自动构建并更新在线网页。

## 代码

| 文件 | 内容 |
|---|---|
| `index.html`、`src/style.css` | 页面结构、按钮和布局 |
| `src/main.js` | 流程、菜单、加载 |
| `src/garden.js` | 花园：行走、乘船、游泳、拾取 |
| `src/subway.js` | 列车：双手、绘本、投影 |
| `src/room.js` | 第二章：房间、抛花、漩涡、相机模式 |
| `src/input.js`、`src/ui.js` | 触摸与摇杆；提示、对话框、小地图 |
| `src/flowers.js`、`src/audio.js` | 花的造型与动画；声音 |
| `src/data/interact.json`、`glows.json` | 垃圾位置与花的种类；灯光位置（复制自头显版素材） |

调试：`?s=night|garden|day|room` 直达某一段，`&quick` 跳过等待，`&debug` 开放 `window.sg`。`tools/dev-test.js` 是模拟手指的测试脚本，用时临时复制到 `public/`。

## 重新生成素材（一般不需要）

`public/` 里已有成品。要从头显版的原始素材重新生成时，先检出头显版仓库（需要 Git LFS），默认放在同级的 `secret-garden-app-ch2/`，或用环境变量 `SRC` 指定位置。

```bash
bash tools/build-media.sh          # 图片、声音，需要 ffmpeg 和 cwebp
node tools/build-splats.mjs        # 花园点云、行走地图；KEEP=300000 可减少点数
node tools/build-painted.mjs       # 塑料盒、塑料瓶
GLB_OUT=/tmp/glb blender -b -P tools/export_models.py
node tools/build-models.mjs /tmp/glb
```
