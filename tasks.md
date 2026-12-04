# レポート作業

### タスクリスト

レポート「基本的なデータ表示のWebアプリ開発」の作業を整理するためのタスクリストである．
対象とするシステムは「LoLのチーム」「スポーツカー」「フレンチの料理」の3つである．
※絵文字はGithub拡張なので，Github上で確認すること

- [ ] 全体の構想 :thinking:
  - [x] 対象とする3つのシステムの決定
  - [x] 各システムのデータ構造の決定
  - [x] ページ遷移の検討（`design.md`）
  - [x] REST APIに合わせたHTTPメソッドとリソース名の決定（`spec.md`）
  - [ ] 3つのシステムで操作が統一されているかの確認
- [ ] プログラムの作成と動作確認 :computer:
  - [ ] LoLのチーム（`/lol`）
    - [x] 一覧表示
    - [x] 詳細表示
    - [ ] 追加をPOST `/lol` に変更
    - [ ] 編集・更新
    - [ ] 削除確認・削除
  - [ ] スポーツカー（`/car`）
    - [x] 一覧表示
    - [x] 詳細表示
    - [ ] 追加をPOST `/car` に変更
    - [ ] 編集・更新
    - [ ] 削除確認・削除
  - [ ] フレンチの料理（`/french`）
    - [x] 一覧表示
    - [x] 詳細表示
    - [ ] 追加をPOST `/french` に変更
    - [ ] 編集・更新
    - [ ] 削除確認・削除
  - [ ] 独自機能（`/lol_region`，`/car_power`，`/french_course`）の動作確認
  - [x] `report.js` の先頭に `"use strict";` があるかの確認
- [ ] 開発者向け仕様書の作業（システムごとに1つ，計3つ）
  - [x] ドキュメントの構成の検討 :thinking:
  - [ ] ページ遷移図の作成 :writing_hand:
  - [ ] 概要 :writing_hand:
  - [ ] HTTPメソッドとリソース名一覧 :writing_hand:
  - [ ] データ構造 :writing_hand:
  - [ ] リソース名ごとの機能の詳細 :writing_hand:
  - [ ] 授業で説明していない技術の概要と採用理由 :writing_hand:
- [ ] 管理者向け仕様書の作業（1つ）
  - [ ] インストールから起動までの手順確認 :computer:
  - [ ] インストール方法 :writing_hand:
  - [ ] 起動方法 :writing_hand:
  - [ ] 起動できない場合 :writing_hand:
  - [ ] 終了方法 :writing_hand:
  - [ ] 分かっている不具合 :writing_hand:
- [ ] 利用者向け仕様書の作業（代表的なシステム1つ）
  - [ ] 説明するシステムの決定 :thinking:
  - [ ] 構成の検討 :thinking:
  - [ ] スクリーンショットの保存と整理 :computer:
  - [ ] 概要 :writing_hand:
  - [ ] 使用できる機能 :writing_hand:
  - [ ] 起動画面 :writing_hand:
  - [ ] 一覧表示 :writing_hand:
  - [ ] 詳細表示 :writing_hand:
  - [ ] データ追加 :writing_hand:
  - [ ] データ削除 :writing_hand:
  - [ ] データ編集 :writing_hand:
- [ ] Githubへの登録
  - [ ] ソースコードと仕様書をpush :computer:
  - [ ] レポート内にリポジトリのURLを記載 :writing_hand:
- [ ] 提出 :tada:
