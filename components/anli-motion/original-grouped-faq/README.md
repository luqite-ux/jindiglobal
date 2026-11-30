# 分组 FAQ

零依赖组件。直接打开 preview.html 查看与网页、MCP 相同的默认效果。预览包含原生 details 回退，禁用 JavaScript 仍可阅读。独立嵌入如需同样回退，可复制 preview.html 中自定义元素内部的静态内容，按实际配置同步更新；元素升级后 Shadow DOM 会接管显示。

独立接入：将 component.js 放入自己的项目，加载一次 <script src="./component.js"></script>，再加入 <original-grouped-faq></original-grouped-faq>。React/Next.js 可在客户端挂载后 import 此文件；每个实例独立。不要同时内联和重复加载源码。

通过元素.setAttribute('config', JSON.stringify(config)) 设置 config.json 同结构的文案与 groups；支持动态替换，替换会重置展开状态。字符串作为文本渲染，不执行 HTML。限制最多 12 组、每组 30 问，答案最多 20000 字符。空 groups 表示不显示问题。

可通过 CSS 设置 original-grouped-faq { --faq-accent: #0f766e; }。组件使用 Shadow DOM 隔离样式；标题、问题、答案需替换为真实业务信息。默认文案仅用于演示。

每组单开，跨组独立。Enter/Space 切换；方向键、Home/End 在组内移动。右侧四主题纵向排列，标题与各组在真实进入视口时分别入场一次，550ms，桌面 24px、手机 10px；减弱动画立即可见。内容初始位于视口内时保持可见。preview.html 使用固定高度、独立滚动且到边界不串滚的预览区；点击“重新播放”归顶、折叠答案并重置入场。component.js 自身不强制嵌套滚动，接入实际页面可继续使用页面自然滚动；可调用元素.replay() 重播。

保留 LICENSE 和 provenance.json。来源只作为交互参考，未再分发客户源码、品牌或问答。没有外部素材、运行依赖或网络请求。此包的独立机器验收不代表客户生产采用或人工视觉签署。
