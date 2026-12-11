"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

// ===== 1. LoLのチーム =====
let lol = [
  { id:1, team:"T1", region:"LCK", code:"T1", country:"韓国" },
  { id:2, team:"Gen.G", region:"LCK", code:"GEN", country:"韓国" },
  { id:3, team:"Hanwha Life Esports", region:"LCK", code:"HLE", country:"韓国" },
  { id:4, team:"Bilibili Gaming", region:"LPL", code:"BLG", country:"中国" },
  { id:5, team:"Top Esports", region:"LPL", code:"TES", country:"中国" },
  { id:6, team:"G2 Esports", region:"LEC", code:"G2", country:"ヨーロッパ" },
  { id:7, team:"FlyQuest", region:"LCS", code:"FLY", country:"北アメリカ" },
];

// 一覧
app.get("/lol", (req, res) => {
  res.render('lol_list', { data: lol });
});

// Create（追加フォーム）
app.get("/lol/create", (req, res) => {
  res.redirect('/public/lol_add.html');
});

// Read（詳細）
app.get("/lol/:number", (req, res) => {
  const number = req.params.number;
  const detail = lol[ number ];
  res.render('lol_detail', { id: number, data: detail });
});

// Edit（編集フォーム）
app.get("/lol/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = lol[ number ];
  res.render('lol_edit', { id: number, data: detail });
});

// Delete（削除確認）
app.get("/lol/delete/:number", (req, res) => {
  const number = req.params.number;
  const detail = lol[ number ];
  res.render('lol_delete', { id: number, data: detail });
});

// Create（新規登録）
app.post("/lol", (req, res) => {
  const id = lol.length + 1;
  const team = req.body.team;
  const region = req.body.region;
  const code = req.body.code;
  const country = req.body.country;
  lol.push( { id: id, team: team, region: region, code: code, country: country } );
  res.redirect('/lol');
});

// Update（更新）
app.post("/lol/update/:number", (req, res) => {
  lol[req.params.number].team = req.body.team;
  lol[req.params.number].region = req.body.region;
  lol[req.params.number].code = req.body.code;
  lol[req.params.number].country = req.body.country;
  res.redirect('/lol');
});

// Delete（削除）
app.post("/lol/delete/:number", (req, res) => {
  lol.splice( req.params.number, 1 );
  res.redirect('/lol');
});

// 地域リーグで絞り込む
app.get("/lol_region", (req, res) => {
  let region = req.query.region;
  res.render('lol_region', { data: lol, region: region });
});

// ===== 2. スポーツカー =====
let car = [
  { id:1, name:"マスタング GT", maker:"フォード", country:"アメリカ", engine:"5.0L V8", power:486 },
  { id:2, name:"カマロ SS", maker:"シボレー", country:"アメリカ", engine:"6.2L V8", power:461 },
  { id:3, name:"GR スープラ", maker:"トヨタ", country:"日本", engine:"3.0L 直列6気筒", power:387 },
  { id:4, name:"GT-R", maker:"日産", country:"日本", engine:"3.8L V6", power:570 },
  { id:5, name:"ロードスター", maker:"マツダ", country:"日本", engine:"1.5L 直列4気筒", power:136 },
  { id:6, name:"911 カレラ", maker:"ポルシェ", country:"ドイツ", engine:"3.0L 水平対向6気筒", power:394 },
];

// 一覧
app.get("/car", (req, res) => {
  res.render('car_list', { data: car });
});

// Create（追加フォーム）
app.get("/car/create", (req, res) => {
  res.redirect('/public/car_add.html');
});

// Read（詳細）
app.get("/car/:number", (req, res) => {
  const number = req.params.number;
  const detail = car[ number ];
  res.render('car_detail', { id: number, data: detail });
});

// Edit（編集フォーム）
app.get("/car/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = car[ number ];
  res.render('car_edit', { id: number, data: detail });
});

// Delete（削除確認）
app.get("/car/delete/:number", (req, res) => {
  const number = req.params.number;
  const detail = car[ number ];
  res.render('car_delete', { id: number, data: detail });
});

