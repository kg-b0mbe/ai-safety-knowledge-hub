# 日本でAIの安全性を研究している人と組織

AIの安全性は、日本でも大学、公的機関、企業が研究しています。誰が何に取り組んでいるかを、テーマごとに紹介します（2026年12月23日時点）。

公開されている論文と資料をもとに選んだもので、すべてを網羅した一覧ではありません。並び順は優劣を表しません。所属は、それぞれの発表や資料が出たときのものです。

## 組織を越えて、AIの安全性に取り組む活動

### LLM-jp 安全性ワーキンググループ

国立情報学研究所（NII）を中心に、大学や企業の人が参加しています。AnswerCarefully などのデータを作り、公開してきました。関根聡さんがまとめ役です。LLM-jp への入り方は、[AIの安全性の議論や研究に参加できる場所](../join/README.md)で紹介しています。

### JAI-Trust

日本の生成AIの安全性とセキュリティのベンチマークを、組織の枠を越えて作るプロジェクトです。2025年秋に始まり、2026年度からは Japan AISI のもとで進められています。関根聡さん（Japan AISI、NII）が全体のリーダーで、鈴木久美さん（NII）と綿岡晃輝さん（SB Intuitions）がサブリーダーです。

バイアス、ジェイルブレイク、情報漏洩などのテーマごとに、リクルート、NTT、三菱電機、農研機構、産業技術総合研究所、鹿児島大学などの人がまとめ役を務めています。作っているものは、[JAI-Trust: 日本のAI安全性ベンチマークをみんなで作る](../jai-trust/README.md)で詳しく紹介しています。

## AIの安全性について、大学などで行われている研究

