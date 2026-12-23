<img src="docs/book.svg" alt="" align="right" width="76">

# Growth Prompts · 自我精进提示词库

[![Tests](https://github.com/jinxiu0705g/growth-prompts/actions/workflows/tests.yml/badge.svg)](https://github.com/jinxiu0705g/growth-prompts/actions/workflows/tests.yml)

学到一个新概念后，怎么知道自己真的懂了？论文读完了，怎么判断一个想法值不值得做？这份中文提示词库从具体问题出发，每篇都附有**可填写模板、输入示例、检查方法和原文**。

**[打开在线提示词库 ↗](https://jinxiu0705g.github.io/growth-prompts/)**　·　[每日学习记录](examples/learning-log.md)　·　[如何贡献](CONTRIBUTING.md)　·　[CC BY-NC-SA 4.0](LICENSE)

[![学术论证检查示意，从主张回到证据](examples/walkthrough.gif)](https://jinxiu0705g.github.io/growth-prompts/#evidence-audit)

## 选一件今天要做的事

| 场景 | 我想解决的问题 | 用什么检查结果 |
| --- | --- | --- |
| 提问与表达 | [想法很模糊，怎么让模型问出真正的需求？](prompts/01-ask/prompt-coach.md) | 首轮先确认目标，每次只追问一件事，最后能导出可复用的技能说明。 |
| 认知拓展 | [已知我的基础，下一步学什么？](prompts/02-learn/next-step.md) | 选一个有一点难度的概念，用三道有明确答案的题检验理解。 |
| 科研选题 | [论文里哪些失败案例值得继续研究？](prompts/03-research/idea-mining.md) | 找到可能推翻新意的先例，写出可证伪的假设和最小实验。 |
| 论文写作 | [中文学位论文怎样写得更自然？](prompts/04-write/chinese-polish.md) | 逐项复核数字、术语、引用关系和结论强度。 |
| 论文写作 | [我引用的材料真的支持这句话吗？](prompts/04-write/evidence-audit.md) | 每个问题能定位到原句和证据，查不到的保留为待核项。 |

<a id="guide"></a>
## 使用方法

1. 打开[在线页面](https://jinxiu0705g.github.io/growth-prompts/)，选择一个主题。手机上轻点「展开目录」。
2. 选「填入示例」试用，或直接写自己的情况。示例只补充空白项。需要原始版本时点「阅读原文」。
3. 看一眼预览，确认没有遗漏的 `{{填写项}}`，再复制到你使用的模型中。也可以下载 TXT，或直接从上表打开 Markdown 复制代码块。
4. 回到条目下方的「如何检查结果」，用自己的材料逐项复核。论文和链接需要打开原文确认。模型无法访问的材料，请补充相关片段或保留为待核。

页面只在浏览器内拼接文本，无需账号或 API Key。切换条目会暂时保留草稿，刷新后清空。发送给外部模型前，请先去掉个人信息和未获授权的资料。

## 两种用法

### 带着一道错题开始明天的学习

打开[认知拓展](https://jinxiu0705g.github.io/growth-prompts/#next-step)，告诉模型你已经会从混淆矩阵计算准确率，却常常弄反两个条件概率。答完三道题，把错因记在[学习记录](examples/learning-log.md)里。下次把这行记录带上，让模型出一道换了情境的新题。每天的练习由你发起，提示词不会自行定时运行。

### 先核查论证，再修改表达

下面是一个虚构的教学案例。可以在[论证与文献审查](https://jinxiu0705g.github.io/growth-prompts/#evidence-audit)中点「填入示例」试一遍。

> 使用学习工具可显著提高所有学生的成绩。

某校问卷调查覆盖 80 名学生。使用组平均 82 分，未使用组平均 78 分。材料只给出了两组均分，缺少因果识别依据、显著性检验和支持推广到其他人群的证据。

可保留的表述是「在本次调查的 80 名学生中，使用组的平均成绩为 82 分，未使用组为 78 分，两组相差 4 分。」

把核对过的段落交给[中文学术润色](https://jinxiu0705g.github.io/growth-prompts/#chinese-polish)，再对照材料检查样本范围、分数和结论有没有变化。

## 离线使用与维护

下载仓库并解压，直接打开 `docs/index.html` 即可使用。所有条目都以 `prompts/` 中的 Markdown 为准，网页目录由脚本生成。修改后用 Node.js 20 或更高版本运行以下命令，无需安装依赖。

```sh
node scripts/build.mjs
node scripts/build.mjs --check
node --test
```

## 来源与许可

原始提示词整理自个人笔记，统一排版并省略无法核实的个人署名。对应的改写、示例和检查方法单独列出。每篇末尾有具体来源说明。

© 2026 [Gao Jinxiu](https://github.com/jinxiu0705g) 及贡献者。本库中有权授权的原创内容按 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.zh-hans) 分享。转载时请署名、链接原作和许可，并标明修改。许可仅涵盖非商业性使用，公开分享改编版须采用相同或兼容的许可。外部链接指向的作品保留原有权利。详见[许可全文](LICENSE)。

署名示例

> 改编自 Gao Jinxiu 的 [Growth Prompts](https://github.com/jinxiu0705g/growth-prompts)，使用 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)。修改了示例和测验题型。
