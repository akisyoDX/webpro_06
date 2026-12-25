# 仕様書

GitHub URL：https://github.com/akisyoDX/webpro_06

## 利用者向け（代表：家計簿システム）

### 概要
家計簿システムは，日々の支出をWebブラウザ上で記録・管理するためのアプリケーションである．
一覧画面でこれまでの支出を確認し，必要に応じて新しい支出の追加，詳細の確認，内容の修正，不要な記録の削除ができる．
画面上部のメニューから，同じ操作感で「トレーニング記録」「時間割管理」へ切り替えることもできる．

### 使用できる機能
- **一覧表示**：ブラウザで家計簿ページを開くと，登録済みの支出が「日付」「品目」「金額（円）」の表形式で表示される．
- **詳細表示**：一覧表の中にある「品目」の名前をクリックすると，その支出の詳細画面へ移動し，ID・日付・品目・カテゴリ・金額・支払方法・メモのすべての項目を確認できる．
- **データ追加**：一覧画面の下にある「新規追加」ボタンを押すと入力画面が開く．日付・品目・カテゴリ・金額・支払方法・メモを入力して「登録」ボタンを押すと，データが追加されて一覧画面へ戻る．
- **データ編集**：詳細画面の下にある「編集」ボタンを押すと，現在の内容が入った編集画面が開く．内容を書き換えて「更新」ボタンを押すと，変更が反映されて一覧画面へ戻る．
- **データ削除**：詳細画面の下にある「削除」ボタンを押すと，その支出データが削除されて一覧画面へ戻る．

### 起動画面
（要添付：`node app9.js` 起動後にブラウザで家計簿一覧を開いたスクリーンショットを貼り付ける）

## 管理者向け（3システム共通）

### インストール方法
Node.js と npm がインストールされた環境で，本リポジトリをクローンし，必要なパッケージ（Express，EJS）をインストールする．

```bash
git clone <上記のGitHub URL>
cd webpro_06
npm install
```

### 起動方法
リポジトリのディレクトリ内で以下のコマンドを実行し，サーバを起動する．

```bash
node app9.js
```

ターミナルに `Example app listening on port 8080!` と表示されたら起動完了である．
Webブラウザでローカルホストのポート8080へアクセスする．

- 家計簿システム：`localhost:8080/expense`（`localhost:8080/` からも自動転送される）
- トレーニング記録システム：`localhost:8080/training`
- 時間割管理システム：`localhost:8080/timetable`

### 終了方法
サーバを起動しているターミナル上で `Ctrl + C` を押してプロセスを終了する．

### 起動できない場合
- **`Cannot find module 'express'` 等のエラーが出る場合**：依存パッケージが未インストールのため，`npm install` を実行してから再度 `node app9.js` を起動する．
- **`Error: listen EADDRINUSE: address already in use :::8080` が出る場合**：ポート8080が別プロセス（以前の `app5.js` 等）で使用されているため，既存のNode.jsプロセスを終了してから再起動する．
- **`node: command not found` が出る場合**：Node.js がインストールされていないか，PATH が通っていないため，Node.js の導入と環境変数を確認する．

### 分かっている不具合
- **データの永続化を行わない**：データはサーバ側JavaScriptの変数（配列）に保持しているため，サーバを終了・再起動すると追加・編集・削除した内容は初期データ（各5件）に戻る．
- **削除時の確認ダイアログがない**：詳細画面の「削除」リンクをクリックすると確認画面を挟まずに削除処理が実行される．

## 開発者向け

### 家計簿システム

#### システム概要・ファイル構成
家計簿の支出データを一覧表示・詳細表示・追加・編集・削除できる画面遷移＋HTMLフォーム型のWebアプリケーションである．
データはサーバ側JavaScriptの変数（配列）に保持するため，サーバを再起動すると起動後に追加・編集・削除した内容は失われ，初期データの状態に戻る．
また，JavaScriptファイルの先頭には `"use strict";` を記述する．

- サーバ本体：`app9.js`（待受ポート `8080`）
- テンプレート（EJS）：
  - 一覧画面：`views/expense.ejs`
  - 詳細画面：`views/expense_detail.ejs`
  - 編集画面：`views/expense_edit.ejs`
- 静的HTML（新規登録画面）：`public/expense_new.html`
- スタイルシート（3システム共通）：`public/style.css`

#### データ構造
サーバ側の配列変数 `expenses` に，1件の支出を1つのオブジェクトとして格納する．

| 項目名 | 型 | 内容・制約 |
| :--- | :--- | :--- |
| `id` | 数値 | レコードを一意に識別する番号．新規追加時は既存データの最大 `id` に1を加えた値（配列が空の場合は `1`）を採番し，削除時に既存レコードの `id` は振り直さない |
| `date` | 文字列 | 日付（`YYYY-MM-DD` 形式）．スペース・`/`・`-`・`.`・年月日区切りや全角数字で入力されてもサーバ側で `YYYY-MM-DD` 形式へ自動整形して保存する |
| `item` | 文字列 | 品目名 |
| `category` | 文字列 | カテゴリ（食費，交通費など） |
| `price` | 数値（非数値は文字列） | 金額（円）．半角・全角数字は数値型へ変換し，数値以外の文字列は `NaN` を防ぐため文字列のまま保持する |
| `payment` | 文字列 | 支払方法（現金，ICカードなど） |
| `memo` | 文字列 | メモ |

初期データはサーバ起動時に5件（`id`: 1〜5）を配列へ定義している．

#### ページ遷移
`keiyo2`（`app5.js`）と同じ画面遷移・URLパターンで操作を行う．

```mermaid
flowchart TD
    List["一覧画面 (GET /expense)"]
    Detail["詳細画面 (GET /expense/:id)"]
    CreateRoute["新規登録ルート (GET /expense/create)"]
    CreateForm["新規登録画面 (GET /public/expense_new.html)"]
    CreateAct["登録処理 (POST /expense)"]
    EditForm["編集画面 (GET /expense/edit/:id)"]
    EditAct["更新処理 (POST /expense/update/:id)"]
    DeleteAct["削除処理 (GET /expense/delete/:id)"]

    List -->|"品目をクリック"| Detail
    List -->|"新規追加リンクをクリック"| CreateRoute
    CreateRoute -->|"リダイレクト"| CreateForm
    CreateForm -->|"登録ボタンを押下"| CreateAct
    CreateAct -->|"追加後にリダイレクト"| List
    Detail -->|"編集リンクをクリック"| EditForm
    Detail -->|"削除リンクをクリック"| DeleteAct
    Detail -->|"一覧へ戻るリンクをクリック"| List
    EditForm -->|"更新ボタンを押下"| EditAct
    EditAct -->|"更新後にリダイレクト"| List
    DeleteAct -->|"削除後にリダイレクト"| List
```

- **追加・編集・削除後に表示する内容**：いずれも処理完了後に `GET /expense` へリダイレクトし，変更が反映された一覧画面を表示する．
- **存在しない `id` が指定された場合**：詳細・編集・更新・削除のいずれにおいても対象レコードが見つからないため，`GET /expense` へリダイレクトして一覧画面へ戻す．

#### リソースごとの機能の詳細
各リクエストの `:id` は配列添字ではなく，配列内のオブジェクトが持つ `id` プロパティとの一致検索によって対象を特定する．
なお，Expressのルート評価順の仕様上，`GET /expense/create` は `GET /expense/:id` より前に定義する（逆にすると `"create"` が `:id` として処理され，一覧へリダイレクトされる）．

| メソッド | リソース名 | 受け取るパラメータ | 処理内容と表示内容 |
| :--- | :--- | :--- | :--- |
| GET | `/expense` | なし | 配列内の全レコードを取得し，各レコードの**日付・品目・金額**を `views/expense.ejs` で描画する．品目から詳細画面（`/expense/:id`）へのリンク，および新規登録（`/expense/create`）へのリンクを配置する |
| GET | `/expense/create` | なし | 静的HTMLの新規登録画面（`/public/expense_new.html`）へリダイレクトする（`GET /expense/:id` より前に定義する） |
| GET | `/public/expense_new.html` | なし | `id` を除く6項目（`date`, `item`, `category`, `price`, `payment`, `memo`）を入力し，`POST /expense` へ送信するHTMLフォームを表示する |
| POST | `/expense` | フォーム本文（6項目） | 既存最大 `id + 1`（空配列なら `1`）を採番し，`date` を `YYYY-MM-DD` へ自動整形，`price` を数値変換（非数値は文字列保持）したオブジェクトを配列末尾へ追加する．完了後，`/expense` へリダイレクトする |
| GET | `/expense/:id` | パス `:id` | `:id` を数値変換して配列から一致するレコードを検索する．存在すれば**全7項目**，編集リンク（`/expense/edit/:id`），削除リンク（`/expense/delete/:id`），一覧へ戻るリンク（`/expense`）を `views/expense_detail.ejs` で描画する．存在しなければ `/expense` へリダイレクトする |
| GET | `/expense/edit/:id` | パス `:id` | `:id` を数値変換して配列から一致するレコードを検索し，現在の値が初期入力された編集フォームを `views/expense_edit.ejs` で描画する．存在しなければ `/expense` へリダイレクトする |
| POST | `/expense/update/:id` | パス `:id`，フォーム本文（6項目） | `:id` を数値変換して配列から一致するレコードを検索し，`id` 以外の6項目（`date` は自動整形，`price` は数値変換・非数値は文字列保持）を上書きする．完了後（および対象不在時），`/expense` へリダイレクトする |
| GET | `/expense/delete/:id` | パス `:id` | `:id` を数値変換して配列から一致するレコードを検索し，該当要素を配列から削除する．完了後（および対象不在時），`/expense` へリダイレクトする |

#### 統一からの例外・授業未説明技術
- **統一からの例外**：なし（`keiyo2` および他2システム `/training`，`/timetable` と同一のURL設計・ページ遷移で統一している．なお，ルートパス `GET /` は代表システム `/expense` へリダイレクトする補助ルートとして定義している）
- **授業未説明技術**：なし（授業で扱ったExpress・EJS・HTMLフォーム・CSSのみを使用している）

### トレーニング記録システム

#### システム概要・ファイル構成
筋力トレーニングの記録を一覧表示・詳細表示・追加・編集・削除できる画面遷移＋HTMLフォーム型のWebアプリケーションである．
データはサーバ側JavaScriptの変数（配列）に保持するため，サーバを再起動すると起動後に追加・編集・削除した内容は失われ，初期データの状態に戻る．
また，JavaScriptファイルの先頭には `"use strict";` を記述している．

- サーバ本体：`app9.js`（待受ポート `8080`）
- テンプレート（EJS）：
  - 一覧画面：`views/training.ejs`
  - 詳細画面：`views/training_detail.ejs`
  - 編集画面：`views/training_edit.ejs`
- 静的HTML（新規登録画面）：`public/training_new.html`
- スタイルシート（3システム共通）：`public/style.css`

#### データ構造
サーバ側の配列変数 `trainings` に，1件のトレーニング記録を1つのオブジェクトとして格納する．

