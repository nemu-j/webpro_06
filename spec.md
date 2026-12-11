# 開発者向け仕様書（仮）

- 作成者：大島慈英（26G1027）
- ソースコード：https://github.com/nemu-j/webpro_06
- プログラム：`report.js`

本書は，京葉線システム以外に開発する3つのWebアプリケーションの開発者向け仕様書（仮）である．
読者は，自分自身と，今後プログラムを改良しようとする開発者を想定する．
各システムについて，データ構造，ページ遷移（HTTPメソッドとリソース名），リソースごとの機能の詳細を示す．

> [!NOTE]
> 現在のプログラムは一覧・詳細・追加（`/lol_add` などのクエリパラメータ方式）のみ実装している．
> 本書はREST APIへの移行後の仕様であり，削除と変更は未実装である．

## 1. 共通の設計方針

### 1.1 統一した操作
3つのシステムで操作を統一するため，リソース名とページ遷移を同じ形にそろえる．
以下の表の `<システム名>` には `lol`，`car`，`french` のいずれかが入る．

| 機能 | HTTPメソッド | リソース名 | 内容 |
|---|---|---|---|
| 一覧表示 | GET | `/<システム名>` | データの一覧を表示する |
| 追加フォーム | GET | `/<システム名>/create` | 追加フォームを表示する |
| 詳細表示 | GET | `/<システム名>/:number` | `number` 番目のデータの詳細を表示する |
| 編集フォーム | GET | `/<システム名>/edit/:number` | `number` 番目のデータの編集フォームを表示する |
| 削除確認 | GET | `/<システム名>/delete/:number` | `number` 番目のデータの削除確認ページを表示する |
| 新規登録処理 | POST | `/<システム名>` | フォームの値でデータを追加する |
| 更新処理 | POST | `/<システム名>/update/:number` | フォームの値で `number` 番目のデータを書き換える |
| 削除処理 | POST | `/<システム名>/delete/:number` | `number` 番目のデータを削除する |

HTTPメソッドには，データの更新に使うPUTや削除に使うDELETEもある．
しかし，HTMLのフォームはGETとPOSTしか送信できないため，keiyo2と同じく，更新処理と削除処理もPOSTで行う．

### 1.2 パラメータの受け取り方
- `:number` はパスパラメータであり，`req.params.number` で受け取る．idではなく配列の番号（0から始まる）である．
- 新規登録と更新のフォームは `method="post"` で送信し，値はリクエストボディから `req.body` で受け取る．
  そのため，`app.use(express.urlencoded({ extended: true }));` を追加する．
- 数値の項目は `Number()` で数値に変換してから記録する．

### 1.3 処理後に表示する内容
| 処理 | 処理後の表示 |
|---|---|
| 追加 | 一覧ページにリダイレクトする（追加したデータは一覧の最後に表示される） |
| 変更 | 一覧ページにリダイレクトする |
| 削除 | 一覧ページにリダイレクトする |

### 1.4 実装上の注意
- `app.get("/<システム名>/create", …)` は `app.get("/<システム名>/:number", …)` より前に書く．逆にすると `create` が `:number` として扱われ，詳細表示になってしまう．
- 新規登録時のidは，フォームから入力させず `配列の長さ + 1` で付ける．
- 編集フォームの送信先は，idから計算せず，詳細表示から受け取った配列の番号を使って `/<システム名>/update/<%= id %>` とする．
- 削除は取り消せないため，詳細ページから直接削除せず，確認ページを1枚はさむ．
- データは変数（配列）内に記録するため，サーバを停止すると追加・変更・削除の結果は失われる．

## 2. LoLのチーム管理システム

### 2.1 概要
League of Legends（LoL）のプロチームの情報（所属リーグ，略称など）を管理する．

### 2.2 データ構造
データは配列 `lol` に，1件を1つのオブジェクトとして記録する．

| 項目名 | 型 | 説明 | 例 |
|---|---|---|---|
| id | 数値 | チームの番号（追加時に自動で付ける） | 1 |
| team | 文字列 | チーム名 | T1 |
| region | 文字列 | 所属する地域リーグ | LCK |
| code | 文字列 | チームの略称 | T1 |
| country | 文字列 | 拠点の国・地域 | 韓国 |

### 2.3 ページ遷移
一覧ページのチーム名をクリックすると詳細ページに移動する．
詳細ページには「編集」「削除」「一覧に戻る」のリンクを置き，一覧ページには「追加する」のリンクを置く．

