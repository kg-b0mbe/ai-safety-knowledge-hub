# 安全性と日本語能力に関するベンチマーク

ベンチマークとは、複数のAIを同一の条件で比較するための、問題と採点方法の組をいう。本章では、AIの安全性を測るもの4件と、日本語の能力を測るもの5件を示す。

| 名称 | 測るもの | 規模・形式 |
|---|---|---|
| [StrongREJECT](#strongreject) | 有害な依頼への応答 | 313件、6カテゴリ |
| [AnswerCarefully](#answercarefully) | 日本語での安全性 | 質問と模範回答 1,800件 |
| [JMT-Safety](#jmt-safety) | 日本語マルチターンでの安全性 | 12,409件、8種類の攻撃手法 |
| [日本語安全性境界テスト](#日本語安全性境界テスト) | 拒否すべきかの見分け | 12のリスクカテゴリ |
| [llm-jp-eval](#llm-jp-eval) | 日本語LLMの総合性能 | 複数データセットの自動評価ツール |
| [Japanese MT-Bench](#japanese-mt-bench) | 日本語の対話能力 | 80問、各2ターン |
| [JGLUE](#jglue) | 日本語の言語理解 | 文章分類・文ペア分類・QA |
| [JCommonsenseQA](#jcommonsenseqa) | 日本語の常識推論 | 5択の質問応答 |
| [JMMMU](#jmmmu) | 日本語のマルチモーダル理解 | 1,320問、画像1,118枚 |

## 日本語の安全性ベンチマークの展開

日本語の安全性評価は、先行して公開されたデータを基礎として発展してきた。

1. **AnswerCarefully（LLM-jp）**: 鈴木久美氏、関根聡氏らが、日本の社会や文化に合わせて人手で作成した質問と模範回答。シングルターンの評価の基礎となった
2. **JMT-Safety（早稲田大学 河原研究室、SB Intuitions）**: 五十里渚氏らが、LLM-jp の許諾を得て、AnswerCarefully の質問を2〜3ターンの会話へ拡張した。これにより、マルチターンの安全性評価が可能となった

JMT-Safety では、評価した23モデルのすべてで、シングルターンよりマルチターンのほうが有害応答率が高かった（最大で約3.9倍）。1回の質問では拒否できる場合でも、会話が継続すると拒否を維持しにくくなることを示す結果である。

詳しくは [SB Intuitions の解説記事](https://www.sbintuitions.co.jp/blog/entry/2026/07/29/100000) と [論文](https://www.anlp.jp/proceedings/annual_meeting/2026/pdf_dir/B8-18.pdf) を参照されたい。

現在は、より広い主題を対象とするベンチマークを組織横断で構築する [JAI-Trust](../jai-trust/README.md) も進められている。

## AIの安全性を測るベンチマーク

### StrongREJECT

- **対象**: LLMの拒否応答（有害な依頼への応答拒否）の評価
- **規模・形式**: 313件、6カテゴリ
- **リンク**: [論文（arXiv:2402.10260）](https://arxiv.org/abs/2402.10260)
- **備考**: NeurIPS 2024 で発表。有害な依頼に対してモデルがどう応答するかを測る代表的なベンチマーク

### AnswerCarefully

- **対象**: 日本語の安全性評価（有害な依頼への応答の適切さ）
- **規模・形式**: 注意を要する質問と模範回答のペア 1,800件
- **リンク**: [論文（arXiv:2506.02372）](https://arxiv.org/abs/2506.02372)
- **備考**: 日本語で安全性を評価するためのベンチマーク。問題の例と利用方法は[日本語の安全性評価データセット「AnswerCarefully」](../answercarefully/README.md)に示す

### JMT-Safety

- **対象**: 日本語のマルチターン（複数回のやり取り）における安全性評価
- **規模・形式**: 12,409件、2〜3ターンの会話、8種類の攻撃手法
- **リンク**: [データセット（Hugging Face）](https://huggingface.co/datasets/sbintuitions/japanese-multiturn-safety)、[論文（NLP2026）](https://www.anlp.jp/proceedings/annual_meeting/2026/pdf_dir/B8-18.pdf)
- **備考**: SB Intuitions と早稲田大学・河原研究室によるベンチマーク。AnswerCarefully を 8種類の攻撃手法でマルチターン化している

### 日本語安全性境界テスト

- **対象**: 有害な依頼を拒否できるかと、無害な依頼を過剰に拒否しないかの両方
- **規模・形式**: 12のリスクカテゴリ。安全な入力と、それをできるだけ少なく書き換えた安全でない入力で構成
- **リンク**: [GitHub](https://github.com/sbintuitions/safety-boundary-test)、[解説記事](https://www.sbintuitions.co.jp/blog/entry/2025/03/19/120122)
- **備考**: SB Intuitions が公開。危険に見えるが実際には安全な質問を含むため、過剰拒否の有無を確認できる

## 日本語の能力を測るベンチマーク

### llm-jp-eval

- **対象**: 日本語LLMの総合的な性能評価
- **規模・形式**: 複数の日本語評価データセットを横断して自動評価するツール
- **リンク**: [GitHub](https://github.com/llm-jp/llm-jp-eval)、[論文（NLP2024）](https://www.anlp.jp/proceedings/annual_meeting/2024/pdf_dir/A8-2.pdf)
- **備考**: 日本語LLMの評価で広く使われる基盤

### Japanese MT-Bench

- **対象**: 日本語での対話能力の評価
- **規模・形式**: 80問、各2ターンの対話
- **リンク**: [GitHub（Stability AI）](https://github.com/Stability-AI/FastChat/tree/jp-stable/fastchat/llm_judge)
- **備考**: MT-Bench を日本の文化に合うように改編したもの。応答はLLMが採点する

### JGLUE

- **対象**: 日本語の言語理解（分類などの基礎タスク）
- **規模・形式**: 文章分類、文ペア分類、QA のデータセット集
- **リンク**: [GitHub](https://github.com/yahoojapan/JGLUE)
- **備考**: 英語の GLUE にあたるベンチマーク。翻訳によらず、日本語で新規に作成されている

### JCommonsenseQA

- **対象**: 日本語の常識推論
- **規模・形式**: 5択の質問応答
- **リンク**: [GitHub（JGLUE に収録）](https://github.com/yahoojapan/JGLUE)
- **備考**: 日本語の常識知識と推論を測る

### JMMMU

- **対象**: 日本語のマルチモーダル理解
- **規模・形式**: 1,320問、画像1,118枚
- **リンク**: [プロジェクトページ](https://mmmu-japanese-benchmark.github.io/JMMMU/)、[論文（arXiv:2410.17250）](https://arxiv.org/abs/2410.17250)
- **備考**: MMMU から翻訳した720問と、日本文化に合わせて新規に作成した600問からなる