| 項目名 | 型 | 内容・制約 |
| :--- | :--- | :--- |
| `id` | 数値 | レコードを一意に識別する番号．新規追加時は既存データの最大 `id` に1を加えた値（配列が空の場合は `1`）を採番し，削除時に既存レコードの `id` は振り直さない |
| `date` | 文字列 | 日付（`YYYY-MM-DD` 形式）．スペース・`/`・`-`・`.`・年月日区切りや全角数字で入力されてもサーバ側で `YYYY-MM-DD` 形式へ自動整形して保存する |
| `exercise` | 文字列 | 種目名（ベンチプレス，スクワットなど） |
| `weight` | 数値または文字列 | 重量（kg）．半角・全角数字（小数含む）は数値型へ変換し，「自重」など文字入力も可とする（`NaN` を防ぐため文字列のまま保持） |
| `reps` | 数値（非数値は文字列） | 1セットあたりの回数．半角・全角数字は数値型へ変換し，非数値は文字列のまま保持する |
| `sets` | 数値（非数値は文字列） | セット数．半角・全角数字は数値型へ変換し，非数値は文字列のまま保持する |
| `memo` | 文字列 | メモ |

初期データはサーバ起動時に5件（`id`: 1〜5）を配列へ定義している．

#### ページ遷移
家計簿システムと同一の画面遷移・URLパターン（ベースパス `/training`）で操作を行う．

```mermaid
flowchart TD
    List["一覧画面 (GET /training)"]
    Detail["詳細画面 (GET /training/:id)"]
    CreateRoute["新規登録ルート (GET /training/create)"]
    CreateForm["新規登録画面 (GET /public/training_new.html)"]
    CreateAct["登録処理 (POST /training)"]
    EditForm["編集画面 (GET /training/edit/:id)"]
    EditAct["更新処理 (POST /training/update/:id)"]
    DeleteAct["削除処理 (GET /training/delete/:id)"]

    List -->|"種目をクリック"| Detail
    List -->|"新規追加リンクをクリック"| CreateRoute
    CreateRoute -->|"リダイレクト"| CreateForm
    CreateForm -->|"登録ボタンを押下"| CreateAct
    CreateAct -->|"追加後にリダイレクト"| List
    Detail -->|"編集リンクをクリック"| EditForm
    Detail -->|"削除リンクをクリック"| DeleteAct
    Detail -->|"一覧へ戻るリンクをクリック"| List
    EditForm -->|"更新ボタンを押下"| EditAct
    EditAct -->|"更新後にリダイレクト"| List
    DeleteAct -->|"削除後にリダイレクト"| List
```

- **追加・編集・削除後に表示する内容**：いずれも処理完了後に `GET /training` へリダイレクトし，変更が反映された一覧画面を表示する．
- **存在しない `id` が指定された場合**：詳細・編集・更新・削除のいずれにおいても対象レコードが見つからないため，`GET /training` へリダイレクトして一覧画面へ戻す．

#### リソースごとの機能の詳細
各リクエストの `:id` は配列内のオブジェクトが持つ `id` プロパティとの一致検索によって対象を特定する．`GET /training/create` は `GET /training/:id` より前に定義している．

| メソッド | リソース名 | 受け取るパラメータ | 処理内容と表示内容 |
| :--- | :--- | :--- | :--- |
| GET | `/training` | なし | 配列内の全レコードを取得し，各レコードの**日付・種目・重量**を `views/training.ejs` で描画する．種目から詳細画面（`/training/:id`）へのリンク，および新規登録（`/training/create`）へのリンクを配置する |
| GET | `/training/create` | なし | 静的HTMLの新規登録画面（`/public/training_new.html`）へリダイレクトする（`GET /training/:id` より前に定義） |
| GET | `/public/training_new.html` | なし | `id` を除く6項目（`date`, `exercise`, `weight`, `reps`, `sets`, `memo`）を入力し，`POST /training` へ送信するHTMLフォームを表示する |
| POST | `/training` | フォーム本文（6項目） | 既存最大 `id + 1`（空配列なら `1`）を採番し，`date` を `YYYY-MM-DD` へ自動整形，`weight`・`reps`・`sets` を数値変換（非数値は文字列保持）したオブジェクトを配列末尾へ追加する．完了後，`/training` へリダイレクトする |
| GET | `/training/:id` | パス `:id` | `:id` を数値変換して配列から一致するレコードを検索する．存在すれば**全7項目**，編集リンク（`/training/edit/:id`），削除リンク（`/training/delete/:id`），一覧へ戻るリンク（`/training`）を `views/training_detail.ejs` で描画する．存在しなければ `/training` へリダイレクトする |
| GET | `/training/edit/:id` | パス `:id` | `:id` を数値変換して配列から一致するレコードを検索し，現在の値が初期入力された編集フォームを `views/training_edit.ejs` で描画する．存在しなければ `/training` へリダイレクトする |
| POST | `/training/update/:id` | パス `:id`，フォーム本文（6項目） | `:id` を数値変換して配列から一致するレコードを検索し，`id` 以外の6項目（`date` は自動整形，`weight`・`reps`・`sets` は数値変換・非数値は文字列保持）を上書きする．完了後（および対象不在時），`/training` へリダイレクトする |
| GET | `/training/delete/:id` | パス `:id` | `:id` を数値変換して配列から一致するレコードを検索し，該当要素を配列から削除する．完了後（および対象不在時），`/training` へリダイレクトする |

