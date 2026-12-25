# Webプログラミング 最終レポート タスクリスト

締切：2026-12-26 23:55（manabaにGitHub URL提出）
リポジトリ：https://github.com/akisyoDX/webpro_06

## 1. 設計・ドキュメント準備
- [x] 3システムの対象・スキーマ・共通URL方針の確定（`/expense`，`/training`，`/timetable`）
- [x] `spec.md` 全体骨組みと家計簿システム開発者向け仕様書の作成
- [x] `report_plan.md` の更新後遷移先を一覧ページへ統一
- [x] `tasks.md`・`spec.md`・`report_plan.md` をローカルコミット

## 2. システムA：家計簿システム（`/expense`）
- [x] `app9.js`（`"use strict";` 必須）と `views/expense*.ejs`，`public/expense_new.html` を実装
- [x] 構文・テンプレート検証を実施し，ローカルコミット

## 3. システムB：トレーニング記録システム（`/training`）
- [x] `spec.md` にトレーニング記録の開発者向け仕様書を記入
- [x] `app9.js` に `/training` 系ルートと `views/training*.ejs`，`public/training_new.html` を実装
- [x] 構文・テンプレート検証を実施し，ローカルコミット

## 4. システムC：時間割管理システム（`/timetable`）
- [x] `spec.md` に時間割管理の開発者向け仕様書を記入
- [x] `app9.js` に `/timetable` 系ルートと `views/timetable*.ejs`，`public/timetable_new.html` を実装
- [x] 構文・テンプレート検証を実施し，ローカルコミット

## 5. 仕様書仕上げ・提出
- [x] `spec.md` の管理者向け（3システム共通）を記入
- [x] `spec.md` の利用者向け（代表：家計簿システム）の文章を記入
- [ ] 実ブラウザで `node app9.js` の動作確認を行い，起動画面スクリーンショットを `spec.md` へ貼付
- [ ] GitHubへ `git push origin main`，manabaへURL提出