```mermaid
stateDiagram-v2
    state "一覧表示 GET /lol" as list
    state "詳細表示 GET /lol/:number" as detail
    state "追加フォーム GET /lol/create" as create
    state "新規登録処理 POST /lol" as add
    state "編集フォーム GET /lol/edit/:number" as edit
    state "更新処理 POST /lol/update/:number" as update
    state "削除確認 GET /lol/delete/:number" as delconf
    state "削除処理 POST /lol/delete/:number" as del
    [*] --> list
    list --> detail : チーム名をクリック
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

### 2.4 HTTPメソッドとリソース名の一覧
| HTTPメソッド | リソース名 | 機能 | 使用するテンプレート等 |
|---|---|---|---|
| GET | `/lol` | 一覧表示 | `views/lol_list.ejs` |
| GET | `/lol/create` | 追加フォームの表示 | `public/lol_add.html` にリダイレクト |
| GET | `/lol/:number` | 詳細表示 | `views/lol_detail.ejs` |
| GET | `/lol/edit/:number` | 編集フォームの表示 | `views/lol_edit.ejs`（新規作成） |
| GET | `/lol/delete/:number` | 削除確認の表示 | `views/lol_delete.ejs`（新規作成） |
| POST | `/lol` | 新規登録処理 | `/lol` にリダイレクト |
| POST | `/lol/update/:number` | 更新処理 | `/lol` にリダイレクト |
| POST | `/lol/delete/:number` | 削除処理 | `/lol` にリダイレクト |

### 2.5 リソースごとの機能の詳細

#### GET `/lol`（一覧表示）
- 配列 `lol` を `lol_list.ejs` に渡して表で表示する．
- チーム名には `/lol/<配列の番号>` へのリンクを付ける．
- 表の下に `/lol/create` への「追加する」リンクを置く．

#### GET `/lol/create`（追加フォームの表示）
- `res.redirect('/public/lol_add.html')` で追加フォームに移動する．
- フォームは `action="/lol" method="post"` で送信し，入力欄は `team`, `region`, `code`, `country` とする．すべて `required` とする．

#### GET `/lol/:number`（詳細表示）
- `req.params.number` 番目のデータを `lol_detail.ejs` に渡し，全項目を表示する．
- 配列の番号も `id` として渡し，「編集」（`/lol/edit/<番号>`），「削除」（`/lol/delete/<番号>`），「一覧に戻る」（`/lol`）のリンクを置く．

#### GET `/lol/edit/:number`（編集フォームの表示）
- `req.params.number` 番目のデータを `lol_edit.ejs` に渡し，現在の値を入れた入力欄を表示する．
- フォームは `action="/lol/update/<番号>" method="post"` で送信する．

#### GET `/lol/delete/:number`（削除確認の表示）
- `req.params.number` 番目のデータを `lol_delete.ejs` に渡し，「このデータを削除しますか？」と主な項目を表示する．
- 「削除」ボタンは `action="/lol/delete/<番号>" method="post"` のフォームで送信し，「キャンセル」は詳細ページへのリンクとする．

#### POST `/lol`（新規登録処理）
- `req.body` から `team`, `region`, `code`, `country` を受け取る．
- idは `lol.length + 1` とし，`lol.push()` で配列の最後に追加する．
- 処理後，`res.redirect('/lol')` で一覧に戻る．

#### POST `/lol/update/:number`（更新処理）
- `req.body` から `team`, `region`, `code`, `country` を受け取り，`lol[req.params.number]` の各項目を書き換える．idは変更しない．
- 処理後，`res.redirect('/lol')` で一覧に戻る．

#### POST `/lol/delete/:number`（削除処理）
- `lol.splice( req.params.number, 1 )` で `number` 番目のデータを削除する．
- 処理後，`res.redirect('/lol')` で一覧に戻る．

### 2.6 独自機能
| HTTPメソッド | リソース名 | パラメータ | 機能 | テンプレート |
|---|---|---|---|---|
| GET | `/lol_region` | region（クエリパラメータ） | 指定した地域リーグのチームだけを一覧表示する | `views/lol_region.ejs` |

## 3. スポーツカー管理システム

### 3.1 概要
スポーツカーの情報（メーカー，エンジン，最高出力など）を管理する．

### 3.2 データ構造
データは配列 `car` に，1件を1つのオブジェクトとして記録する．

| 項目名 | 型 | 説明 | 例 |
|---|---|---|---|
| id | 数値 | 車の番号（追加時に自動で付ける） | 1 |
| name | 文字列 | 車名 | マスタング GT |
| maker | 文字列 | メーカー | フォード |
| country | 文字列 | メーカーの国 | アメリカ |
| engine | 文字列 | エンジン形式 | 5.0L V8 |
| power | 数値 | 最高出力（PS） | 486 |

### 3.3 ページ遷移
一覧ページの車名をクリックすると詳細ページに移動する．
詳細ページには「編集」「削除」「一覧に戻る」のリンクを置き，一覧ページには「追加する」のリンクを置く．

```mermaid
stateDiagram-v2
    state "一覧表示 GET /car" as list
    state "詳細表示 GET /car/:number" as detail
    state "追加フォーム GET /car/create" as create
    state "新規登録処理 POST /car" as add
    state "編集フォーム GET /car/edit/:number" as edit
    state "更新処理 POST /car/update/:number" as update
    state "削除確認 GET /car/delete/:number" as delconf
    state "削除処理 POST /car/delete/:number" as del
    [*] --> list
    list --> detail : 車名をクリック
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