#### 統一からの例外・授業未説明技術
- **統一からの例外**：なし（家計簿・時間割管理と同一のURL設計・ページ遷移で統一している）
- **授業未説明技術**：なし（授業で扱ったExpress・EJS・HTMLフォーム・CSSのみを使用している）

### 時間割管理システム

#### システム概要・ファイル構成
履修している授業の時間割を一覧表示・詳細表示・追加・編集・削除できる画面遷移＋HTMLフォーム型のWebアプリケーションである．
データはサーバ側JavaScriptの変数（配列）に保持するため，サーバを再起動すると起動後に追加・編集・削除した内容は失われ，初期データの状態に戻る．
また，JavaScriptファイルの先頭には `"use strict";` を記述している．

- サーバ本体：`app9.js`（待受ポート `8080`）
- テンプレート（EJS）：
  - 一覧画面：`views/timetable.ejs`
  - 詳細画面：`views/timetable_detail.ejs`
  - 編集画面：`views/timetable_edit.ejs`
- 静的HTML（新規登録画面）：`public/timetable_new.html`
- スタイルシート（3システム共通）：`public/style.css`

#### データ構造
サーバ側の配列変数 `timetables` に，1件の授業を1つのオブジェクトとして格納する．

| 項目名 | 型 | 内容・制約 |
| :--- | :--- | :--- |
| `id` | 数値 | レコードを一意に識別する番号．新規追加時は既存データの最大 `id` に1を加えた値（配列が空の場合は `1`）を採番し，削除時に既存レコードの `id` は振り直さない |
| `name` | 文字列 | 授業名 |
| `day` | 文字列 | 曜日（月，火，水，木，金など） |
| `period` | 数値（非数値は文字列） | 時限．半角・全角数字は数値型へ変換し，非数値は文字列のまま保持する |
| `room` | 文字列 | 教室 |
| `teacher` | 文字列 | 担当教員 |
| `credit` | 数値（非数値は文字列） | 単位数．半角・全角数字は数値型へ変換し，非数値は文字列のまま保持する |

初期データはサーバ起動時に5件（`id`: 1〜5）を配列へ定義している．

#### ページ遷移
家計簿システムと同一の画面遷移・URLパターン（ベースパス `/timetable`）で操作を行う．

