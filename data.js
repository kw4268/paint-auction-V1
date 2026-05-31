// ---- Shared data for Twins (stand-in for a real database later) ----

var palettes = [
  ["#e8a87c","#c45d3c","#85271a"], ["#7fb7be","#2f6f6a","#1c3d3a"],
  ["#f3d27a","#d9a441","#9c6b1f"], ["#b9a7d6","#6c5b9e","#3d2f63"],
  ["#a8c686","#5f8a3f","#33521f"], ["#f0a6a6","#c45d6b","#7a2f3a"]
];
function gradient(p){ return "linear-gradient(135deg,"+p[0]+" 0%,"+p[1]+" 55%,"+p[2]+" 100%)"; }

// medium  = "painting" | "watercolor" | "drawing"
// ageGroup = "5-9" | "10-13" | "14-18" | "adult"
// img      = path to a real photo (optional). If missing/not found, the gradient shows instead.
var artworks = [
  // ---- Arina Wang's real paintings ----
  { id:1, name:"Arina Wang", age:15, ageGroup:"14-18", medium:"painting", bid:45, time:"2d 00h", p:2,
    img:"images/arina-autumn-falls.jpg",
    title:"Autumn Falls", title_zh:"秋日飞瀑",
    desc:"Acrylic on canvas. A waterfall spilling through autumn woods beneath a bright, cloud-filled sky.",
    desc_zh:"布面丙烯。秋林间倾泻而下的瀑布，沐浴在明亮多云的天空下。" },

  { id:2, name:"Arina Wang", age:15, ageGroup:"14-18", medium:"painting", bid:55, time:"1d 12h", p:5,
    img:"images/arina-sakura-skates.jpg",
    title:"Skating on Air", title_zh:"御风轮滑",
    desc:"Acrylic on canvas. A bright, energetic anime piece — a magical girl on roller skates with her winged companion.",
    desc_zh:"布面丙烯。明快而充满活力的动漫作品——脚踏轮滑鞋的魔法少女与她带翅膀的伙伴。" },

  { id:3, name:"Arina Wang", age:15, ageGroup:"14-18", medium:"painting", bid:65, time:"2d 08h", p:1,
    img:"images/arina-sakura-flying.jpg",
    title:"Sky Guardian", title_zh:"翱翔天际",
    desc:"Acrylic on canvas. A magical girl soaring through a blue sky on her staff, her little guardian by her side.",
    desc_zh:"布面丙烯。魔法少女乘着魔杖飞越蓝天，身旁是她的小守护兽。" },

  // ---- Lindsay's real artwork (age 12) ----
  { id:7, name:"Lindsay", age:12, ageGroup:"10-13", medium:"painting", bid:40, time:"2d 06h", p:1,
    img:"images/lindsay-blossoms-blue.jpg",
    title:"Blossoms in Blue", title_zh:"蓝天花开",
    desc:"Acrylic on canvas. Two bold pink blooms reaching into a soft blue sky.",
    desc_zh:"布面丙烯。两朵明艳的粉色花朵，伸向柔和的蓝天。" },

  { id:8, name:"Lindsay", age:12, ageGroup:"10-13", medium:"drawing", bid:30, time:"1d 20h", p:3,
    img:"images/lindsay-maiden-bloom.jpg",
    title:"Maiden in Bloom", title_zh:"花影少女",
    desc:"Pencil on paper. A graceful girl in flowing robes, sketched with delicate roses.",
    desc_zh:"纸上铅笔画。身着飘逸长裙的少女，点缀着精致的玫瑰。" },

  { id:9, name:"Lindsay", age:12, ageGroup:"10-13", medium:"painting", bid:45, time:"2d 14h", p:4,
    img:"images/lindsay-lotus.jpg",
    title:"Lotus in Bloom", title_zh:"莲花盛开",
    desc:"Oil pastel. A vivid lotus opening above the water among lily pads and seed pods.",
    desc_zh:"油画棒。睡莲与莲蓬之间，一朵绚丽的莲花在水面绽放。" },

  { id:10, name:"Lindsay", age:12, ageGroup:"10-13", medium:"drawing", bid:30, time:"1d 09h", p:0,
    img:"images/lindsay-songbird.jpg",
    title:"Songbird", title_zh:"歌之少女",
    desc:"Pencil on paper. A twin-tailed idol mid-song, microphone in hand.",
    desc_zh:"纸上铅笔画。扎着双马尾的偶像少女，手握话筒，正在歌唱。" },

  // ---- Sample pieces (placeholders, for filter variety in the demo) ----
  { id:4, name:"Leo", age:11, ageGroup:"10-13", medium:"drawing", bid:85, time:"5h 02m", p:4,
    title:"Quiet Forest", title_zh:"静谧森林",
    desc:"Pencil on paper. Leo's first large drawing — a forest path he walks to school.",
    desc_zh:"纸上铅笔画。Leo 的第一幅大画——他上学时走过的林间小路。" },

  { id:5, name:"Noah", age:8, ageGroup:"5-9", medium:"watercolor", bid:95, time:"8h 47m", p:2,
    title:"Sunflower Field", title_zh:"向日葵田",
    desc:"Watercolour. Inspired by Noah's grandmother's garden.",
    desc_zh:"水彩画。灵感来自 Noah 奶奶的花园。" },

  { id:6, name:"Jordan", age:29, ageGroup:"adult", medium:"painting", bid:185, time:"1d 08h", p:1,
    title:"Mountain Calm", title_zh:"静山",
    desc:"Oil on board. Donated by a supporter — early light over the mountains.",
    desc_zh:"板上油画。由一位支持者捐赠——山峦上的晨光。" }
];

// Pretend bid histories, so each artwork page feels alive
var bidHistory = {
  1: [["Sofia","$45"],["Marco","$35"]],
  2: [["Yuki","$55"],["Tom","$45"],["Lena","$38"]],
  3: [["Nina","$65"],["Carlos","$52"]],
  4: [["Daniel","$85"],["Grace","$70"]],
  5: [["Ravi","$95"],["Beth","$80"]],
  6: [["Wei","$185"],["Sam","$160"]],
  7: [["Hana","$40"],["Beth","$32"]],
  8: [["Mara","$30"]],
  9: [["Ivy","$45"],["Owen","$38"]],
  10: [["Tess","$30"]]
};

// Restore any bids the visitor placed earlier (saved in their browser)
var saved = JSON.parse(localStorage.getItem("twins_bids") || "{}");
artworks.forEach(function(a){ if(saved[a.id] && saved[a.id] > a.bid) a.bid = saved[a.id]; });

function findArt(id){ return artworks.find(function(x){ return x.id === id; }); }

function saveBid(id, amount){
  saved[id] = amount;
  localStorage.setItem("twins_bids", JSON.stringify(saved));
}

// Language-aware helpers (t() and getLang() come from i18n.js)
function artTitle(a){ return getLang() === "zh" ? a.title_zh : a.title; }
function artDesc(a){ return getLang() === "zh" ? a.desc_zh : a.desc; }
function artMedium(a){ return t("med_" + a.medium); }
function artArtist(a){
  if(!a.age) return a.name; // real artists without a listed age just show their name
  return getLang() === "zh" ? (a.name + "，" + a.age + "岁") : (a.name + ", age " + a.age);
}
function artTime(a){
  return getLang() === "zh" ? ("剩余 " + a.time) : (a.time + " left");
}
