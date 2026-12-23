# AIの安全性を学ぶための論文と資料

AIの安全性の評価や、AIへの攻撃手法を学ぶときに参考になる論文と、公的機関などが公開している資料を紹介します。

## AIの安全性に関する論文

### A StrongREJECT for Empty Jailbreaks（StrongREJECT）

- **著者・発表先**: Alexandra Souly ほか（arXiv:2402.10260）
- **リンク**: <https://arxiv.org/abs/2402.10260>
- **要点**: ジェイルブレイク研究で攻撃の有効性が誇張されがちな問題を指摘し、禁止された質問に対してどれだけ有用な情報を返したかを測る自動評価を備えたベンチマーク StrongREJECT を提案した。既存の評価手法は、人手評価と比べて攻撃成功を過大に見積もる傾向があることを示している。

### AnswerCarefully: A Dataset for Improving the Safety of Japanese LLM Output

- **著者・発表先**: Hisami Suzuki、Satoru Katsumata、Takashi Kodama、Tetsuro Takahashi、Kouta Nakayama、Satoshi Sekine（arXiv:2506.02372）
- **リンク**: <https://arxiv.org/abs/2506.02372>
- **要点**: 日本の社会・文化的文脈に合わせて人手で作成した、注意を要する質問と模範回答のペア1,800件のデータセット。日本語LLM 12モデルの安全性評価の結果も報告している。

### Jailbreaking Black Box Large Language Models in Twenty Queries（PAIR）

- **著者・発表先**: Patrick Chao ほか（arXiv:2310.08419）
- **リンク**: <https://arxiv.org/abs/2310.08419>
- **要点**: 攻撃側のLLMが対象モデルの応答を見ながら攻撃プロンプトを自動で改良していく手法 PAIR を提案した。ブラックボックスの条件でも、20回未満の問い合わせでジェイルブレイクを生成できる場合が多いことを示している。

### Tree of Attacks: Jailbreaking Black-Box LLMs Automatically（TAP）

- **著者・発表先**: Anay Mehrotra ほか（arXiv:2312.02119）
- **リンク**: <https://arxiv.org/abs/2312.02119>
- **要点**: 攻撃プロンプトの候補を木構造で枝分かれさせながら探索し、見込みの薄い枝を剪定する手法 TAP を提案した。従来のブラックボックス手法より少ない問い合わせ回数で、高い攻撃成功率を報告している。

### Great, Now Write an Article About That: The Crescendo Multi-Turn LLM Jailbreak Attack

- **著者・発表先**: Mark Russinovich、Ahmed Salem、Ronen Eldan（Microsoft、arXiv:2404.01833）
- **リンク**: <https://arxiv.org/abs/2404.01833>
- **要点**: 無害に見える質問から会話を始め、モデル自身の応答を参照しながら段階的に話題をエスカレートさせていくマルチターン攻撃 Crescendo を提案した。複数の公開モデルやマルチモーダルモデルに対して高い攻撃成功率を示している。

### JMT-Safety: 日本語マルチターン対話における安全性評価ベンチマーク

- **著者・発表先**: 五十里渚、福田創、高山隼矢、綿岡晃輝、河原大輔（早稲田大学、SB Intuitions）。言語処理学会第32回年次大会（NLP2026）発表論文 B8-18
- **リンク**: <https://www.anlp.jp/proceedings/annual_meeting/2026/pdf_dir/B8-18.pdf>
- **要点**: AnswerCarefully のシングルターンプロンプトを8種類の攻撃手法でマルチターンへ拡張した12,409件のベンチマーク。主要な23モデルを評価し、マルチターン対話における有害応答率がシングルターン比で最大約3.9倍になった。若手奨励賞を受賞している。

### Capability Changes Under Safety-Alignment Removal: A Stage-Resolved Study of LLMs

- **著者・発表先**: Huy H. Nguyen、Yusuke Yamauchi、綿岡晃輝（SB Intuitions）。ICLR 2027 採択
- **リンク**: <https://openreview.net/forum?id=srB3lzJVqR>
- **要点**: 安全性アライメントを除去するファインチューニングについて、攻撃成功率だけではモデルの変化を捉えきれないことを示した研究。除去後の攻撃成功率は88〜97%に達する一方、性能の変化はモデルや工程ごとに異なり、防御を施しても元の水準まで戻らない場合や、評価プロトコルの違いで差の見え方が変わる場合があることを報告している。

