# QuickQuiz-JDLA-G-Test | JDLA G検定

**1アプリにつき1資格**。Quick Quizの共通雛形から派生した、分野別・苦手問題の反復学習用オフラインクイズです。

## 概要と教材範囲

2026-12-30確認。初期問題集であり、全範囲網羅・合格保証・公式アプリを意味しない。 公式公開例題・G2024#6適用シラバスを参考にした独自4択30問。実際の過去問・公式例題本文は一切収録していない。

初期収録：**30問**（10分野）。区分：original-practice: 30問。公開過去問は再利用条件を確認したものだけ収録し、他は独自類題。公式教材ではなく、全試験範囲の網羅・合格を保証しません。解説・出典を表示します。

**レビュー状況**：初期教材の技術検証版。Claudeによる正解を伏せた独立解答・根拠・問題品質レビューは未完了です。実際の試験の前には主催者の最新情報を確認してください。

| 分野 | 問数 |
| --- | ---: |
| 人工知能の基礎 | 2 |
| 人工知能の歴史 | 1 |
| 機械学習 | 6 |
| ディープラーニング基礎 | 3 |
| ディープラーニング技術 | 5 |
| ディープラーニング応用 | 3 |
| AIの実装・運用 | 2 |
| AIの数理・統計 | 3 |
| AIに関する法律・契約 | 2 |
| AI倫理・ガバナンス | 3 |

## 実際の画面（この資格版の起動確認）

| PCホーム | スマートフォン問題 | 解説 | 成績 |
| --- | --- | --- | --- |
| ![PCホーム](docs/screens-current/home-1280.png) | ![問題](docs/screens-current/question-360.png) | ![解説](docs/screens-current/feedback-360.png) | ![成績](docs/screens-current/result-360.png) |

## 利用方法

- PC：リポジトリを取得し index.html をブラウザで開く。通信・ログイン不要。
- Android：独立アプリID jp.tkwebse.quickquiz.jdla_g_test。既存Quick Quizとは別の端末保存領域。 [ビルド手順](android/README.md)。Android実機・iOS・正式署名配布は未確認。
- 分野別演習、四択、正誤、解説、成績表、苦手問題の再演習。成績は端末保存、共有・同期なし。
- 問題ファイルは quiz.js。改訂時に別問題に同じIDを再利用しない。

## 利用条件・出典

JDLA公開例題の転載許可を確認できないため、公開例題の出題テーマを参考に独自問題を作成。非公開問題の入手・復元・転載・無断公開はしない。

- https://www.jdla.org/certificate/general/
- https://www.jdla.org/certificate/general/issues/
- https://www.jdla.org/g-qa/
- https://www.jdla.org/certificate/general/start/
- https://www.jdla.org/news/20261113001/
- https://www.jdla.org/news/20260911002/
- https://www.jdla.org/news/%E3%80%90%E3%81%8A%E7%9F%A5%E3%82%89%E3%81%9B%E3%80%91g%E6%A4%9C%E5%AE%9A%E9%81%8E%E5%8E%BB%E5%95%8F%E3%81%AE%E7%84%A1%E6%96%AD%E8%B2%A9%E5%A3%B2%E3%81%8A%E3%82%88%E3%81%B3%E3%81%9D%E3%81%AE%E5%AF%BE/

## 技術検証

JavaScript構文とオフラインPlaywrightで、PC幅は全収録問題、スマートフォン幅は分野別演習・採点・苦手復習・履歴・表示を確認。README画像はこの資格版の実画面。GitHub Actionsで再実行。元の [Quick Quiz](https://github.com/TKWebSE/quick-quiz) main 27584d71ff22581f94a8795b775be3ddb627035c から独立コピー。親アプリの成績、私的データ、鍵、Git履歴はコピーしていません。旧雛形の参考画像は本資格版の現行画面ではありません。

## マスコットの操作感（PC）

問題画面の踊るほしぐがちゃんにマウスポインターを近づけると、ガウス関数の距離減衰で絵だけが最大約10%ふくらみます。近づく・離れる動きは指数減衰で滑らかに収束します。実際のクリック領域、選択肢、得点・履歴と標準スクロールは変わりません。タッチ端末では従来のタップのみ、「動きを減らす」が有効な環境では無効です。

下の画像はオフラインChromiumの実画面（ポインターがマスコット上にある状態）です。

![問題画面で近接反応が見えるPC画面](docs/motion/mascot-proximity.jpg)