### 3.4 HTTPメソッドとリソース名の一覧
| HTTPメソッド | リソース名 | 機能 | 使用するテンプレート等 |
|---|---|---|---|
| GET | `/car` | 一覧表示 | `views/car_list.ejs` |
| GET | `/car/create` | 追加フォームの表示 | `public/car_add.html` にリダイレクト |
| GET | `/car/:number` | 詳細表示 | `views/car_detail.ejs` |
| GET | `/car/edit/:number` | 編集フォームの表示 | `views/car_edit.ejs`（新規作成） |
| GET | `/car/delete/:number` | 削除確認の表示 | `views/car_delete.ejs`（新規作成） |
| POST | `/car` | 新規登録処理 | `/car` にリダイレクト |
| POST | `/car/update/:number` | 更新処理 | `/car` にリダイレクト |
| POST | `/car/delete/:number` | 削除処理 | `/car` にリダイレクト |

### 3.5 リソースごとの機能の詳細

#### GET `/car`（一覧表示）
- 配列 `car` を `car_list.ejs` に渡して表で表示する．
- 車名には `/car/<配列の番号>` へのリンクを付ける．
- 表の下に `/car/create` への「追加する」リンクを置く．

#### GET `/car/create`（追加フォームの表示）
- `res.redirect('/public/car_add.html')` で追加フォームに移動する．
- フォームは `action="/car" method="post"` で送信し，入力欄は `name`, `maker`, `country`, `engine`, `power` とする．すべて `required` とする．

#### GET `/car/:number`（詳細表示）
- `req.params.number` 番目のデータを `car_detail.ejs` に渡し，全項目を表示する．
- 配列の番号も `id` として渡し，「編集」（`/car/edit/<番号>`），「削除」（`/car/delete/<番号>`），「一覧に戻る」（`/car`）のリンクを置く．

#### GET `/car/edit/:number`（編集フォームの表示）
- `req.params.number` 番目のデータを `car_edit.ejs` に渡し，現在の値を入れた入力欄を表示する．
- フォームは `action="/car/update/<番号>" method="post"` で送信する．

#### GET `/car/delete/:number`（削除確認の表示）
- `req.params.number` 番目のデータを `car_delete.ejs` に渡し，「このデータを削除しますか？」と主な項目を表示する．
- 「削除」ボタンは `action="/car/delete/<番号>" method="post"` のフォームで送信し，「キャンセル」は詳細ページへのリンクとする．

#### POST `/car`（新規登録処理）
- `req.body` から `name`, `maker`, `country`, `engine`, `power` を受け取る．`power` は `Number()` で数値に変換する．
- idは `car.length + 1` とし，`car.push()` で配列の最後に追加する．
- 処理後，`res.redirect('/car')` で一覧に戻る．

#### POST `/car/update/:number`（更新処理）
- `req.body` から `name`, `maker`, `country`, `engine`, `power` を受け取り，`car[req.params.number]` の各項目を書き換える．`power` は `Number()` で数値に変換する．idは変更しない．
- 処理後，`res.redirect('/car')` で一覧に戻る．

#### POST `/car/delete/:number`（削除処理）
- `car.splice( req.params.number, 1 )` で `number` 番目のデータを削除する．
- 処理後，`res.redirect('/car')` で一覧に戻る．

### 3.6 独自機能
| HTTPメソッド | リソース名 | パラメータ | 機能 | テンプレート |
|---|---|---|---|---|
| GET | `/car_power` | power（クエリパラメータ） | 入力した値以上の最高出力を持つ車だけを一覧表示する | `views/car_power.ejs` |

## 4. フレンチの料理管理システム

### 4.1 概要
フランス料理（フレンチ）のメニュー（コースでの位置，主な食材，価格）を管理する．

### 4.2 データ構造
データは配列 `french` に，1件を1つのオブジェクトとして記録する．

| 項目名 | 型 | 説明 | 例 |
|---|---|---|---|
| id | 数値 | 料理の番号（追加時に自動で付ける） | 1 |
| name | 文字列 | 料理名 | ブイヤベース |
| course | 文字列 | コースでの位置（前菜，スープ，魚料理，肉料理，デザート） | 魚料理 |
| ingredient | 文字列 | 主な食材 | 魚介類 |
| price | 数値 | 価格（円） | 3200 |