```mermaid
flowchart TD
    List["一覧画面 (GET /timetable)"]
    Detail["詳細画面 (GET /timetable/:id)"]
    CreateRoute["新規登録ルート (GET /timetable/create)"]
    CreateForm["新規登録画面 (GET /public/timetable_new.html)"]
    CreateAct["登録処理 (POST /timetable)"]
    EditForm["編集画面 (GET /timetable/edit/:id)"]
    EditAct["更新処理 (POST /timetable/update/:id)"]
    DeleteAct["削除処理 (GET /timetable/delete/:id)"]

    List -->|"授業名をクリック"| Detail
    List -->|"新規追加リンクをクリック"| CreateRoute
    CreateRoute -->|"リダイレクト"| CreateForm
    CreateForm -->|"登録ボタンを押下"| CreateAct
    CreateAct -->|"追加後にリダイレクト"| List
    Detail -->|"編集リンクをクリック"| EditForm
    Detail -->|"削除リンクをクリック"| DeleteAct
    Detail -->|"一覧へ戻るリンクをクリック"| List
    EditForm -->|"更新ボタンを押下"| EditAct
    EditAct -->|"更新後にリダイレクト"| List
    DeleteAct -->|"削除後にリダイレクト"| List
```

- **追加・編集・削除後に表示する内容**：いずれも処理完了後に `GET /timetable` へリダイレクトし，変更が反映された一覧画面を表示する．
- **存在しない `id` が指定された場合**：詳細・編集・更新・削除のいずれにおいても対象レコードが見つからないため，`GET /timetable` へリダイレクトして一覧画面へ戻す．

#### リソースごとの機能の詳細
各リクエストの `:id` は配列内のオブジェクトが持つ `id` プロパティとの一致検索によって対象を特定する．`GET /timetable/create` は `GET /timetable/:id` より前に定義している．

| メソッド | リソース名 | 受け取るパラメータ | 処理内容と表示内容 |
| :--- | :--- | :--- | :--- |
| GET | `/timetable` | なし | 配列内の全レコードを取得し，各レコードの**授業名・曜日・時限**を `views/timetable.ejs` で描画する．授業名から詳細画面（`/timetable/:id`）へのリンク，および新規登録（`/timetable/create`）へのリンクを配置する |
| GET | `/timetable/create` | なし | 静的HTMLの新規登録画面（`/public/timetable_new.html`）へリダイレクトする（`GET /timetable/:id` より前に定義） |
| GET | `/public/timetable_new.html` | なし | `id` を除く6項目（`name`, `day`, `period`, `room`, `teacher`, `credit`）を入力し，`POST /timetable` へ送信するHTMLフォームを表示する |
| POST | `/timetable` | フォーム本文（6項目） | 既存最大 `id + 1`（空配列なら `1`）を採番し，`period`・`credit` を数値変換（非数値は文字列保持）したオブジェクトを配列末尾へ追加する．完了後，`/timetable` へリダイレクトする |
| GET | `/timetable/:id` | パス `:id` | `:id` を数値変換して配列から一致するレコードを検索する．存在すれば**全7項目**，編集リンク（`/timetable/edit/:id`），削除リンク（`/timetable/delete/:id`），一覧へ戻るリンク（`/timetable`）を `views/timetable_detail.ejs` で描画する．存在しなければ `/timetable` へリダイレクトする |
| GET | `/timetable/edit/:id` | パス `:id` | `:id` を数値変換して配列から一致するレコードを検索し，現在の値が初期入力された編集フォームを `views/timetable_edit.ejs` で描画する．存在しなければ `/timetable` へリダイレクトする |
| POST | `/timetable/update/:id` | パス `:id`，フォーム本文（6項目） | `:id` を数値変換して配列から一致するレコードを検索し，`id` 以外の6項目（`period`・`credit` は数値変換・非数値は文字列保持）を上書きする．完了後（および対象不在時），`/timetable` へリダイレクトする |
| GET | `/timetable/delete/:id` | パス `:id` | `:id` を数値変換して配列から一致するレコードを検索し，該当要素を配列から削除する．完了後（および対象不在時），`/timetable` へリダイレクトする |

#### 統一からの例外・授業未説明技術
- **統一からの例外**：なし（家計簿・トレーニング記録と同一のURL設計・ページ遷移で統一している）
- **授業未説明技術**：なし（授業で扱ったExpress・EJS・HTMLフォーム・CSSのみを使用している）
