# ページ遷移図

## 京葉線データベースアプリ（keiyo2）

削除は詳細表示のページから実行する．

```mermaid
stateDiagram-v2
    state "一覧表示 GET /keiyo2" as list
    state "詳細表示 GET /keiyo2/:number" as detail
    state "追加フォーム GET /keiyo2/create" as create
    state "新規登録処理 POST /keiyo2" as add
    state "編集フォーム GET /keiyo2/edit/:number" as edit
    state "更新処理 POST /keiyo2/update/:number" as update
    state "削除処理 GET /keiyo2/delete/:number" as del
    [*] --> list
    list --> detail : 駅名をクリック
    detail --> list : 駅一覧に戻る
    list --> create : 追加
    create --> add : 登録ボタン
    add --> list
    detail --> edit : 編集
    edit --> update : 登録ボタン
    update --> list : リダイレクト
    detail --> del : 削除
    del --> list : リダイレクト
```

## レポート用の3つのシステム（LoLのチーム，スポーツカー，フレンチの料理）

3つのシステムは操作を統一するため，同じページ遷移とする．
`<システム名>` には `lol`，`car`，`french` のいずれかが入る．
削除は取り消せないため，詳細表示から削除確認のページをはさんでから削除する．

```mermaid
stateDiagram-v2
    state "一覧表示 GET /システム名" as list
    state "詳細表示 GET /システム名/:number" as detail
    state "追加フォーム GET /システム名/create" as create
    state "新規登録処理 POST /システム名" as add
    state "編集フォーム GET /システム名/edit/:number" as edit
    state "更新処理 POST /システム名/update/:number" as update
    state "削除確認 GET /システム名/delete/:number" as delconf
    state "削除処理 POST /システム名/delete/:number" as del
    [*] --> list
    list --> detail : 名前をクリック
    detail --> list : 一覧に戻る
    list --> create : 追加する
    create --> add : 登録ボタン
    add --> list : リダイレクト
    detail --> edit : 編集
    edit --> update : 登録ボタン
    update --> list : リダイレクト
    detail --> delconf : 削除
    delconf --> del : 削除ボタン
    delconf --> detail : キャンセル
    del --> list : リダイレクト
```
