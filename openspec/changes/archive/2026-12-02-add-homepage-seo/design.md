# 首页 SEO 设计与语义审查

## 标题、描述与分享文案

Vite 从根目录的 `index.html` 构建正式首页。现有标题为「马苇 · AI 算法工程师」，页面语言为 `zh-CN`。将下列文案直接写入该文件的 `head`，使只读取 HTML 的客户端也能使用。

| 用途 | 拟用文案 |
| --- | --- |
| 标题 | 马苇（云起水）｜AI 算法工程师与水文研究 |
| 描述 | 马苇（云起水）是一名 AI 算法工程师，研究水文机理与机器学习在径流预报中的应用。这里展示他的径流预报与流域水资源评估成果，以及水文预报智能体研究方向。 |

替换现有 `title`，补充 `meta[name="description"]`。分别将同一文案用于 `og:title` 和 `og:description`，在构建产物中校验一致性。用户确认的分享内容是标题和简介，本次只使用这两个 Open Graph 文本字段。具体预览样式由消费端决定。搜索摘要也可能随查询而变化。[Open Graph 协议](https://ogp.me/) · [Google 搜索摘要说明](https://developers.google.com/search/docs/appearance/snippet)

## 正式首页的语义审查

| 检查项 | 本次提案的实查结果 |
| --- | --- |
| 页面地标 | 渲染后依次存在 header、具名 nav、唯一 main 和 footer。 |
| 标题层级 | 唯一 h1 为「马苇」，研究成果和联系区使用 h2。研究分组是 h3，各篇论文是 h4。 |
| 图像 | 论文图表使用 figure、figcaption 和带替代文字的 img，装饰性粒子画布通过 aria-hidden 隐藏。 |
| 链接 | 导航、首屏 CTA 与论文链接使用带 href 的锚元素，所有页内链接均能找到目标。 |

上述检查项当前通过。实施时按当时正式首页的 DOM 验收，仅修正有具体复现步骤的标记问题。「关于我」当前属于独立预览；若届时已接入正式首页，其区段标题和头像也纳入同一次审查。

## 根路径抓取规则

新增 `public/robots.txt`，由 Vite 复制到构建目录根部。面向 Googlebot 声明以下规则：

```text
User-agent: Googlebot
Allow: /
```

用生产构建的本地预览检查根路径响应、内容类型和规则，同时检查首页的 robots、googlebot 元标签及 X-Robots-Tag 响应头。通过条件是允许抓取且无禁止索引指令。是否实际收录及何时收录由 Google 决定。[Google 抓取规则说明](https://developers.google.com/search/docs/crawling-indexing/robots/intro)
