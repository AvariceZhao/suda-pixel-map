# 苏州大学像素地图

[打开地图](https://avaricezhao.github.io/suda-pixel-map/) · [天赐庄](https://avaricezhao.github.io/suda-pixel-map/#tcz) · [独墅湖](https://avaricezhao.github.io/suda-pixel-map/#dsh) · [阳澄湖](https://avaricezhao.github.io/suda-pixel-map/#ych) · [未来](https://avaricezhao.github.io/suda-pixel-map/#wl)

![天赐庄校区的秋日晨光](docs/preview.jpg)

一个非官方的苏州大学三维像素地图。四个校区共 108 个可选地点。可以站在钟楼前看落雪，也可以沿着东吴桥，从大草坪走到东区。

## 逛校园

- 拖动旋转，滚轮缩放，右键拖动平移。手机上用双指缩放和平移。点指南针可切换正北俯视。
- 点击建筑、地名或底部图标看近景。打开「建筑」可以按名称、别名或区域搜索。操作指南里有自动游览。
- 点击右上角的时间，拖动时间条或设置每 1、2、5 分钟循环一天。「跟随苏州时间」使用设备时间换算到 UTC+8，按月份选择季节。
- 四季和晴、阴、雨、雪、雾可以自由组合。天气为模拟效果，无需定位或气象接口。
- 在「路线规划」中选择起终点，点「开始漫游」沿路前进。「拍照」可保存不带界面的 PNG。
- 数字键 1 到 4 切换校区，斜杠打开搜索，T 调节时间，R 回到全景，H 隐藏界面，K 拍照，Esc 返回。

## 本地构建

使用 Node.js 20 或更新版本。在项目根目录运行

```sh
npm ci
npm run build
```

将 `docs/` 作为静态站点根目录即可预览。仓库已包含构建产物，可直接运行 `python -m http.server 8080 --directory docs` 并访问 [本地地图](http://localhost:8080)。

- `src/tcz.js`、`dsh.js`、`ych.js`、`future.js` 定义各校区的建筑、道路和地标。
- `src/engine.js`、`models.js`、`heritage.js` 等文件负责场景绘制。`climate.js` 和 `life.js` 控制光照、季节、天气与校园活动。
- `src/itinerary.js` 生成步行路网。`view.js`、`interface.js`、`panels.js` 处理相机与界面。
- `docs/maps/` 中的预渲染图片仅在 WebGL 2 不可用时加载。平面模式支持缩放、平移和路线，不支持自由旋转。
- GitHub Pages 发布源为 `main` 分支的 `/docs`。修改源码后请重新构建并一同提交构建产物。

## 说明与致谢

本项目为个人创作。建筑、道路、距离和步行时间均经过简化，未来校区西侧及二期钟楼位置为示意。请按学校最新指引确认开放范围与实际通行路线。

- 资料来自苏州大学的[校区平面图](https://welcome.suda.edu.cn/_s536/40/fd/c31813a540925/page.psp)、[校园风光](https://www.suda.edu.cn/general_situation/xyfg.jsp)与[苏大航拍](https://xcb.suda.edu.cn/6d/f8/c31026a683512/page.htm)，另参考了[未来校区二期报道](https://finance.sina.com.cn/wm/2026-09-18/doc-inisfiii0184403.shtml)。
- 交互灵感来自[复旦大学像素地图](https://fdumap.gicp.fun/#zj)。校园体素模型与图标由代码绘制。
- 三维渲染使用 [Three.js](https://threejs.org/)，详见 [MIT 许可](docs/three.LICENSE.txt)。