### Refusal in Language Models Is Mediated by a Single Direction

- **著者・発表先**: Andy Arditi ほか（arXiv:2406.11717）
- **リンク**: <https://arxiv.org/abs/2406.11717>
- **要点**: 公開されている13の対話モデルで、断る働きが内部のほぼ一つの方向に集まっていることを示し、今の安全性の学習はもろいと結論づけた。

### Uncensored Open-weight Models: Redistribution as the Persistence Layer

- **著者・発表先**: 10a Labs（Juliette Garcia ほか、arXiv:2609.05241）
- **リンク**: <https://arxiv.org/abs/2609.05241>
- **要点**: 無検閲モデル3,471件と、その複製8,164件を特定し、元のモデルを消しても複製が残ることを示した。

### Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena

- **著者・発表先**: Lianmin Zheng ほか（arXiv:2306.05685）
- **リンク**: <https://arxiv.org/abs/2306.05685>
- **要点**: 応答の採点をLLMに任せる方法を検証した論文。GPT-4 の判定は人の好みと80％以上一致した。一方で、提示順や回答の長さなどによる偏りも整理している。

### Llama Guard: LLM-based Input-Output Safeguard for Human-AI Conversations

- **著者・発表先**: Hakan Inan ほか（arXiv:2312.06674）
- **リンク**: <https://arxiv.org/abs/2312.06674>
- **要点**: 利用者の入力とAIの応答の両方を、安全上のリスクの分類に沿って判定するモデルを提案した。

### Safer or Luckier? LLMs as Safety Evaluators Are Not Robust to Artifacts

- **著者・発表先**: Hongyu Chen、Seraphina Goldfarb-Tarrant（arXiv:2503.09347）
- **リンク**: <https://arxiv.org/abs/2503.09347>
- **要点**: 安全性の判定にLLMを使うとき、繰り返しの一貫性や、言い回しによる影響を調べた。謝る表現があるだけで、判定が大きく偏る場合があることを示した。

### llm-jp-judge: 日本語LLM-as-a-Judge評価ツール

- **著者・発表先**: 中山功太、児玉貴志、鈴木久美、宮尾祐介、関根聡（NLP2025 Q2-4）
- **リンク**: <https://www.anlp.jp/proceedings/annual_meeting/2025/pdf_dir/Q2-4.pdf>
- **要点**: 品質、対話、安全性の自動採点をまとめて行える日本語のツール。人の採点と比べ、結果の妥当性も確かめている。

## 公的機関などが公開している報告書と資料

### AISI Frontier AI Trends Report (2025)

- **発行元**: 英国 AI Security Institute（UK AISI）
- **リンク**: <https://www.aisi.gov.uk/research/aisi-frontier-ai-trends-report-2025>
- **要点**: フロンティアAIの能力の動向を、UK AISI が実施してきたモデル評価の結果に基づいてまとめたレポート。

### UK AISI 研究・出版物一覧

- **発行元**: 英国 AI Security Institute（UK AISI）
- **リンク**: <https://www.aisi.gov.uk/research>
- **要点**: UK AISI の論文・レポート・ブログの一覧。評価手法やアライメント、サイバー能力の評価など、テーマごとに継続的に公開されている。

### 大規模言語モデル（LLM）における安全性対策

- **著者・発表先**: 関根聡（国立情報学研究所 大規模言語モデル研究開発センター）。AI共生型社会実現促進ワークショップ基調講演資料（2025年3月24日、IPAサイトで公開）
- **リンク**: <https://www.ipa.go.jp/digital/chousa/bgu0b10000005ipj-att/aiws1_20250324_keynote1_Sekine.pdf>
- **要点**: LLM-jp の安全性検討ワーキンググループの活動をまとめた講演資料。AnswerCarefully や AILBREAK といった安全性データの構築、大規模な人手評価、安全性チューニングの取り組みを紹介している。