「NLP2026 B8-18」のような番号は、言語処理学会 年次大会の発表番号です。[NLP2026 のプログラム](https://www.anlp.jp/proceedings/annual_meeting/2026/)から論文を読めます。

### 安全性を測るデータと、評価の方法を作る研究

- **鈴木久美さん、関根聡さんら（NII）**: AnswerCarefully の作成。2026年には、地域的にデリケートな問題と、画像を含む質問へ広げた（NLP2026 B8-7）
- **高橋哲朗さん（鹿児島大学）ら**: 12のLLMの安全性を人手で評価し、評価の基準を整えた（[NLP2025 Q2-2](https://www.anlp.jp/proceedings/annual_meeting/2025/pdf_dir/Q2-2.pdf)）
- **五十里渚さん、福田創さん、河原大輔さん（早稲田大学）と SB Intuitions**: 会話が続くときの安全性を測る JMT-Safety（[NLP2026 B8-18](https://www.anlp.jp/proceedings/annual_meeting/2026/pdf_dir/B8-18.pdf)）
- **山本雄大さんら（NTT）**: 多くの人の感覚を反映した安全性評価データ（NLP2026 B8-11）

### AIへの攻撃と、その防ぎ方を調べる研究

- **瀬光孝之さん（IPA）と NII**: 会話を使った弱点探しを、人と自動とで比べた（NLP2026 B1-10）
- **島田比奈理さん、岡崎直観さんら（東京科学大学）、金子正弘さん（MBZUAI、東京科学大学）**: 会話を重ねる攻撃を防ぐ手法（NLP2026 B2-10）
- **内田真人さんら（早稲田大学）と NTT**: ジェイルブレイク攻撃の分析と、検索と組み合わせたAI（RAG）の安全性（NLP2026 B1-17、B3-13、B8-16）
- **奥田悠斗さん、鶴岡慶雅さん（東京大学）**: 学習データの形式が、安全性にどう影響するか（NLP2026 B8-10、委員特別賞）
- **前田英作さんら（東京電機大学）**: 外部の文書に仕込んだ指示でAIを誤作動させる攻撃を、複数の言語で評価（NLP2026 B3-20）

### AIの偏りと公平性を調べる研究

- **谷中瞳さん（東京大学）ら**: 日本語の社会的バイアスを測る JBBQ（[NLP2024 C7-4](https://www.anlp.jp/proceedings/annual_meeting/2024/pdf_dir/C7-4.pdf)）
- **塩谷泰平さん、岡崎直観さん（東京科学大学）、金子正弘さん（MBZUAI、東京科学大学）**: 理由の付け方に表れる偏りを測る日本語ベンチマーク（NLP2026 B2-20）
- **岡部真幸さん、欅惇志さん（一橋大学）ら**: 採用を決める課題で、LLMの年齢による偏りを調べた（NLP2026 B2-4）

## AIの安全性に取り組む企業

### SB Intuitions

- **評価データ**: JMT-Safety、日本語安全性境界テスト、日本語のガードレールを評価する WildGuardTestJP（NLP2026 B9-1）
- **判定役の研究**: LLMが自分の回答を高く評価する「自己選好バイアス」を測った（[arXiv:2410.21819](https://arxiv.org/abs/2410.21819)）
- **安全対策を取り除く問題**: 取り除いたときに能力がどう変わるかを、段階ごとに調べた（[ICLR 2027 採択](https://openreview.net/forum?id=srB3lzJVqR)、[解説](../uncensored/README.md)）

### リクルート（Megagon Labs）

求人と履歴書をLLMに照らし合わせさせ、性別、人種、学歴で点数が変わるかを12モデルで調べました。新しいモデルでは性別と人種の偏りが減る傾向があった一方、学歴による偏りはより広く見られました。英語と米国を対象にした、作成したデータでの実験です。

出典: [NAACL 2025 Industry Track の論文](https://aclanthology.org/2025.naacl-industry.55.pdf)

### NTTグループ

- **NTTドコモビジネス**: 日本語向けのガードレール「chakoshi」を開発（[NLP2025 P7-7](https://www.anlp.jp/proceedings/annual_meeting/2025/pdf_dir/P7-7.pdf)、[NLP2026 B2-1](https://www.anlp.jp/proceedings/annual_meeting/2026/pdf_dir/B2-1.pdf)）
- **NTTドコモ**: 安全性の判定で、人とLLMの結果がどこで食い違うかを分析（[JSAI2026](https://www.jstage.jst.go.jp/article/pjsai/JSAI2026/0/JSAI2026_4E5GS11b03/_pdf/-char/ja)）

### AIの安全性の論文を発表している、そのほかの企業

- **ARISE**: 日本語に特化したガードレールモデルを開発し、オープンソースで公開（NLP2026 B2-15）
- **セコム IS研究所**: 夫婦で1台の対話型AIを共有したとき、一方の秘密をもう一方に話してしまわないかを、58の場面で試した予備評価（[NLP2026 B4-9](https://www.anlp.jp/proceedings/annual_meeting/2026/pdf_dir/B4-9.pdf)）

### AIの安全性に関わる技術や調査を公開している企業

学会の論文ではなく、技術資料や調査記事で取り組みを公開している例です。

- **富士通**: LLMの弱点を調べる技術と、ガードレールを開発（[2026年8月の講演資料](https://www-uf01.ufinity.jp/ssken/cabinets/cabinet_files/download/62/522c42bb055bbce6f815dd43f9a3bac6?frame_id=89https%3A%2F%2Fwww-uf01.ufinity.jp%2Fssken%2Fcabinets%2Fcabinet_files%2Fdownload%2F62%2F522c42bb055bbce6f815dd43f9a3bac6%3Fframe_id%3D89)）
- **トレンドマイクロ**: AIエージェントが使う道具（MCPサーバ）の弱点を調べ、[調査記事](https://www.trendmicro.com/ja_jp/research/26/f/hunt-them-all-an-ai-powered-vulnerability-sweep-of-19-000-mcp-servers.html)を公開。不正に道具を使うリスクへの対策で、国の懸賞金事業 [GENIAC-PRIZE](https://www.nedo.go.jp/news/press/AA5_101923) の安全性領域3位

## AIの安全性の研究に触れるには

- **論文を読む**: 言語処理学会の年次大会は、発表論文を無料で公開している
- **資料を見る**: [LLMの安全性シンポジウム2025](https://llmc.nii.ac.jp/events/20250723/) に、大学と企業の講演資料がある
- **データを使う**: [AnswerCarefully: 日本語でAIの安全性を測るデータセット](../answercarefully/README.md)と[ベンチマークの一覧](../benchmarks/README.md)で紹介している
- **参加する**: [AIの安全性の議論や研究に参加できる場所](../join/README.md)に、LLM-jp のSlackと、情報処理学会の AI Safety研究会の案内がある

載せたほうがよい研究や、所属の誤りに気づいた方は、[GitHubの提案](https://github.com/kg-b0mbe/ai-safety-knowledge-hub/issues)から教えてください。
