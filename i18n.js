// ---- Bilingual engine for Twins (English / 中文) ----
// Every visible string lives here twice. Elements with data-i18n="key" get
// translated automatically. The choice is saved so it sticks across pages.

var translations = {
  en: {
    nav_how: "How it works", nav_auctions: "Auctions", nav_story: "Our story",
    nav_submit: "Submit art", nav_donate: "Donate",

    hero_pill: "A nonprofit art auction",
    hero_h1: "Bid on original art.<br/>Send paint to a kid.",
    hero_lead: "Anyone can list their artwork. You bid to bring a piece home. Every dollar raised buys paintbrushes, paint, and paper — mailed in care boxes to children who dream of creating but can't afford the supplies.",
    hero_browse: "Browse the auctions", hero_contribute: "Contribute your art",

    stat_raised: "Raised for supplies", stat_paintings: "Artworks auctioned",
    stat_boxes: "Care boxes mailed", stat_artists: "Contributing artists",

    how_title: "How it works",
    how_sub: "A simple loop that turns one artwork into supplies for the next generation of artists.",
    how_1_t: "Anyone posts", how_1_p: "Any contributor uploads a photo — our assistant suggests a fair starting price.",
    how_2_t: "Supporters bid", how_2_p: "Anyone can place a bid. The highest bidder when the timer ends wins the original.",
    how_3_t: "Artwork ships", how_3_p: "We carefully package and mail the artwork to the winner anywhere in the world.",
    how_4_t: "Supplies go out", how_4_p: "Proceeds buy brushes & paint, boxed and mailed to underprivileged kids.",

    gallery_title: "Live auctions",
    gallery_sub: "Each piece is an original donated by an artist or supporter. Filter below, then click any piece to bid.",
    filter_age: "Age group", filter_type: "Type",
    f_age_all: "All ages", f_age_5: "Ages 5–9", f_age_10: "Ages 10–13", f_age_14: "Ages 14–18", f_age_adult: "Adults",
    f_type_all: "All types", f_type_painting: "Paintings", f_type_watercolor: "Watercolor", f_type_drawing: "Pen & paper",
    no_results: "No artworks match these filters yet.",

    med_painting: "Painting", med_watercolor: "Watercolor", med_drawing: "Drawing",
    card_current: "Current bid", card_bid: "Place a bid →",

    impact_title: "The Twins Fund", impact_sub: "Where the money goes — and why it matters.",
    impact_1: "100% of auction proceeds (minus a small website fee) go to the fund.",
    impact_2: "We buy quality brushes, paint, and paper in bulk.",
    impact_3: "Supplies are boxed into care kits and mailed to children who can't afford them.",
    impact_4: "Many of those kids become the next artists to list on Twins.",
    box_amount: "$45 = one care box",
    box_desc: "Brushes, a set of paints, a sketchpad, and a hand-written note — mailed to a young artist.",

    footer_tag: "A nonprofit connecting artists with supporters — funding art supplies for children around the world.",
    footer_proto: "This is an early prototype. Bids are simulated and stored only in your browser.",

    back: "← Back to all auctions",
    detail_current: "Current bid", detail_place: "Place a bid",
    hist_title: "Bid history", hist_empty: "Be the first to bid!",

    modal_name: "Your name", modal_bid: "Your bid (USD)",
    modal_cancel: "Cancel", modal_place: "Place bid",
    modal_commission: "A small 5% website fee keeps Twins running. The rest goes straight to the Fund.",
    modal_note: "Must be more than the current bid of",
    alert_name: "Please enter your name.",
    alert_higher: "Your bid must be higher than",
    alert_thanks: "Thank you! You're the top bidder on",

    submit_pill: "Open to everyone", submit_title: "Put your artwork up for auction",
    submit_sub: "Anyone can contribute — students, hobbyists, professionals, or anyone who wants to support the cause. Upload your piece and our art assistant will suggest a fair starting price. Every sale funds art supplies for a child.",
    submit_success: "🎉 Thank you! Your artwork has been submitted for review. We'll email you once it's live in the auction.",
    f_title: "Artwork title", f_name: "Your name", f_photo: "A photo of your artwork",
    f_type: "Type of art", f_age: "Artist's age group",
    upload_cta: "📷 Click to upload a photo", upload_done: "✅ Photo added — click to change",
    assistant_title: "Twins price assistant", assistant_thinking: "Analyzing your artwork",
    fac_detail: "Detail & effort", fac_color: "Color richness", fac_size: "Size & resolution",
    sugg_label: "Suggested starting bid", sugg_range: "Most pieces like this sell between",
    assistant_note: "This is just a friendly estimate based on the image. You can keep it or set your own price below.",
    f_about: "Tell us about it", f_start: "Starting bid (USD)",
    f_start_hint: "Our assistant fills this in for you, but you're free to change it. Bids usually go higher!",
    f_email: "Your email (or a guardian's, if you're under 18)",
    f_email_hint: "Artists under 18 need a grown-up's okay. We'll only use this to coordinate the sale.",
    submit_btn: "Submit my artwork",
    lvl_high: "High", lvl_medium: "Medium", lvl_modest: "Modest",

    about_pill: "Our story", about_h1: "It started with twin sisters and a paintbrush.",
    about_lead: "Twins grew from a simple belief: every child who wants to create art should have the chance to.",
    about_placeholder: "(This is placeholder text — replace it with your sisters' real words.)",
    about_p1: "We're twin sisters who have been drawing and painting for as long as we can remember. Over the years, our sketchbooks filled up, our oil paintings dried on every windowsill, and art became the way we understood the world. Looking back on that journey, we realized how lucky we were to have the one thing many talented kids never get: the tools to begin.",
    about_quote: "\"A paintbrush is a small thing. But in the right hands, it can change a life.\"",
    about_h2a: "The problem we kept seeing",
    about_p2: "All around the world there are children bursting with creativity who have never held a proper brush or opened a fresh tube of paint. Talent is everywhere — opportunity is not. We wanted to fix even a small part of that gap.",
    about_h2b: "How Twins helps",
    about_p3: "Artists list their original work on our site. Supporters bid on them in a friendly auction. The highest bidder takes home a one-of-a-kind piece, and almost every dollar raised goes into the Twins Fund — which buys brushes, paint, and paper, and mails them as care boxes to children who can't afford supplies. We keep just a small website fee to keep the lights on.",
    about_p4: "Many of the kids who receive a box go on to create their own paintings — and some will one day list them right here. That's the loop we're building: art that funds more art.",
    about_h2c: "Join us",
    about_p5: "Whether you're an artist with a piece to share, or a supporter looking to bid, you're part of this. Thank you for helping a child somewhere pick up a brush for the very first time."
  },

  zh: {
    nav_how: "运作方式", nav_auctions: "拍卖", nav_story: "我们的故事",
    nav_submit: "提交作品", nav_donate: "捐赠",

    hero_pill: "公益艺术拍卖",
    hero_h1: "竞拍原创艺术。<br/>为孩子送上画笔。",
    hero_lead: "任何人都可以上架自己的作品。您出价竞拍，把心仪之作带回家。每一笔善款都用于购买画笔、颜料和纸张，装进爱心包裹，寄给那些渴望创作却买不起材料的孩子。",
    hero_browse: "浏览拍卖", hero_contribute: "贡献你的作品",

    stat_raised: "已为材料筹得", stat_paintings: "已拍卖作品",
    stat_boxes: "已寄出爱心包裹", stat_artists: "参与的艺术家",

    how_title: "运作方式",
    how_sub: "一个简单的循环——把一件作品变成下一代艺术家的创作材料。",
    how_1_t: "人人可上架", how_1_p: "任何贡献者上传照片，我们的助手会建议一个合理的起拍价。",
    how_2_t: "支持者出价", how_2_p: "任何人都可以出价。倒计时结束时，出价最高者赢得原作。",
    how_3_t: "作品寄出", how_3_p: "我们会精心包装，并把作品寄送给世界各地的得主。",
    how_4_t: "材料送达", how_4_p: "所得款项用于购买画笔与颜料，装箱寄给贫困的孩子。",

    gallery_title: "正在拍卖",
    gallery_sub: "每件作品都是艺术家或支持者捐赠的原作。先在下方筛选，再点击任意作品出价。",
    filter_age: "年龄段", filter_type: "类型",
    f_age_all: "全部年龄", f_age_5: "5–9 岁", f_age_10: "10–13 岁", f_age_14: "14–18 岁", f_age_adult: "成人",
    f_type_all: "全部类型", f_type_painting: "绘画", f_type_watercolor: "水彩", f_type_drawing: "素描／线描",
    no_results: "暂无符合筛选条件的作品。",

    med_painting: "绘画", med_watercolor: "水彩", med_drawing: "素描",
    card_current: "当前出价", card_bid: "立即出价 →",

    impact_title: "Twins 公益基金", impact_sub: "善款的去向——以及它为何重要。",
    impact_1: "拍卖所得的 100%（扣除少量网站费用后）全部进入基金。",
    impact_2: "我们批量采购优质画笔、颜料和纸张。",
    impact_3: "材料被装进爱心包裹，寄给买不起它们的孩子。",
    impact_4: "其中许多孩子，日后会成为在 Twins 上架作品的新艺术家。",
    box_amount: "$45 = 一个爱心包裹",
    box_desc: "画笔、一套颜料、一本速写本，还有一张手写卡片——寄给一位小艺术家。",

    footer_tag: "一个连接艺术家与支持者的公益组织——为世界各地的孩子筹集艺术材料。",
    footer_proto: "这是早期原型。出价为模拟数据，仅保存在您的浏览器中。",

    back: "← 返回所有拍卖",
    detail_current: "当前出价", detail_place: "立即出价",
    hist_title: "出价记录", hist_empty: "成为第一个出价的人吧！",

    modal_name: "你的名字", modal_bid: "你的出价（美元）",
    modal_cancel: "取消", modal_place: "确认出价",
    modal_commission: "少量的 5% 网站费用用于维持 Twins 运营，其余全部进入基金。",
    modal_note: "必须高于当前出价",
    alert_name: "请输入你的名字。",
    alert_higher: "你的出价必须高于",
    alert_thanks: "谢谢你！你现在是最高出价者，作品：",

    submit_pill: "向所有人开放", submit_title: "上架你的作品参与拍卖",
    submit_sub: "任何人都可以贡献作品——学生、爱好者、专业人士，或任何想支持这项事业的人。上传你的作品，我们的助手会建议一个合理的起拍价。每一次成交都为一个孩子筹集艺术材料。",
    submit_success: "🎉 谢谢你！你的作品已提交审核。上架拍卖后我们会通过邮件通知你。",
    f_title: "作品标题", f_name: "你的名字", f_photo: "作品照片",
    f_type: "艺术类型", f_age: "作者年龄段",
    upload_cta: "📷 点击上传照片", upload_done: "✅ 已添加照片——点击可更换",
    assistant_title: "Twins 定价助手", assistant_thinking: "正在分析你的作品",
    fac_detail: "细节与用心", fac_color: "色彩丰富度", fac_size: "尺寸与清晰度",
    sugg_label: "建议起拍价", sugg_range: "类似作品的成交价大多介于",
    assistant_note: "这只是根据图片给出的友好估算。你可以采用它，也可以在下方自行设定价格。",
    f_about: "介绍一下这件作品", f_start: "起拍价（美元）",
    f_start_hint: "助手已为你填好，但你可以随意修改。出价通常会更高哦！",
    f_email: "你的邮箱（若未满 18 岁，请填监护人邮箱）",
    f_email_hint: "未满 18 岁的作者需要监护人同意。我们仅用此邮箱协调交易事宜。",
    submit_btn: "提交我的作品",
    lvl_high: "高", lvl_medium: "中", lvl_modest: "适中",

    about_pill: "我们的故事", about_h1: "一切始于一对双胞胎姐妹和一支画笔。",
    about_lead: "Twins 源于一个朴素的信念：每个想创作的孩子，都应该拥有机会。",
    about_placeholder: "（这是占位文字——请替换成你姐妹的真实故事。）",
    about_p1: "我们是一对双胞胎姐妹，从记事起就一直在画画。多年来，我们的速写本越积越厚，油画在每一扇窗台上晾干，艺术成了我们理解世界的方式。回望这段旅程，我们意识到自己是多么幸运，拥有许多有天赋的孩子从未得到的东西：开始创作的工具。",
    about_quote: "「画笔是件小东西。但在合适的人手中，它能改变一生。」",
    about_h2a: "我们不断看到的问题",
    about_p2: "世界各地有许多创造力满溢的孩子，却从未握过一支像样的画笔，也没打开过一支新颜料。天赋无处不在——机会却并非如此。我们想哪怕只弥补这道鸿沟的一小部分。",
    about_h2b: "Twins 如何帮忙",
    about_p3: "艺术家在我们的网站上架原创作品，支持者在友好的拍卖中出价。出价最高者带走一件独一无二的作品，而几乎每一分善款都进入 Twins 基金——用于购买画笔、颜料和纸张，装进爱心包裹，寄给买不起材料的孩子。我们只收取少量网站费用以维持运营。",
    about_p4: "许多收到包裹的孩子会开始创作自己的画作——有些人有朝一日会把它们上架到这里。这正是我们想构建的循环：用艺术滋养更多艺术。",
    about_h2c: "加入我们",
    about_p5: "无论你是想分享作品的艺术家，还是想出价的支持者，你都是其中的一员。谢谢你帮助世界某处的一个孩子，第一次拿起画笔。"
  }
};

function getLang(){ return localStorage.getItem("twins_lang") || "en"; }

function t(key){
  var l = getLang();
  return (translations[l] && translations[l][key]) || translations.en[key] || key;
}

function setLang(l){
  localStorage.setItem("twins_lang", l);
  applyLang(l);
}

function applyLang(l){
  document.documentElement.lang = (l === "zh") ? "zh-CN" : "en";

  // text content
  document.querySelectorAll("[data-i18n]").forEach(function(el){
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  // content that contains HTML (like a <br>)
  document.querySelectorAll("[data-i18n-html]").forEach(function(el){
    el.innerHTML = t(el.getAttribute("data-i18n-html"));
  });
  // input placeholders
  document.querySelectorAll("[data-i18n-ph]").forEach(function(el){
    el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph")));
  });

  // highlight the active language button
  var en = document.getElementById("lang-en"), zh = document.getElementById("lang-zh");
  if(en && zh){ en.classList.toggle("active", l === "en"); zh.classList.toggle("active", l === "zh"); }

  // let the page re-draw any dynamic content (gallery cards, etc.)
  if(window.onLangChange) window.onLangChange(l);
}

// apply the saved language as soon as the page is ready
document.addEventListener("DOMContentLoaded", function(){ applyLang(getLang()); });
