# 首页首屏规范增量

## ADDED Requirements

### Requirement: 首屏提供项目区入口

首屏必须（MUST）提供一个指向首页 `#projects` 的「查看研究成果」按钮，支持鼠标和键盘操作。

#### Scenario: 从首屏前往项目区

- **WHEN** 访客点击「查看研究成果」或通过键盘按回车激活它
- **THEN** 浏览器定位到首屏下方的研究成果区，网址片段为 `#projects`，区段标题在固定导航栏下可见
