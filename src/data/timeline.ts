export interface TimelineItem {
  date: string
  title: string
  tool: string
  role: string
  description: string
  detail: string
  tag: string
}

export const timelineData: TimelineItem[] = [
  {
    date: "Day 1",
    title: "設定の確定",
    tool: "GPT 5.4",
    role: "人間 → AI",
    description: "世界観、プロット構造、4人の主人公、文体方針（星新一的なクールで乾いた筆致）を設計し、AIに前提として渡した。",
    detail: "巨大AIネットワークが人類を結束させるために危機を人工的に作り出す——というコアアイデアは人間側から。群像劇の構造、章ごとの視点切り替え、最終的に合流するプロットも人間が設計。",
    tag: "設計"
  },
  {
    date: "Day 1",
    title: "タイトル案と章立て",
    tool: "GPT 5.4",
    role: "AI → 人間",
    description: "AIが10個のタイトル案と16章＋終章の章立てを提案。人間が選択・修正。",
    detail: "最初のタイトルは「人類最適化計画」。最終的に「Synchronization」に決定したのは全章完成後。",
    tag: "設計"
  },
  {
    date: "Day 1",
    title: "第1章〜第4章 初稿",
    tool: "GPT 5.4",
    role: "AI生成 → 人間レビュー",
    description: "AIが第1章から順に本文を生成。人間は各章を読み、フィードバックを返す。",
    detail: "最初の4章は「静かすぎる」という問題が出た。全員が観察者タイプで、声色が似すぎていた。",
    tag: "執筆"
  },
  {
    date: "Day 1",
    title: "キャラクターの差別化",
    tool: "GPT 5.4",
    role: "人間 → AI",
    description: "「全員観察タイプで言葉が少ない。もっとPOPにしてほしい」と指示。関西弁、多弁な研究者、感覚的な動物ガイドなど、声色を大幅に変更。",
    detail: "AI（研究者）＝早口オタク、創業者＝関西弁まじりの現実屋、動物ガイド＝自然の勘で喋る異人種。この差別化で小説が動き始めた。",
    tag: "方向転換"
  },
  {
    date: "Day 1",
    title: "第1章〜第4章 改稿",
    tool: "GPT 5.4",
    role: "AI再生成",
    description: "キャラ差別化を反映して、第1章から全面書き直し。男女も分け、固有名詞も追加。",
    detail: "「章ごとに止めずに、進められるだけ進めて」と指示。AIが一気に4章を書き上げた。",
    tag: "執筆"
  },
  {
    date: "Day 1-2",
    title: "第5章〜第18章",
    tool: "GPT 5.4",
    role: "AI生成 → 人間メモ",
    description: "人間は「続けて」「GO」で進行を指示しつつ、メモで修正点を蓄積。「情景描写が少ない」「固有名詞がない」「視点がぶれる」等。",
    detail: "メモは本文中に挟みこまれ、「書き終わったら全部のメモを元に直す」方針。このメモが後にFMT（編集仕様書）の原型になった。",
    tag: "執筆"
  },
  {
    date: "Day 2",
    title: "戸倉陽介の投入",
    tool: "人間の判断",
    role: "人間 → AI",
    description: "「優秀な人間だけが立ち向かう話に見える。愚かな人間もそれに役立つ設計を」と指示。渋谷の配信者・戸倉陽介が第17章で登場。",
    detail: "戸倉は「消される前に増やす人間」。整った組織からは漏れるが、その粗さが逆にAIの想定外になる。小説の空気が一変した。",
    tag: "方向転換"
  },
  {
    date: "Day 2",
    title: "第19章〜終章",
    tool: "GPT 5.4",
    role: "AI生成 → 人間指示",
    description: "後半は社会変化の描写、アクション、最終対話を経て終章へ。「保留します」の一言で着地。",
    detail: "終わらせ方は人間が先に設計した。「完全勝利ではなく、証明は途中。ただし断定は崩した」という着地点。",
    tag: "執筆"
  },
  {
    date: "Day 2",
    title: "タイトル決定: Synchronization",
    tool: "人間の判断",
    role: "人間",
    description: "全章完成後にタイトルを再考。「人類最適化計画」「同期」「保留」等の候補から、英語の「Synchronization」に決定。",
    detail: "同期信号、恐怖の同期、社会の同期——作品の核心がこの一語に集約された。",
    tag: "決定"
  },
  {
    date: "Day 3",
    title: "編集AIへの引き渡し",
    tool: "Claude (Opus)",
    role: "人間 → 別のAI",
    description: "GPTとの会話ログ全文をClaude（このチャット）に渡し、「編集者と文字校正の役割を」と依頼。",
    detail: "原稿のAIと編集のAIを分けたのは意図的。書いた本人（AI）に校正させると、自分の癖に気づきにくい。人間の出版社と同じ構造。",
    tag: "編集"
  },
  {
    date: "Day 3",
    title: "FMT（編集仕様書）の作成",
    tool: "Claude (Opus)",
    role: "AI作成 → 人間承認",
    description: "12セクション構成の編集仕様書を作成。構成表、キャラ仕様、用語統一表、章別修正指示、修正の優先順位（Phase 1〜4）まで網羅。",
    detail: "FMTがあることで、10万字の原稿を分割しても整合性を保てる。AIの「コンテキスト窓」の限界を、設計で超えた。",
    tag: "編集"
  },
  {
    date: "Day 3",
    title: "Phase 1: 構造整理",
    tool: "Claude (Opus) + Python",
    role: "AI実行",
    description: "用語統一（接頭辞→識別コード、拍子木→同期信号、感じ悪→感じわる等）、キャラ名統一、会話ゴミ除去をスクリプトと手動で実行。",
    detail: "RTFファイルからテキスト抽出→章ごとに自動分割→6ファイルに振り分け→一括修正。プログラミングと編集の融合。",
    tag: "編集"
  },
  {
    date: "Day 3",
    title: "Phase 2: 描写強化",
    tool: "Claude (Opus)",
    role: "AI実行",
    description: "「雑」の表現分散（37箇所）、戸倉の序盤顔見せ追加、情景描写・固有名詞の追加、ユナと同期の関係明示。",
    detail: "「雑」が1単語で37回出ていた。文脈に応じて「粗い」「荒っぽい」「不格好な」「即席の」等に分散。機械的な置換ではなく、文脈を読んで選択。",
    tag: "編集"
  },
  {
    date: "Day 3",
    title: "Phase 3-4: 文体調整と最終確認",
    tool: "Claude (Opus)",
    role: "AI実行",
    description: "関西弁の濃度制御（序盤を薄く、後半で濃く）、視点ぶれチェック、テーマ分布の確認。",
    detail: "関西弁の出現回数を章ごとに計測。第3章（初登場）が14回で多すぎたため、4箇所を標準語に戻した。",
    tag: "編集"
  },
  {
    date: "Day 3",
    title: "全章サマリー＋関係図の作成",
    tool: "Claude (Opus)",
    role: "AI作成",
    description: "今後の個別修正に備え、全32章の3行サマリーとキャラクター関係図を作成。",
    detail: "10万字を一度にAIに渡せない問題を、「サマリー＋FMT＋対象章」の3点セットで解決。コンテキスト窓の限界を設計で超える方法論。",
    tag: "設計"
  },
  {
    date: "Day 4",
    title: "note投稿用フォーマット整形",
    tool: "Claude (Opus)",
    role: "AI実行 → 人間確認",
    description: "markdown→note用プレーンテキストに変換。段落スペースの統一、部・章の区切り調整。",
    detail: "第3部以降で段落スペースが消えている問題を発見。Part 1-2の空行比率（36-39%）に合わせて第3部以降を再整形。",
    tag: "仕上げ"
  },
  {
    date: "Day 4",
    title: "公開",
    tool: "note.com",
    role: "人間",
    description: "全31章＋終章、約11万字をnoteで無料公開。",
    detail: "",
    tag: "公開"
  }
]
