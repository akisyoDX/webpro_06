# Webプログラミング 最終レポート タスクリスト

締切：2026-12-26 23:55（manabaにGitHub URL提出）
リポジトリ：https://github.com/akisyoDX/webpro_06

## 1. 設計・ドキュメント準備
- [x] 3システムの対象・スキーマ・共通URL方針の確定（`/expense`，`/training`，`/timetable`）
- [x] `spec.md` 全体骨組みと家計簿システム開発者向け仕様書の作成
- [x] `report_plan.md` の更新後遷移先を一覧ページへ統一
- [ ] `tasks.md`・`spec.md`・`report_plan.md` をコミット・push

## 2. システムA：家計簿システム（`/expense`）
- [ ] `app9.js`（`"use strict";` 必須）と `views/expense*.ejs`，`public/expense_new.html` を実装
- [ ] 一覧・詳細・追加・編集・削除・存在しないid指定時の動作確認
- [ ] `spec.md` の初期データ件数等を実実装に合わせて更新し，コミット・push

## 3. システムB：トレーニング記録システム（`/training`）
- [ ] `spec.md` にトレーニング記録の開発者向け仕様書を記入
- [ ] `app9.js` に `/training` 系ルートと `views/training*.ejs`，`public/training_new.html` を実装
- [ ] CRUDおよび異常系の動作確認後，コミット・push

## 4. システムC：時間割管理システム（`/timetable`）
- [ ] `spec.md` に時間割管理の開発者向け仕様書を記入
- [ ] `app9.js` に `/timetable` 系ルートと `views/timetable*.ejs`，`public/timetable_new.html` を実装
- [ ] CRUDおよび異常系の動作確認後，コミット・push

## 5. 仕様書仕上げ・提出
- [ ] `spec.md` の管理者向け（3システム共通）を記入
- [ ] `spec.md` の利用者向け（代表：家計簿システム＋起動画面スクリーンショット）を記入
- [ ] 実装と `spec.md` の整合性チェック（`"use strict";`，変数保存，URL統一，3部構成，GitHub URL）
- [ ] GitHubへ最終コミット・push，manabaへ提出
