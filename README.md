# 梵净山 · 红云金顶与老金顶 ｜ Mount Fanjing

**[在线游览 · Live tour ↗](https://ironadd.github.io/fanjingshan-3d/)**　·　[模型下载 · Blender + GLB](https://github.com/ironadd/fanjingshan-3d/releases/latest/download/fanjingshan-3d-models.zip)　·　[山河入境 · Explore China in 3D](https://ironadd.github.io/)

走过红云金顶双殿间的天桥，沿山脊寻蘑菇石。<br>
[Stand on the bridge](https://ironadd.github.io/fanjingshan-3d/#bridge) between the two temples of Red Clouds Golden Summit. Switch to the ridge to see the stacked layers of Mushroom Stone up close.

[![从北侧望向红云金顶，释迦殿与弥勒殿隔天桥相望](docs/preview.jpg)](https://ironadd.github.io/fanjingshan-3d/)

从 [天桥](https://ironadd.github.io/fanjingshan-3d/#bridge) 看弥勒殿的木格门，或到 [金顶南侧](https://ironadd.github.io/fanjingshan-3d/#south) 找沿岩壁转折的石阶。顺着承恩寺后的山脊走，经过 [万卷书](https://ironadd.github.io/fanjingshan-3d/#books) 和 [蘑菇石](https://ironadd.github.io/fanjingshan-3d/#mushroom)，可以继续攀登老金顶。

## 选四条路线中的一条

| 线路 | 模型内长度 | 沿途 |
| --- | ---: | --- |
| [索道上站至红云金顶](https://ironadd.github.io/fanjingshan-3d/#cable/walk/1/0) | 895 m | 林间石阶、天街、承恩寺、金刀峡、天桥 |
| [承恩寺至老金顶](https://ironadd.github.io/fanjingshan-3d/#court/walk/2/0) | 1,321 m | 杜鹃坡、万卷书、蘑菇石、月镜岩 |
| [攀金顶过天桥](https://ironadd.github.io/fanjingshan-3d/#climb/walk/3/0) | 189 m | 拜佛台、崖壁铁索、释迦殿、弥勒殿 |
| [两顶之间](https://ironadd.github.io/fanjingshan-3d/#divide/walk/4/0) | 1,509 m | 从老金顶沿山脊下行，过天街转向红云金顶 |

浏览器里可以拖动环绕、滚轮或双指缩放、按左右键切换 19 个视角。进入徒步后按 W / S 移动、A / D 横移、Shift 加速、Esc 退出。可使用屏幕箭头、自动前行和路线高程图。复制地址可以保存当前位置。环境音默认关闭。日出、白天、黄昏、云量与积雪可在光照面板调整。

## 场景和数据

- 以红云金顶附近为中心，局部坐标的 X 指东、Y 向上、Z 指南，单位为米。高度原点约为海拔 2,336 米。网页使用约 36.9 km 见方的地形，GLB 保留核心区约 2 km 见方的山体，Blender 场景另含远山、日光和静态云海。
- 金顶的两座岩峰、层理、风化凹槽、岩缝灌木、灰砖殿宇、石桥和登山径分别建模。Web 版以植被交叉面控制远景开销，GLB 使用立体树冠。网页中的动态天气、行走系统、声音和导航 UI 不随 GLB 导出。
- 本项目由 AI 辅助创作。高程网格无法分辨狭窄岩柱与桥洞，局部地形、建筑、树木和路径均有艺术化调整。实际开放范围、通行方向和步道长度以景区为准。本作品仅供三维游览，不能用于测绘或导航。

## 本地运行与导出

使用 Node.js 20 或更高版本。仓库带有处理好的高程与纹理。

```sh
npm ci
npm run dev
npm run build
npm run export
blender -b --factory-startup -P tools/blender_scene.py -- --glb exports/fanjingshan-3d.glb --samples 36 --width 1920
```

构建时会检查机位、路线、地形、网格索引和步道净空。独立运行测试用 `npm test`。如需重新生成地形，使用安装了 NumPy、Pillow 和 SciPy 的 Python，依次运行 `python tools/terrain.py` 和 `python tools/shade.py`。Blender 场景使用 5.3 版制作，已打包贴图。

## 参考与许可

[保护区生态旅游规划](https://whc.unesco.org/document/166136#page=220) 提供景点与地貌描述。[铜仁网组图](https://www.tongren.gov.cn/2025/0920/339384.shtml) 和 [红云金顶实景](https://commons.wikimedia.org/wiki/File:Buddhist_temple_on_Red_Clouds_Golden_Summit,_Mount_Fanjing,_31_March_2020a.jpg) 用于比对山势、蘑菇石轮廓、屋面及栏杆。参考照片未打包进项目。

原创代码和自制造型采用 [MIT](LICENSE)。Three.js 许可见 [THREE-LICENSE.txt](public/THREE-LICENSE.txt)。Copernicus DEM GLO-30 数据及衍生地形适用其[数据许可和署名要求](public/DATA.txt)，再分发时请一并保留说明。

## 下一站 · Where to next?

<table>
<tr>
<td align="center" width="33%"><a href="https://ironadd.github.io/tianmenshan-3d/"><img width="235" src="https://raw.githubusercontent.com/ironadd/ironadd.github.io/main/assets/tianmenshan.webp" alt="天门山 · Tianmen Mountain"><br><strong>天门山</strong><br><sub>Tianmen Mountain</sub></a><br><a href="https://github.com/ironadd/tianmenshan-3d">源码 · Code</a></td>
<td align="center" width="33%"><a href="https://ironadd.github.io/sanqingshan-3d/"><img width="235" src="https://raw.githubusercontent.com/ironadd/ironadd.github.io/main/assets/sanqingshan.webp" alt="三清山 · Mount Sanqing"><br><strong>三清山</strong><br><sub>Mount Sanqing</sub></a><br><a href="https://github.com/ironadd/sanqingshan-3d">源码 · Code</a></td>
<td align="center" width="33%"><a href="https://ironadd.github.io/zhangjiajie-3d/"><img width="235" src="https://raw.githubusercontent.com/ironadd/ironadd.github.io/main/assets/zhangjiajie.webp" alt="张家界 · Zhangjiajie"><br><strong>张家界</strong><br><sub>Zhangjiajie</sub></a><br><a href="https://github.com/ironadd/zhangjiajie-3d">源码 · Code</a></td>
</tr>
</table>

**[山河入境 · 数字中国 3D 山河](https://ironadd.github.io/)**　·　[查找游线 · Find a route](https://ironadd.github.io/#routes)　·　[系列索引 · All 35 projects](https://github.com/ironadd/ironadd.github.io)

---

**[访问统计说明 · Privacy](https://ironadd.github.io/privacy.html)**　官方演示页只按日期和项目汇总浏览次数，不设置统计 Cookie。自行部署的副本不会上报。

The official demo counts page views by day and project. No analytics cookies. Self-hosted copies do not report.