// Create（新規登録）
app.post("/car", (req, res) => {
  const id = car.length + 1;
  const name = req.body.name;
  const maker = req.body.maker;
  const country = req.body.country;
  const engine = req.body.engine;
  const power = Number( req.body.power );
  car.push( { id: id, name: name, maker: maker, country: country, engine: engine, power: power } );
  res.redirect('/car');
});

// Update（更新）
app.post("/car/update/:number", (req, res) => {
  car[req.params.number].name = req.body.name;
  car[req.params.number].maker = req.body.maker;
  car[req.params.number].country = req.body.country;
  car[req.params.number].engine = req.body.engine;
  car[req.params.number].power = Number( req.body.power );
  res.redirect('/car');
});

// Delete（削除）
app.post("/car/delete/:number", (req, res) => {
  car.splice( req.params.number, 1 );
  res.redirect('/car');
});

// 最高出力で検索する（入力した値以上の車を表示）
app.get("/car_power", (req, res) => {
  let power = Number( req.query.power );
  res.render('car_power', { data: car, power: power });
});

// ===== 3. フレンチの料理 =====
let french = [
  { id:1, name:"エスカルゴのブルゴーニュ風", course:"前菜", ingredient:"エスカルゴ", price:1800 },
  { id:2, name:"ヴィシソワーズ", course:"スープ", ingredient:"じゃがいも", price:1200 },
  { id:3, name:"ブイヤベース", course:"魚料理", ingredient:"魚介類", price:3200 },
  { id:4, name:"舌平目のムニエル", course:"魚料理", ingredient:"舌平目", price:2800 },
  { id:5, name:"牛肉の赤ワイン煮込み", course:"肉料理", ingredient:"牛肉", price:3500 },
  { id:6, name:"鴨のコンフィ", course:"肉料理", ingredient:"鴨肉", price:3300 },
  { id:7, name:"クレームブリュレ", course:"デザート", ingredient:"卵，生クリーム", price:900 },
];

// 一覧
app.get("/french", (req, res) => {
  res.render('french_list', { data: french });
});

// Create（追加フォーム）
app.get("/french/create", (req, res) => {
  res.redirect('/public/french_add.html');
});

// Read（詳細）
app.get("/french/:number", (req, res) => {
  const number = req.params.number;
  const detail = french[ number ];
  res.render('french_detail', { id: number, data: detail });
});

// Edit（編集フォーム）
app.get("/french/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = french[ number ];
  res.render('french_edit', { id: number, data: detail });
});

// Delete（削除確認）
app.get("/french/delete/:number", (req, res) => {
  const number = req.params.number;
  const detail = french[ number ];
  res.render('french_delete', { id: number, data: detail });
});

// Create（新規登録）
app.post("/french", (req, res) => {
  const id = french.length + 1;
  const name = req.body.name;
  const course = req.body.course;
  const ingredient = req.body.ingredient;
  const price = Number( req.body.price );
  french.push( { id: id, name: name, course: course, ingredient: ingredient, price: price } );
  res.redirect('/french');
});

// Update（更新）
app.post("/french/update/:number", (req, res) => {
  french[req.params.number].name = req.body.name;
  french[req.params.number].course = req.body.course;
  french[req.params.number].ingredient = req.body.ingredient;
  french[req.params.number].price = Number( req.body.price );
  res.redirect('/french');
});

// Delete（削除）
app.post("/french/delete/:number", (req, res) => {
  french.splice( req.params.number, 1 );
  res.redirect('/french');
});

// おまかせコース：各コースから1品ずつランダムに選ぶ
app.get("/french_course", (req, res) => {
  let courses = [ "前菜", "スープ", "魚料理", "肉料理", "デザート" ];
  let menu = [];
  let total = 0;
  for( let course of courses ) {
    // このコースの料理を集める（numberは一覧での番号）
    let candidates = [];
    let number = 0;
    for( let row of french ) {
      if( row.course == course ) {
        candidates.push( { number: number, dish: row } );
      }
      number += 1;
    }
    // 候補の中から1つをランダムに選ぶ
    if( candidates.length > 0 ) {
      const num = Math.floor( Math.random() * candidates.length );
      menu.push( candidates[num] );
      total += candidates[num].dish.price;
    }
  }
  res.render('french_course', { menu: menu, total: total });
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
