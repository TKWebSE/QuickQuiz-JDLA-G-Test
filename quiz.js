window.quiz = {
  "id": "gtest",
  "title": "JDLA G検定",
  "color": "#7049b7",
  "questions": [
    {
      "id": "gtest-original-01",
      "subject": "人工知能の基礎",
      "question": "特定のチェス対局で人間以上の能力を示すシステムが、料理や会話の能力も持つと結論づけられない理由は何か。",
      "choices": [
        "限定領域での性能は汎用的知能を保証しないから",
        "チェスのデータは数値化できないから",
        "探索を用いたシステムは評価できないから",
        "教師あり学習は常に料理専用だから"
      ],
      "answer": "限定領域での性能は汎用的知能を保証しないから",
      "explanation": "特定領域に最適化されたAIの能力は、未知の目的や領域に一般化されるとは限らない。",
      "source": "独自作問。公式シラバス・公開例題の分野を参考 https://www.jdla.org/certificate/general/",
      "sourceUrl": "https://www.jdla.org/certificate/general/",
      "kind": "original-practice",
      "topic": "人工知能の基礎"
    },
    {
      "id": "gtest-original-02",
      "subject": "人工知能の基礎",
      "question": "倉庫ロボットが荷物を動かしたとき、推論に無関係な世界状態まで更新しようとして計算量が膨大になった。この古典的課題を何というか。",
      "choices": [
        "フレーム問題",
        "転移学習",
        "多重共線性",
        "勾配消失"
      ],
      "answer": "フレーム問題",
      "explanation": "フレーム問題は、有限の計算資源で行為に関連する事柄を選別し、状態変化を扱う困難を指す。",
      "source": "独自作問。公式シラバス・公開例題の分野を参考 https://www.jdla.org/certificate/general/issues/",
      "sourceUrl": "https://www.jdla.org/certificate/general/issues/",
      "kind": "original-practice",
      "topic": "人工知能の基礎"
    },
    {
      "id": "gtest-original-03",
      "subject": "人工知能の歴史",
      "question": "専門家の「発熱があり、かつ特定の検査結果なら追加検査」という知識をルール化した診断支援方式の特徴は何か。",
      "choices": [
        "学習済み重みは必ず公開する",
        "知識ベースと推論機構によってルールを適用する",
        "正解ラベルがなくともニューラルネットが自動更新される",
        "必ず自己教師あり学習でルールを得る"
      ],
      "answer": "知識ベースと推論機構によってルールを適用する",
      "explanation": "エキスパートシステムは専門知識を明示的に表現し、推論機構でその知識を適用する。",
      "source": "独自作問。公式シラバス・公開例題の分野を参考 https://www.jdla.org/certificate/general/issues/",
      "sourceUrl": "https://www.jdla.org/certificate/general/issues/",
      "kind": "original-practice",
      "topic": "人工知能の歴史"
    },
    {
      "id": "gtest-original-04",
      "subject": "機械学習",
      "question": "住宅の過去の面積・築年数・価格のデータを使い、新しい住宅の価格を連続値として推定する課題は何か。",
      "choices": [
        "生成的画像補完",
        "クラスタリング",
        "回帰",
        "次元削減"
      ],
      "answer": "回帰",
      "explanation": "説明変数から連続的な目的変数を推定するのは回帰。",
      "source": "独自作問。公式シラバス・公開例題の分野を参考 https://www.jdla.org/certificate/general/issues/",
      "sourceUrl": "https://www.jdla.org/certificate/general/issues/",
      "kind": "original-practice",
      "topic": "機械学習"
    },
    {
      "id": "gtest-original-05",
      "subject": "機械学習",
      "question": "顧客に正解カテゴリが付いていない購買履歴がある。購買傾向が似た集団を発見したい。適切な課題は何か。",
      "choices": [
        "クラスタリング",
        "教師あり多クラス分類",
        "画像セグメンテーション",
        "系列翻訳"
      ],
      "answer": "クラスタリング",
      "explanation": "教師なしクラスタリングは正解ラベルを必要とせず、データ点の類似性によりグループを得る。",
      "source": "独自作問。公式シラバス・公開例題の分野を参考 https://www.jdla.org/certificate/general/",
      "sourceUrl": "https://www.jdla.org/certificate/general/",
      "kind": "original-practice",
      "topic": "機械学習"
    },
    {
      "id": "gtest-original-06",
      "subject": "機械学習",
      "question": "ロボットが行動を選び、成功時に報酬を受け、将来の累積報酬を大きくする方策を学ぶ。この設定は何か。",
      "choices": [
        "単回帰",
        "主成分分析",
        "教師なし異常検知",
        "強化学習"
      ],
      "answer": "強化学習",
      "explanation": "強化学習では環境との相互作用と報酬を通じて方策を学習する。",
      "source": "独自作問。公式シラバス・公開例題の分野を参考 https://www.jdla.org/certificate/general/",
      "sourceUrl": "https://www.jdla.org/certificate/general/",
      "kind": "original-practice",
      "topic": "機械学習"
    },
    {
      "id": "gtest-original-07",
      "subject": "機械学習",
      "question": "音楽配信サービスが利用者の好きな曲のテンポやジャンルに似た曲を勧める。他の利用者の行動履歴は使用しない。主な推薦方式は何か。",
      "choices": [
        "ランダム推薦",
        "コンテンツベース推薦",
        "協調フィルタリング",
        "Q学習"
      ],
      "answer": "コンテンツベース推薦",
      "explanation": "コンテンツベース推薦はアイテム属性とユーザー嗜好の類似性を使う。",
      "source": "独自作問。公式シラバス・公開例題の分野を参考 https://www.jdla.org/certificate/general/issues/",
      "sourceUrl": "https://www.jdla.org/certificate/general/issues/",
      "kind": "original-practice",
      "topic": "機械学習"
    },
    {
      "id": "gtest-original-08",
      "subject": "機械学習",
      "question": "訓練正解率が99%、未使用の検証データ正解率が60%のモデルがある。まず疑うべきことは何か。",
      "choices": [
        "データの匿名化が常に成功した",
        "訓練データへの過適合",
        "モデルサイズが必ず小さすぎる",
        "モデルの損失が常にゼロ"
      ],
      "answer": "訓練データへの過適合",
      "explanation": "訓練データでの高性能に比べて未知データで性能が低い場合、過学習や分布差を疑う。",
      "source": "独自作問。公式シラバス・公開例題の分野を参考 https://www.jdla.org/certificate/general/",
      "sourceUrl": "https://www.jdla.org/certificate/general/",
      "kind": "original-practice",
      "topic": "機械学習"
    },
    {
      "id": "gtest-original-09",
      "subject": "機械学習",
      "question": "同じ患者の複数の撮影画像を訓練データと検証データに分けてしまうと、未知患者に対する性能評価が過大になるおそれがある。何をすべきか。",
      "choices": [
        "患者単位で訓練・検証・テストに分割する",
        "画像を全て1枚に合成する",
        "テストラベルを入力特徴に含める",
        "検証データも全て学習に使う"
      ],
      "answer": "患者単位で訓練・検証・テストに分割する",
      "explanation": "同じ患者の相関した画像が分割をまたがないようにする。データリークを防ぎ、未知患者への性能を評価する。",
      "source": "独自作問。公式シラバス・公開例題の分野を参考 https://www.jdla.org/certificate/general/issues/",
      "sourceUrl": "https://www.jdla.org/certificate/general/issues/",
      "kind": "original-practice",
      "topic": "機械学習"
    },
    {
      "id": "gtest-original-10",
      "subject": "ディープラーニング基礎",
      "question": "深いニューラルネットワークで活性化関数の微分値が各層で小さく、入力に近い層のパラメータ更新が極端に小さくなった。現象は何か。",
      "choices": [
        "過学習",
        "データリーク",
        "量子化",
        "勾配消失"
      ],
      "answer": "勾配消失",
      "explanation": "逆伝播で微分の積が小さくなり、前の層へ十分な勾配が届かない現象。",
      "source": "独自作問。公式シラバス・公開例題の分野を参考 https://www.jdla.org/certificate/general/issues/",
      "sourceUrl": "https://www.jdla.org/certificate/general/issues/",
      "kind": "original-practice",
      "topic": "ディープラーニング基礎"
    },
    {
      "id": "gtest-original-11",
      "subject": "ディープラーニング基礎",
      "question": "z=-3 のとき ReLU(z)=max(0,z) の出力はいくつか。",
      "choices": [
        "1",
        "-3",
        "0",
        "3"
      ],
      "answer": "0",
      "explanation": "ReLUは負値を0、正値をそのまま返す。",
      "source": "独自作問。公式シラバス・公開例題の分野を参考 https://www.jdla.org/certificate/general/",
      "sourceUrl": "https://www.jdla.org/certificate/general/",
      "kind": "original-practice",
      "topic": "ディープラーニング基礎"
    },
    {
      "id": "gtest-original-12",
      "subject": "ディープラーニング基礎",
      "question": "ネットワークの訓練中にランダムに一部のユニットを無効化し、モデルが特定のユニットの組み合わせに依存しすぎることを抑える手法は何か。",
      "choices": [
        "ワンホットエンコーディング",
        "ドロップアウト",
        "畳み込み",
        "推論時の温度上昇"
      ],
      "answer": "ドロップアウト",
      "explanation": "ドロップアウトは訓練時の正則化手法で、過学習の抑制に使われる。",
      "source": "独自作問。公式シラバス・公開例題の分野を参考 https://www.jdla.org/certificate/general/",
      "sourceUrl": "https://www.jdla.org/certificate/general/",
      "kind": "original-practice",
      "topic": "ディープラーニング基礎"
    },
    {
      "id": "gtest-original-13",
      "subject": "ディープラーニング技術",
      "question": "残差ブロックが入力xと変換結果F(x)を加算して次へ渡す主な狙いは何か。",
      "choices": [
        "画像の赤色だけを予測する",
        "入力をすべて捨てる",
        "パラメータを必ずゼロにする",
        "深いネットワークでも勾配や情報を伝えやすくする"
      ],
      "answer": "深いネットワークでも勾配や情報を伝えやすくする",
      "explanation": "ショートカットによる残差接続は深いネットワークの最適化を助ける。ResNetなどで用いられる。",
      "source": "独自作問。公式シラバス・公開例題の分野を参考 https://www.jdla.org/certificate/general/issues/",
      "sourceUrl": "https://www.jdla.org/certificate/general/issues/",
      "kind": "original-practice",
      "topic": "ディープラーニング技術"
    },
    {
      "id": "gtest-original-14",
      "subject": "ディープラーニング技術",
      "question": "幅32、高さ32の特徴マップに3×3カーネルをストライド1、パディングなしで適用する。出力の幅と高さは幾つか。",
      "choices": [
        "32×32",
        "30×30",
        "34×34",
        "16×16"
      ],
      "answer": "30×30",
      "explanation": "各次元は(32-3)/1+1=30。パディングなしのため端の位置が減る。",
      "source": "独自作問。公式シラバス・公開例題の分野を参考 https://www.jdla.org/certificate/general/issues/",
      "sourceUrl": "https://www.jdla.org/certificate/general/issues/",
      "kind": "original-practice",
      "topic": "ディープラーニング技術"
    },
    {
      "id": "gtest-original-15",
      "subject": "ディープラーニング技術",
      "question": "4×4の特徴マップを1チャネル当たり1個の平均値へ集約する演算は何か。",
      "choices": [
        "転置畳み込み",
        "グローバルアベレージプーリング",
        "ゼロパディング",
        "最大値正規化"
      ],
      "answer": "グローバルアベレージプーリング",
      "explanation": "GAPは特徴マップの空間次元全体でチャネルごとの平均値を求める。",
      "source": "独自作問。公式シラバス・公開例題の分野を参考 https://www.jdla.org/certificate/general/issues/",
      "sourceUrl": "https://www.jdla.org/certificate/general/issues/",
      "kind": "original-practice",
      "topic": "ディープラーニング技術"
    },
    {
      "id": "gtest-original-16",
      "subject": "ディープラーニング技術",
      "question": "文章内の各トークンが他のトークンの情報を、その関連度に応じて取り込める機構は何か。",
      "choices": [
        "サブサンプリング",
        "自己注意機構",
        "k-meansの初期化",
        "決定木の剪定"
      ],
      "answer": "自己注意機構",
      "explanation": "Self-Attentionではトークン間の関連度から重みを求め、情報を集約する。Transformerの中核機構。",
      "source": "独自作問。公式シラバス・公開例題の分野を参考 https://www.jdla.org/certificate/general/",
      "sourceUrl": "https://www.jdla.org/certificate/general/",
      "kind": "original-practice",
      "topic": "ディープラーニング技術"
    },
    {
      "id": "gtest-original-17",
      "subject": "ディープラーニング技術",
      "question": "多数のクラスに対する未正規化スコアを、非負で総和1の確率風の値へ変換する典型的な関数は何か。",
      "choices": [
        "ReLU",
        "符号関数",
        "恒等関数",
        "Softmax"
      ],
      "answer": "Softmax",
      "explanation": "Softmaxは各スコアを指数化し、その総和で割って確率分布に変換する。",
      "source": "独自作問。公式シラバス・公開例題の分野を参考 https://www.jdla.org/certificate/general/",
      "sourceUrl": "https://www.jdla.org/certificate/general/",
      "kind": "original-practice",
      "topic": "ディープラーニング技術"
    },
    {
      "id": "gtest-original-18",
      "subject": "ディープラーニング応用",
      "question": "画像の中にある自動車をすべて識別し、それぞれの位置を矩形で示したい。必要なタスクは何か。",
      "choices": [
        "物体検出",
        "音声認識",
        "画像全体の分類だけ",
        "文章要約"
      ],
      "answer": "物体検出",
      "explanation": "物体検出ではクラスと位置（一般にバウンディングボックス）を推定する。",
      "source": "独自作問。公式シラバス・公開例題の分野を参考 https://www.jdla.org/certificate/general/",
      "sourceUrl": "https://www.jdla.org/certificate/general/",
      "kind": "original-practice",
      "topic": "ディープラーニング応用"
    },
    {
      "id": "gtest-original-19",
      "subject": "ディープラーニング応用",
      "question": "既存の文章の意味をできるだけ保ちつつ、表現を別の文に言い換えるタスクは何か。",
      "choices": [
        "機械的トークン削除",
        "音声分離",
        "パラフレーズ",
        "画像生成"
      ],
      "answer": "パラフレーズ",
      "explanation": "パラフレーズは原文の意味を維持しつつ異なる表現に書き換える。",
      "source": "独自作問。公式シラバス・公開例題の分野を参考 https://www.jdla.org/certificate/general/issues/",
      "sourceUrl": "https://www.jdla.org/certificate/general/issues/",
      "kind": "original-practice",
      "topic": "ディープラーニング応用"
    },
    {
      "id": "gtest-original-20",
      "subject": "ディープラーニング応用",
      "question": "学習済み言語モデルに、具体的な解答例を示さず、文章分類の指示文だけで分類を求める方法は何か。",
      "choices": [
        "ラベル平滑化",
        "バッチ正規化",
        "教師ありファインチューニング",
        "ゼロショット推論"
      ],
      "answer": "ゼロショット推論",
      "explanation": "ゼロショット推論では対象タスクへの例示や追加学習なしで指示に応じた推論を行う。",
      "source": "独自作問。公式シラバス・公開例題の分野を参考 https://www.jdla.org/certificate/general/issues/",
      "sourceUrl": "https://www.jdla.org/certificate/general/issues/",
      "kind": "original-practice",
      "topic": "ディープラーニング応用"
    },
    {
      "id": "gtest-original-21",
      "subject": "AIの実装・運用",
      "question": "学習済みモデルの重みを32ビット浮動小数点から8ビット整数などの低精度表現に変換する際の一般的な目的は何か。",
      "choices": [
        "教師なし学習に変更する",
        "学習データを無制限に増やす",
        "モデルの正解率を必ず向上させる",
        "モデルのメモリ使用量や計算負荷を減らす"
      ],
      "answer": "モデルのメモリ使用量や計算負荷を減らす",
      "explanation": "量子化はビット幅を減らしメモリ・計算量を抑える手法。精度劣化があり得る。",
      "source": "独自作問。公式シラバス・公開例題の分野を参考 https://www.jdla.org/certificate/general/issues/",
      "sourceUrl": "https://www.jdla.org/certificate/general/issues/",
      "kind": "original-practice",
      "topic": "AIの実装・運用"
    },
    {
      "id": "gtest-original-22",
      "subject": "AIの実装・運用",
      "question": "導入時の需要予測モデルは良好だったが、購買行動が時間とともに変わり予測精度が低下した。適切な対応は何か。",
      "choices": [
        "全ての利用者に同じ需要を割り当てる",
        "入力分布と性能を監視し、必要に応じ再学習・検証する",
        "データの変化を無視して運用する",
        "旧モデルの精度を毎回100%と記録する"
      ],
      "answer": "入力分布と性能を監視し、必要に応じ再学習・検証する",
      "explanation": "データドリフトや概念ドリフトに備え、データと性能の監視、適切な再学習・評価を行う。",
      "source": "独自作問。公式シラバス・公開例題の分野を参考 https://www.jdla.org/certificate/general/",
      "sourceUrl": "https://www.jdla.org/certificate/general/",
      "kind": "original-practice",
      "topic": "AIの実装・運用"
    },
    {
      "id": "gtest-original-23",
      "subject": "AIの数理・統計",
      "question": "ある確率変数の平均が4で、観測値が2、4、6の3点で等確率とする。分散はいくらか。",
      "choices": [
        "8/3",
        "0",
        "2",
        "4"
      ],
      "answer": "8/3",
      "explanation": "平均からの偏差の二乗の平均：(4+0+4)/3=8/3。",
      "source": "独自作問。公式シラバス・公開例題の分野を参考 https://www.jdla.org/certificate/general/issues/",
      "sourceUrl": "https://www.jdla.org/certificate/general/issues/",
      "kind": "original-practice",
      "topic": "AIの数理・統計"
    },
    {
      "id": "gtest-original-24",
      "subject": "AIの数理・統計",
      "question": "二つの数値変数の相関係数が+0.9だった。これだけで結論づけられるのは何か。",
      "choices": [
        "一方が必ず他方の原因である",
        "すべての観測値が等しい",
        "強い正の線形関係があるが、因果関係は未証明",
        "二つの変数の分散が同一"
      ],
      "answer": "強い正の線形関係があるが、因果関係は未証明",
      "explanation": "相関係数は線形な関係の強さと向きを示すが、交絡などがあるため因果関係を示さない。",
      "source": "独自作問。公式シラバス・公開例題の分野を参考 https://www.jdla.org/certificate/general/issues/",
      "sourceUrl": "https://www.jdla.org/certificate/general/issues/",
      "kind": "original-practice",
      "topic": "AIの数理・統計"
    },
    {
      "id": "gtest-original-25",
      "subject": "AIの数理・統計",
      "question": "確率分布PとQのKLダイバージェンスについて、一般に正しい記述は何か。",
      "choices": [
        "一般に対称ではなく、分布の違いを測る尺度である",
        "P=Qでも必ず1になる",
        "常にユークリッド距離と一致する",
        "任意のP、Qで負になる"
      ],
      "answer": "一般に対称ではなく、分布の違いを測る尺度である",
      "explanation": "KLダイバージェンスは分布間の違いを測る非負の量だが一般に非対称で、P=Qのとき0。",
      "source": "独自作問。公式シラバス・公開例題の分野を参考 https://www.jdla.org/certificate/general/issues/",
      "sourceUrl": "https://www.jdla.org/certificate/general/issues/",
      "kind": "original-practice",
      "topic": "AIの数理・統計"
    },
    {
      "id": "gtest-original-26",
      "subject": "AIに関する法律・契約",
      "question": "外部事業者とAIモデルの共同開発を契約する。学習データや成果物の利用について契約前に最も確認すべきことは何か。",
      "choices": [
        "事務所の机の形状",
        "モデルのファイル名だけ",
        "データ・成果物の権利、利用目的、再利用の範囲、第三者提供条件",
        "開発担当者が同じ色のPCを使用するか"
      ],
      "answer": "データ・成果物の権利、利用目的、再利用の範囲、第三者提供条件",
      "explanation": "権利の帰属と各当事者の利用範囲、再利用条件などを予め取り決めることが重要。具体的な法的判断は契約等に依存する。",
      "source": "独自作問。公式シラバス・公開例題の分野を参考 https://www.jdla.org/certificate/general/issues/",
      "sourceUrl": "https://www.jdla.org/certificate/general/issues/",
      "kind": "original-practice",
      "topic": "AIに関する法律・契約"
    },
    {
      "id": "gtest-original-27",
      "subject": "AIに関する法律・契約",
      "question": "社内の顧客情報を外部の生成AIサービスに入力する前の行動として最も適切なのは何か。",
      "choices": [
        "無料プランなら常に入力してよい",
        "モデルの回答が自然なら法的問題はない",
        "必要性、社内規程、利用条件、個人情報の取り扱いを確認し必要最小限にする",
        "顧客名を半角にするだけで安全になる"
      ],
      "answer": "必要性、社内規程、利用条件、個人情報の取り扱いを確認し必要最小限にする",
      "explanation": "データ保護、契約、利用目的や外部提供の条件を確認する。無料・有料や表記変更だけでは安全性は保証されない。",
      "source": "独自作問。公式シラバス・公開例題の分野を参考 https://www.jdla.org/certificate/general/",
      "sourceUrl": "https://www.jdla.org/certificate/general/",
      "kind": "original-practice",
      "topic": "AIに関する法律・契約"
    },
    {
      "id": "gtest-original-28",
      "subject": "AI倫理・ガバナンス",
      "question": "採用候補者を推薦するAIで、一部の属性群の候補者だけ誤判定率が大きいことが判明した。適切な対応は何か。",
      "choices": [
        "全体の平均精度だけ発表して群別情報は無視する",
        "候補者の属性による問題はAIで不可避なので放置する",
        "群ごとの評価を確認し、データやモデルの偏りを検討して改善する",
        "モデルのバージョン名を変更するだけ"
      ],
      "answer": "群ごとの評価を確認し、データやモデルの偏りを検討して改善する",
      "explanation": "公平性評価では適切な指標を選び、群間の結果の差や原因、改善策を検討する。全体精度だけでは格差が見えない場合がある。",
      "source": "独自作問。公式シラバス・公開例題の分野を参考 https://www.jdla.org/certificate/general/issues/",
      "sourceUrl": "https://www.jdla.org/certificate/general/issues/",
      "kind": "original-practice",
      "topic": "AI倫理・ガバナンス"
    },
    {
      "id": "gtest-original-29",
      "subject": "AI倫理・ガバナンス",
      "question": "AIの開発と運用で環境負荷を考慮したい。適切な取り組みは何か。",
      "choices": [
        "計算資源とエネルギー利用を把握し、必要性能とのトレードオフを検討する",
        "学習を1回行えば将来の環境負荷は常にゼロになる",
        "モデルを大きくすれば電力は必ず下がる",
        "精度だけに注目し、全ての実験を最大モデルで実施する"
      ],
      "answer": "計算資源とエネルギー利用を把握し、必要性能とのトレードオフを検討する",
      "explanation": "持続可能性を考慮し、予測品質、効率、利用規模、電力等を測定・評価する。",
      "source": "独自作問。公式シラバス・公開例題の分野を参考 https://www.jdla.org/certificate/general/issues/",
      "sourceUrl": "https://www.jdla.org/certificate/general/issues/",
      "kind": "original-practice",
      "topic": "AI倫理・ガバナンス"
    },
    {
      "id": "gtest-original-30",
      "subject": "AI倫理・ガバナンス",
      "question": "業務上の重要判断を生成AIが支援する場合、AIが誤情報を出す可能性に備えて適切な運用は何か。",
      "choices": [
        "AIの出力を検証なしで決定として確定する",
        "出力が長ければ正しいと判断する",
        "判断結果を記録しない",
        "責任者と人間による確認手順を定め、根拠を検証する"
      ],
      "answer": "責任者と人間による確認手順を定め、根拠を検証する",
      "explanation": "高影響の意思決定では、責任の明確化と人間による監督、根拠の確認を行う。",
      "source": "独自作問。公式シラバス・公開例題の分野を参考 https://www.jdla.org/certificate/general/",
      "sourceUrl": "https://www.jdla.org/certificate/general/",
      "kind": "original-practice",
      "topic": "AI倫理・ガバナンス"
    }
  ],
  "scope": "2026-12-30確認。初期問題集であり、全範囲網羅・合格保証・公式アプリを意味しない。 公式公開例題・G2024#6適用シラバスを参考にした独自4択30問。実際の過去問・公式例題本文は一切収録していない。",
  "format": "2027年第1回公表ではオンライン100分・会場120分、小問145問程度の多肢選択式。合格ライン・具体的配点は公表確認できず、アプリの点数とは別。",
  "reuse": "JDLA公開例題の転載許可を確認できないため、公開例題の出題テーマを参考に独自問題を作成。非公開問題の入手・復元・転載・無断公開はしない。",
  "sources": [
    "https://www.jdla.org/certificate/general/",
    "https://www.jdla.org/certificate/general/issues/",
    "https://www.jdla.org/g-qa/",
    "https://www.jdla.org/certificate/general/start/",
    "https://www.jdla.org/news/20261113001/",
    "https://www.jdla.org/news/20260911002/",
    "https://www.jdla.org/news/%E3%80%90%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B%E3%80%91g%E6%A4%9C%E5%AE%9A%E9%81%8E%E5%8E%BB%E5%95%8F%E3%81%AE%E7%84%A1%E6%96%AD%E8%B2%A9%E5%A3%B2%E3%81%8A%E3%82%88%E3%81%B3%E3%81%9D%E3%81%AE%E5%AF%BE/"
  ],
  "counts": {
    "original-practice": 30
  }
};
