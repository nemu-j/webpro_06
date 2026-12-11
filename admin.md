# 管理者向け仕様書

- 作成者：大島慈英（26G1027）
- ソースコード：https://github.com/nemu-j/webpro_06

本書は，「LoLのチーム」「スポーツカー」「フレンチの料理」の3つのWebアプリケーションを動かす管理者向けの説明書である．
3つのアプリケーションは1つのプログラム（`report.js`）で動作するため，管理者からは1つのシステムとして扱える．

## 1. 動作環境

| 項目 | 内容 |
|---|---|
| 必要なソフトウェア | Node.js，npm，git |
| 使用するパッケージ | express，ejs（`package.json` に記載） |
| 使用するポート番号 | 8080 |

動作は Node.js v22 で確認している．

## 2. インストール方法

ターミナルで以下を実行する（`$` はプロンプト）．

```
$ git clone https://github.com/nemu-j/webpro_06.git
$ cd webpro_06
$ npm install
```

`npm install` により，必要なパッケージ（express，ejs）が `node_modules` ディレクトリに入る．
`node_modules` はGithubには置いていないため，最初に1回必ず実行する．

## 3. 起動方法

`webpro_06` ディレクトリで以下を実行する．

```
$ node report.js
```

`Example app listening on port 8080!` と表示されれば起動している．
Webブラウザで以下のURLを開くと，各アプリケーションの一覧が表示される．

| アプリケーション | URL |
|---|---|
| LoLのチーム | http://localhost:8080/lol |
| スポーツカー | http://localhost:8080/car |
| フレンチの料理 | http://localhost:8080/french |

> [!WARNING]
> `npm start` では `app4.js` が起動するため，本システムは起動しない．必ず `node report.js` で起動すること．

## 4. 起動できない場合

| 表示されるエラー | 原因 | 対処方法 |
|---|---|---|
| `Error: Cannot find module 'express'` | パッケージがインストールされていない | `npm install` を実行する |
| `Error: listen EADDRINUSE: address already in use :::8080` | 8080番ポートを別のプログラムが使用している | 別のターミナルで起動しているサーバを control + C で終了してから，もう一度起動する |
| `command not found: node` | Node.jsがインストールされていない | Node.jsをインストールする |
| `Cannot find module '…/report.js'` | `webpro_06` 以外のディレクトリで実行している | `cd webpro_06` で移動してから実行する |

## 5. 終了方法

サーバを起動したターミナルで control + C を押す．

## 6. データについて

- データはサーバの変数（配列）内に記録しており，データベースは使用していない．
- そのため，**サーバを終了すると，追加・変更・削除の結果はすべて失われ**，起動時のデータに戻る．
- 起動時のデータを変更する場合は，`report.js` の変数 `lol`，`car`，`french` を編集する．

## 7. 分かっている不具合

| 不具合 | 発生する条件 | 例 |
|---|---|---|
| IDが重複する | データを削除した後に追加する | LoLのチームで3番目のチームを削除してから追加すると，新しいチームのIDが7となり，元からある7番のチームと重複する |
| 存在しないデータを指定するとエラーになる | URLに存在しない番号を直接入力する | http://localhost:8080/lol/100 を開くとエラーが表示される |
| 入力値の確認をしていない | 追加・編集のフォームで不正な値を入力する | 価格や最高出力に負の数を入れても，そのまま登録される |