### 4.3 ページ遷移
一覧ページの料理名をクリックすると詳細ページに移動する．
詳細ページには「編集」「削除」「一覧に戻る」のリンクを置き，一覧ページには「追加する」のリンクを置く．

```mermaid
stateDiagram-v2
    state "一覧表示 GET /french" as list
    state "詳細表示 GET /french/:number" as detail
    state "追加フォーム GET /french/create" as create
    state "新規登録処理 POST /french" as add
    state "編集フォーム GET /french/edit/:number" as edit
    state "更新処理 POST /french/update/:number" as update
    state "削除確認 GET /french/delete/:number" as delconf
    state "削除処理 POST /french/delete/:number" as del
    [*] --> list
    list --> detail : 料理名をクリック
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

### 4.4 HTTPメソッドとリソース名の一覧
| HTTPメソッド | リソース名 | 機能 | 使用するテンプレート等 |
|---|---|---|---|
| GET | `/french` | 一覧表示 | `views/french_list.ejs` |
| GET | `/french/create` | 追加フォームの表示 | `public/french_add.html` にリダイレクト |
| GET | `/french/:number` | 詳細表示 | `views/french_detail.ejs` |
| GET | `/french/edit/:number` | 編集フォームの表示 | `views/french_edit.ejs`（新規作成） |
| GET | `/french/delete/:number` | 削除確認の表示 | `views/french_delete.ejs`（新規作成） |
| POST | `/french` | 新規登録処理 | `/french` にリダイレクト |
| POST | `/french/update/:number` | 更新処理 | `/french` にリダイレクト |
| POST | `/french/delete/:number` | 削除処理 | `/french` にリダイレクト |

### 4.5 リソースごとの機能の詳細

#### GET `/french`（一覧表示）
- 配列 `french` を `french_list.ejs` に渡して表で表示する．
- 料理名には `/french/<配列の番号>` へのリンクを付ける．
- 表の下に `/french/create` への「追加する」リンクを置く．

#### GET `/french/create`（追加フォームの表示）
- `res.redirect('/public/french_add.html')` で追加フォームに移動する．
- フォームは `action="/french" method="post"` で送信し，入力欄は `name`, `course`, `ingredient`, `price` とする．すべて `required` とする．

#### GET `/french/:number`（詳細表示）
- `req.params.number` 番目のデータを `french_detail.ejs` に渡し，全項目を表示する．
- 配列の番号も `id` として渡し，「編集」（`/french/edit/<番号>`），「削除」（`/french/delete/<番号>`），「一覧に戻る」（`/french`）のリンクを置く．

#### GET `/french/edit/:number`（編集フォームの表示）
- `req.params.number` 番目のデータを `french_edit.ejs` に渡し，現在の値を入れた入力欄を表示する．
- フォームは `action="/french/update/<番号>" method="post"` で送信する．

#### GET `/french/delete/:number`（削除確認の表示）
- `req.params.number` 番目のデータを `french_delete.ejs` に渡し，「このデータを削除しますか？」と主な項目を表示する．
- 「削除」ボタンは `action="/french/delete/<番号>" method="post"` のフォームで送信し，「キャンセル」は詳細ページへのリンクとする．

#### POST `/french`（新規登録処理）
- `req.body` から `name`, `course`, `ingredient`, `price` を受け取る．`price` は `Number()` で数値に変換する．
- idは `french.length + 1` とし，`french.push()` で配列の最後に追加する．
- 処理後，`res.redirect('/french')` で一覧に戻る．

#### POST `/french/update/:number`（更新処理）
- `req.body` から `name`, `course`, `ingredient`, `price` を受け取り，`french[req.params.number]` の各項目を書き換える．`price` は `Number()` で数値に変換する．idは変更しない．
- 処理後，`res.redirect('/french')` で一覧に戻る．

#### POST `/french/delete/:number`（削除処理）
- `french.splice( req.params.number, 1 )` で `number` 番目のデータを削除する．
- 処理後，`res.redirect('/french')` で一覧に戻る．

### 4.6 独自機能
| HTTPメソッド | リソース名 | パラメータ | 機能 | テンプレート |
|---|---|---|---|---|
| GET | `/french_course` | なし | 各コースから1品ずつランダムに選び，おまかせコースと合計金額を表示する | `views/french_course.ejs` |

## 5. 今後検討すること
- 存在しない番号が指定された場合（例：`/lol/100`）の処理
- 数値の項目に数字以外が入力された場合の処理
- 独自機能のリソース名を，他の機能と統一した形（例：`/lol/search`）にそろえるか
- 授業で説明していない技術を使う場合は，その概要と採用理由をこの仕様書に追記する
