# 京葉線システム（keiyo2）のページ遷移図

第10回 やってみよう(2)：スライド18ページ目のページ遷移図をもとに，自分の仕様に合わせて作成した．
削除は，詳細表示ページから実行する仕様とした．

## リソース名と機能

| 機能 | メソッド | リソース名 |
|---|---|---|
| 一覧表示 | GET | /keiyo2 |
| 新規登録フォームの表示 | GET | /keiyo2/create（/public/keiyo2_new.html へリダイレクト） |
| 新規登録の処理 | POST | /keiyo2 |
| 詳細表示 | GET | /keiyo2/:number |
| 編集フォームの表示 | GET | /keiyo2/edit/:number |
| 編集・更新の処理 | POST | /keiyo2/update/:number |
| 削除 | GET | /keiyo2/delete/:number |

## ページ遷移図

```mermaid
stateDiagram-v2
    state "/keiyo2（一覧）" as list
    state "/keiyo2/:number（詳細）" as detail
    state "/public/keiyo2_new.html（新規登録フォーム）" as newform
    state "POST /keiyo2（登録処理）" as create
    state "/keiyo2/edit/:number（編集フォーム）" as editform
    state "POST /keiyo2/update/:number（更新処理）" as update
    state "/keiyo2/delete/:number（削除処理）" as del
    [*] --> list
    list --> detail : 駅名を選ぶ
    detail --> list : 駅一覧に戻る
    list --> newform : 追加
    newform --> create : 登録
    create --> list : 一覧を表示
    newform --> list : 駅一覧に戻る
    detail --> editform : 編集
    editform --> update : 登録
    update --> list : 一覧へリダイレクト
    editform --> list : 一覧に戻る
    detail --> del : 削除
    del --> list : 一覧へリダイレクト
```

## 補足

- 登録処理の後は，登録できたことが分かるように一覧を表示する．
- 更新処理と削除処理の後は，一覧へリダイレクトする．
- 第9回で実装した GET による追加（/public/keiyo2_add.html → /keiyo2_add）も併せて残してある．
