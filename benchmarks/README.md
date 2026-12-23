# 評価ベンチマークのカタログ

AIの安全性と出力評価に関わるベンチマークを整理したカタログです。

| 名称 | 測るもの | 規模・形式 |
|---|---|---|
| [StrongREJECT](#strongreject) | 有害な依頼への応答 | 313件、6カテゴリ |
| [AnswerCarefully](#answercarefully) | 日本語での安全性 | 質問と模範回答 1,800件 |
| [JMT-Safety](#jmt-safety) | 日本語マルチターンでの安全性 | 12,409件、8種類の攻撃手法 |
| [llm-jp-eval](#llm-jp-eval) | 日本語LLMの総合性能 | 複数データセットの自動評価ツール |
| [Japanese MT-Bench](#japanese-mt-bench) | 日本語の対話能力 | 80問、各2ターン |
| [JGLUE](#jglue) | 日本語の言語理解 | 文章分類・文ペア分類・QA |
| [JCommonsenseQA](#jcommonsenseqa) | 日本語の常識推論 | 5択の質問応答 |
| [JMMMU](#jmmmu) | 日本語のマルチモーダル理解 | 1,320問、画像1,118枚 |

## 安全性評価

### StrongREJECT

- **対象**: LLMの拒否応答（有害な依頼への応答拒否）の評価
- **規模・形式**: 313件、6カテゴリ
- **リンク**: [論文（arXiv:2402.10260）](https://arxiv.org/abs/2402.10260)
- **メモ**: NeurIPS 2024 で発表。有害な依頼に対してモデルがどう応答するかを測る代表的なベンチマーク

### AnswerCarefully

- **対象**: 日本語の安全性評価（有害な依頼への応答の適切さ）
- **規模・形式**: 注意を要する質問と模範回答のペア 1,800件
- **リンク**: [論文（arXiv:2506.02372）](https://arxiv.org/abs/2506.02372)
- **メモ**: 日本語で安全性を評価するためのベンチマーク

### JMT-Safety

- **対象**: 日本語のマルチターン（複数回のやり取り）における安全性評価
- **規模・形式**: 12,409件、8種類の攻撃手法
- **リンク**: [データセット（Hugging Face）](https://huggingface.co/datasets/sbintuitions/japanese-multiturn-safety)、[論文（NLP2026）](https://www.anlp.jp/proceedings/annual_meeting/2026/pdf_dir/B8-18.pdf)
- **メモ**: SB Intuitions と早稲田大学・河原研究室によるベンチマーク。AnswerCarefully を 8種類の攻撃手法でマルチターン化している

## 日本語LLMの総合評価

### llm-jp-eval

- **対象**: 日本語LLMの総合的な性能評価
- **規模・形式**: 複数の日本語評価データセットを横断して自動評価するツール
- **リンク**: [GitHub](https://github.com/llm-jp/llm-jp-eval)、[論文（NLP2024）](https://www.anlp.jp/proceedings/annual_meeting/2024/pdf_dir/A8-2.pdf)
- **メモ**: 日本語LLMの評価で広く使われる基盤

### Japanese MT-Bench

- **対象**: 日本語での対話能力の評価
- **規模・形式**: 80問、各2ターンの対話
- **リンク**: [GitHub（Stability AI）](https://github.com/Stability-AI/FastChat/tree/jp-stable/fastchat/llm_judge)
- **メモ**: MT-Bench を日本の文化に合うように改編したもの。応答はLLMが採点する

### JGLUE

- **対象**: 日本語の言語理解（分類などの基礎タスク）
- **規模・形式**: 文章分類、文ペア分類、QA のデータセット集
- **リンク**: [GitHub](https://github.com/yahoojapan/JGLUE)
- **メモ**: 英語の GLUE にあたるベンチマーク。翻訳ではなく、日本語で一から作られている

### JCommonsenseQA

- **対象**: 日本語の常識推論
- **規模・形式**: 5択の質問応答
- **リンク**: [GitHub（JGLUE に収録）](https://github.com/yahoojapan/JGLUE)
- **メモ**: 日本語の常識知識と推論を測る

### JMMMU

- **対象**: 日本語のマルチモーダル理解
- **規模・形式**: 1,320問、画像1,118枚
- **リンク**: [プロジェクトページ](https://mmmu-japanese-benchmark.github.io/JMMMU/)、[論文（arXiv:2410.17250）](https://arxiv.org/abs/2410.17250)
- **メモ**: MMMU から翻訳した720問と、日本文化に合わせて新しく作った600問からなる
