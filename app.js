/* ==========================================================================
   JIN RONG — PURE PITCH-BLACK 3-PART ARCHIVE
   1. Far Left: Crisp White Minimalist Bio (editable)
   2. Middle Top: 3D Spinning Radial Album Wall (Real Official Covers + Click to Play Song!)
   3. Middle Bottom: Dark Minimalist Bookshelf
   4. Far Right: Faithful KiQ Tightly-Overlapping Vintage Color Torn-Paper Collage
   5. Album Detail View: Zero-Crop Photobook + Soundtrack Player + Unified Long Diary
      w/ 16 Irregular Cutout Stickers + Google Blobs (incl. Pig!) + Guestbook
   ========================================================================== */

(() => {
  "use strict";

  // ------------------------------------------------------------------------
  // 1. Complete 17-Album 3D Spinning Wall (Lossless FLAC / Full MP3 + Official Covers)
  // ------------------------------------------------------------------------
  const DEFAULT_SHELF_ALBUMS = [
    {
      id: "al-popstar",
      title: "Popstar",
      artist: "Tinashe",
      year: "2026",
      color: "#3A2628",
      cover: "assets/covers/popstar.jpg",
      trackTitle: "I'd Rather Be Alone",
      audioSrc: "assets/music/full-popstar.m4a",
      startSec: 0,
      endSec: 0,
      note: "Tinashe《Popstar》—— 无损完整版《I'd Rather Be Alone》，冷冽又迷人的夜色 R&B。",
    },
    {
      id: "al-petal",
      title: "petal",
      artist: "Ariana Grande",
      year: "2026",
      color: "#2E2E2E",
      cover: "assets/covers/petal.jpg",
      trackTitle: "stay",
      audioSrc: "assets/music/full-petal.m4a",
      startSec: 0,
      endSec: 0,
      note: "Ariana Grande《petal》—— 无损完整版《stay》。",
    },
    {
      id: "al-dttg",
      title: "DON'T TAP THE GLASS",
      artist: "Tyler, The Creator",
      year: "2025",
      color: "#A82424",
      cover: "assets/covers/dont-tap-the-glass.jpg",
      trackTitle: "I'll Take Care of You (feat. Yebba)",
      audioSrc: "assets/music/full-dont-tap-the-glass.m4a",
      startSec: 0,
      endSec: 0,
      note: "Tyler, The Creator《DON'T TAP THE GLASS》—— 无损完整版《I'll Take Care of You》，日本盛夏记忆曲。",
    },
    {
      id: "al-midwest",
      title: "The Rise and Fall of a Midwest Princess",
      artist: "Chappell Roan",
      year: "2023",
      color: "#7C3B28",
      cover: "assets/covers/midwest-princess.jpg",
      trackTitle: "Femininomenon",
      audioSrc: "assets/music/album-midwest-princess.m4a",
      startSec: 0,
      endSec: 0,
      note: "Chappell Roan《The Rise and Fall of a Midwest Princess》—— 复古华丽的《Femininomenon》。",
    },
    {
      id: "al-melodrama",
      title: "Melodrama",
      artist: "Lorde",
      year: "2017",
      color: "#1B3B8C",
      cover: "assets/covers/melodrama.jpg",
      trackTitle: "Sober",
      audioSrc: "assets/music/full-melodrama.m4a",
      startSec: 0,
      endSec: 0,
      note: "Lorde《Melodrama》—— 无损完整版《Sober》，午夜霓虹蓝紫油画里的微醺与清醒。",
    },
    {
      id: "al-backward",
      title: "BACKWARD",
      artist: "Jordan Ward",
      year: "2026",
      color: "#243D6E",
      cover: "assets/covers/backward.jpg",
      trackTitle: "THEMSELVES",
      audioSrc: "assets/music/full-backward.m4a",
      startSec: 0,
      endSec: 0,
      note: "Jordan Ward《BACKWARD》—— 无损完整版《THEMSELVES》。",
    },
    {
      id: "al-essexhoney",
      title: "Essex Honey",
      artist: "Blood Orange",
      year: "2025",
      color: "#4B3E36",
      cover: "assets/covers/essex-honey.jpg",
      trackTitle: "Mind Loaded (feat. Caroline Polachek, Lorde & Mustafa)",
      audioSrc: "assets/music/full-essex-honey.m4a",
      startSec: 0,
      endSec: 0,
      note: "Blood Orange《Essex Honey》—— 无损完整版《Mind Loaded》。",
    },
    {
      id: "al-spergy",
      title: "Son Of Spergy",
      artist: "Daniel Caesar",
      year: "2025",
      color: "#6E1D1B",
      cover: "assets/covers/son-of-spergy.jpg",
      trackTitle: "Touching God (feat. Yebba & Blood Orange)",
      audioSrc: "assets/music/full-son-of-spergy.m4a",
      startSec: 0,
      endSec: 0,
      note: "Daniel Caesar《Son Of Spergy》—— 无损完整版《Touching God》。",
    },
    {
      id: "al-flowerboy",
      title: "Flower Boy",
      artist: "Tyler, The Creator",
      year: "2017",
      color: "#C47D1A",
      cover: "assets/covers/flower-boy.jpg",
      trackTitle: "Boredom (feat. Rex Orange County & Anna of the North)",
      audioSrc: "assets/music/full-flower-boy.m4a",
      startSec: 0,
      endSec: 0,
      note: "Tyler, The Creator《Flower Boy》—— 无损完整版《Boredom》。",
    },
    {
      id: "al-channelorange",
      title: "channel ORANGE",
      artist: "Frank Ocean",
      year: "2012",
      color: "#D9661C",
      cover: "assets/covers/channel-orange.jpg",
      trackTitle: "Lost",
      audioSrc: "assets/music/full-channel-orange.m4a",
      startSec: 0,
      endSec: 0,
      note: "Frank Ocean《channel ORANGE》—— 无损完整版《Lost》。",
    },
    {
      id: "al-swimgood",
      title: "nostalgia, ULTRA. / Swim Good",
      artist: "Frank Ocean",
      year: "2011",
      color: "#1B6B82",
      cover: "assets/covers/swim-good.jpg",
      trackTitle: "Swim Good",
      audioSrc: "assets/music/full-swim-good.mp3",
      startSec: 0,
      endSec: 0,
      note: "Frank Ocean — 完整版《Swim Good》，蓝色海浪与克制深情。",
    },
    {
      id: "al-hmhas",
      title: "HIT ME HARD AND SOFT",
      artist: "Billie Eilish",
      year: "2024",
      color: "#152D40",
      cover: "assets/covers/hmhas.jpg",
      trackTitle: "WILDFLOWER",
      audioSrc: "assets/music/full-hmhas.m4a",
      startSec: 0,
      endSec: 0,
      note: "Billie Eilish《HIT ME HARD AND SOFT》—— 无损完整版《WILDFLOWER》。",
    },
    {
      id: "al-dawnfm",
      title: "Dawn FM",
      artist: "The Weeknd",
      year: "2022",
      color: "#12212E",
      cover: "assets/covers/dawn-fm.jpg",
      trackTitle: "Less Than Zero",
      audioSrc: "assets/music/full-dawn-fm.m4a",
      startSec: 0,
      endSec: 0,
      note: "The Weeknd《Dawn FM》—— 无损完整版《Less Than Zero》。",
    },
    {
      id: "al-blonde",
      title: "Blonde",
      artist: "Frank Ocean",
      year: "2016",
      color: "#2F5B48",
      cover: "assets/covers/blonde.jpg",
      trackTitle: "Seigfried",
      audioSrc: "assets/music/full-blonde.m4a",
      startSec: 0,
      endSec: 0,
      note: "Frank Ocean《Blonde》—— 无损完整版《Seigfried》。",
    },
    {
      id: "al-ctrl",
      title: "Ctrl",
      artist: "SZA",
      year: "2017",
      color: "#284A34",
      cover: "assets/covers/ctrl.jpg",
      trackTitle: "Prom",
      audioSrc: "assets/music/full-ctrl.m4a",
      startSec: 0,
      endSec: 0,
      note: "SZA《Ctrl》—— 无损完整版《Prom》。",
    },
    {
      id: "al-sos",
      title: "SOS",
      artist: "SZA",
      year: "2022",
      color: "#103156",
      cover: "assets/covers/sos.jpg",
      trackTitle: "Nobody Gets Me",
      audioSrc: "assets/music/full-sos.m4a",
      startSec: 0,
      endSec: 0,
      note: "SZA《SOS》—— 无损完整版《Nobody Gets Me》。",
    },
    {
      id: "al-inrainbows",
      title: "In Rainbows",
      artist: "Radiohead",
      year: "2007",
      color: "#C45B2A",
      cover: "assets/covers/in-rainbows.jpg",
      trackTitle: "Weird Fishes / Arpeggi",
      audioSrc: "assets/music/full-in-rainbows.m4a",
      startSec: 0,
      endSec: 0,
      note: "Radiohead《In Rainbows》—— 无损完整版《Weird Fishes / Arpeggi》。",
    },
  ];

  const DEFAULT_SHELF_BOOKS = (Array.isArray(window.CURATED_BOOKS_CATALOG) && window.CURATED_BOOKS_CATALOG.length)
    ? window.CURATED_BOOKS_CATALOG.map((b) => ({
        ...b,
        cover: `assets/books/${b.slug}.jpg`,
        note: b.readingTip || b.summary || "",
      }))
    : [
        {
          id: "bk-kitchen",
          slug: "kitchen",
          title: "厨房",
          subtitle: "Kitchen",
          author: "吉本芭娜娜",
          year: "1988",
          status: "已读",
          color: "#B34A3C",
          cover: "assets/books/kitchen.jpg",
          quote: "「在这个世界上，我最喜欢的地方就是厨房。」",
          summary: "在电冰箱微弱的嗡鸣声与深夜一碗热腾腾的猪排盖饭里，温柔疗愈孤独与丧失。",
          note: "像深夜里温热的一杯牛奶。",
        },
      ];

  // ------------------------------------------------------------------------
  // 2. 16 Real Irregular Cutout Stickers + Google Classic Blobs (WITH GOOGLE PIG!)
  // ------------------------------------------------------------------------
  const JAPAN_STICKERS = [
    { id: "st-deer", label: "奈良小鹿", src: "assets/stickers/japan/st-deer.png" },
    { id: "st-dango", label: "烤团子", src: "assets/stickers/japan/st-dango.png" },
    { id: "st-book", label: "厨房书", src: "assets/stickers/japan/st-book.png" },
    { id: "st-enoden", label: "江之电", src: "assets/stickers/japan/st-enoden.png" },
    { id: "st-coffee", label: "冰美式", src: "assets/stickers/japan/st-coffee.png" },
    { id: "st-vending", label: "蓝贩卖机", src: "assets/stickers/japan/st-vending.png" },
    { id: "st-shell", label: "蓝贝壳", src: "assets/stickers/japan/st-shell.png" },
    { id: "st-scooter", label: "红摩托", src: "assets/stickers/japan/st-scooter.png" },
    { id: "st-ramen", label: "葱花饭碗", src: "assets/stickers/japan/st-ramen.png" },
    { id: "st-gacha", label: "粉扭蛋", src: "assets/stickers/japan/st-gacha.png" },
    { id: "st-sign", label: "JCT路牌", src: "assets/stickers/japan/st-sign.png" },
    { id: "st-dorayaki", label: "铜锣烧", src: "assets/stickers/japan/st-dorayaki.png" },
    { id: "st-kagome", label: "橙汁盒", src: "assets/stickers/japan/st-kagome.png" },
    { id: "st-smoothie", label: "绿思慕雪", src: "assets/stickers/japan/st-smoothie.png" },
    { id: "st-mango", label: "芒果饮", src: "assets/stickers/japan/st-mango.png" },
    { id: "st-manhole", label: "龙井盖", src: "assets/stickers/japan/st-manhole.png" },
  ];

  function makeBlobSvg(innerMarkup, fillTop = "#FFD54F", fillBot = "#F9A825") {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
      <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${fillTop}"/><stop offset="100%" stop-color="${fillBot}"/></linearGradient></defs>
      <path d="M16 88 C16 40 30 16 60 16 C90 16 104 40 104 88 C104 103 90 108 60 108 C30 108 16 103 16 88 Z" fill="url(#g)" stroke="#ffffff" stroke-width="5" stroke-linejoin="round"/>
      <ellipse cx="44" cy="34" rx="16" ry="7" fill="#ffffff" opacity="0.26" transform="rotate(-16 44 34)"/>
      ${innerMarkup}
    </svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  const GOOGLE_PIG_SVG = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
    <ellipse cx="30" cy="34" rx="14" ry="11" fill="#F8A5B8" stroke="#ffffff" stroke-width="4" transform="rotate(-28 30 34)"/>
    <ellipse cx="90" cy="34" rx="14" ry="11" fill="#F8A5B8" stroke="#ffffff" stroke-width="4" transform="rotate(28 90 34)"/>
    <ellipse cx="60" cy="66" rx="44" ry="38" fill="#FFB7C5" stroke="#ffffff" stroke-width="5"/>
    <circle cx="42" cy="56" r="5.2" fill="#2A1D1F"/>
    <circle cx="78" cy="56" r="5.2" fill="#2A1D1F"/>
    <circle cx="40.5" cy="54.2" r="1.8" fill="#ffffff"/>
    <circle cx="76.5" cy="54.2" r="1.8" fill="#ffffff"/>
    <ellipse cx="60" cy="72" rx="18" ry="13" fill="#F48AA3"/>
    <ellipse cx="53.5" cy="72" rx="3.4" ry="5.2" fill="#6E2C3B"/>
    <ellipse cx="66.5" cy="72" rx="3.4" ry="5.2" fill="#6E2C3B"/>
    <ellipse cx="29" cy="70" rx="6.5" ry="3.8" fill="#FF7B9C" opacity="0.5"/>
    <ellipse cx="91" cy="70" rx="6.5" ry="3.8" fill="#FF7B9C" opacity="0.5"/>
  </svg>`);

  const GOOGLE_CLASSIC_BLOBS = [
    { id: "gb-pig", label: "谷歌猪", src: GOOGLE_PIG_SVG },
    { id: "gb-happy", label: "经典开心", src: makeBlobSvg(`<circle cx="43" cy="58" r="6" fill="#2d2219"/><circle cx="77" cy="58" r="6" fill="#2d2219"/><ellipse cx="30" cy="68" rx="8" ry="4.5" fill="#ff7043" opacity="0.55"/><ellipse cx="90" cy="68" rx="8" ry="4.5" fill="#ff7043" opacity="0.55"/><path d="M44 72 Q60 88 76 72" fill="none" stroke="#2d2219" stroke-width="5.5" stroke-linecap="round"/>`) },
    { id: "gb-star", label: "星星眼", src: makeBlobSvg(`<path d="M42 46 L45 54 L53 55 L47 60 L49 68 L42 63 L35 68 L37 60 L31 55 L39 54 Z" fill="#ff5722"/><path d="M78 46 L81 54 L89 55 L83 60 L85 68 L78 63 L71 68 L73 60 L67 55 L75 54 Z" fill="#ff5722"/><path d="M46 76 Q60 90 74 76 Z" fill="#2d2219"/>`) },
    { id: "gb-love", label: "比心融化", src: makeBlobSvg(`<path d="M35 55 Q42 47 49 55" fill="none" stroke="#2d2219" stroke-width="5" stroke-linecap="round"/><path d="M71 55 Q78 47 85 55" fill="none" stroke="#2d2219" stroke-width="5" stroke-linecap="round"/><path d="M60 96 C60 96 42 84 42 73 C42 67 47 63 52 63 C56 63 59 66 60 69 C61 66 64 63 68 63 C73 63 78 67 78 73 C78 84 60 96 60 96 Z" fill="#e53935" stroke="#fff" stroke-width="2.5"/>`) },
    { id: "gb-cool", label: "墨镜酷哥", src: makeBlobSvg(`<rect x="24" y="48" width="32" height="18" rx="6" fill="#141414"/><rect x="64" y="48" width="32" height="18" rx="6" fill="#141414"/><line x1="56" y1="54" x2="64" y2="54" stroke="#141414" stroke-width="5"/><path d="M48 79 Q62 86 76 74" fill="none" stroke="#2d2219" stroke-width="5" stroke-linecap="round"/>`) },
    { id: "gb-cry", label: "笑哭瀑布", src: makeBlobSvg(`<path d="M35 55 L48 60 L35 65" fill="none" stroke="#2d2219" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M85 55 L72 60 L85 65" fill="none" stroke="#2d2219" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M28 65 C20 72 22 86 30 84 C36 82 34 70 28 65 Z" fill="#29b6f6"/><path d="M92 65 C100 72 98 86 90 84 C84 82 86 70 92 65 Z" fill="#29b6f6"/><path d="M44 74 Q60 94 76 74 Z" fill="#2d2219"/>`) },
    { id: "gb-plead", label: "泪眼汪汪", src: makeBlobSvg(`<circle cx="43" cy="60" r="10" fill="#2d2219"/><circle cx="77" cy="60" r="10" fill="#2d2219"/><circle cx="40" cy="56" r="3.6" fill="#ffffff"/><circle cx="74" cy="56" r="3.6" fill="#ffffff"/><path d="M51 81 Q60 75 69 81" fill="none" stroke="#2d2219" stroke-width="4.5" stroke-linecap="round"/>`) },
    { id: "gb-music", label: "听歌松弛", src: makeBlobSvg(`<path d="M18 60 C18 28 36 10 60 10 C84 10 102 28 102 60" fill="none" stroke="#263238" stroke-width="7"/><rect x="10" y="52" width="14" height="26" rx="7" fill="#ef5350"/><rect x="96" y="52" width="14" height="26" rx="7" fill="#ef5350"/><path d="M38 60 Q45 53 52 60" fill="none" stroke="#2d2219" stroke-width="4.5" stroke-linecap="round"/><path d="M68 60 Q75 53 82 60" fill="none" stroke="#2d2219" stroke-width="4.5" stroke-linecap="round"/><path d="M50 77 Q60 85 70 77" fill="none" stroke="#2d2219" stroke-width="4.5" stroke-linecap="round"/>`) },
    { id: "gb-ghost", label: "小幽灵", src: makeBlobSvg(`<circle cx="45" cy="54" r="6" fill="#263238"/><circle cx="75" cy="54" r="6" fill="#263238"/><ellipse cx="60" cy="74" rx="7" ry="9" fill="#ff5252"/>`, "#ffffff", "#e3ecf5") },
    { id: "gb-cat", label: "软萌蓝猫", src: makeBlobSvg(`<polygon points="24,42 32,12 48,30" fill="#81d4fa" stroke="#ffffff" stroke-width="4" stroke-linejoin="round"/><polygon points="96,42 88,12 72,30" fill="#81d4fa" stroke="#ffffff" stroke-width="4" stroke-linejoin="round"/><circle cx="44" cy="62" r="5.5" fill="#1a2733"/><circle cx="76" cy="62" r="5.5" fill="#1a2733"/><path d="M51 74 Q55.5 79 60 74 Q64.5 79 69 74" fill="none" stroke="#1a2733" stroke-width="4.2" stroke-linecap="round"/>`, "#b3e5fc", "#4fc3f7") },
  ];

  const EMOJI_CATEGORIES = [
    { id: "gblobs", label: "谷歌经典(含猪)", type: "blobs", items: GOOGLE_CLASSIC_BLOBS },
    { id: "mood", label: "表情情绪", type: "unicode", items: ["🐷", "🐽", "🥹", "😭", "😂", "🥰", "🫠", "😮‍💨", "🫶", "🤩", "😎", "🥳", "😴", "🥺", "🤭", "😌", "🤯", "🫡", "🤗", "😶‍🌫️", "👻", "🐱", "🦌", "🦋", "✨", "💫", "❤️‍🔥", "🩵", "🤍", "🖤", "🎀", "💌"] },
    { id: "travel", label: "旅行风景", type: "unicode", items: ["🗻", "🗼", "⛩️", "🚃", "🚄", "✈️", "🧳", "🗺️", "📷", "🎞️", "🌊", "🌅", "🌇", "🌌", "🌉", "🏝️", "🏔️", "⛱️", "🏮", "🌸", "🍁", "🌿", "☁️", "🌙", "⭐", "🌧️", "🌈", "🚲", "🚕", "📮"] },
    { id: "food", label: "美食饮品", type: "unicode", items: ["🍜", "🍣", "🍙", "🍡", "🍵", "🧋", "☕", "🧃", "🍰", "🥐", "🍦", "🍧", "🍺", "🍶", "🍤", "🥟", "🍱", "🍛", "🍢", "🥞", "🍓", "🍑", "🍊", "🍋", "🍉", "🥝", "🥨", "🍪"] },
    { id: "vibe", label: "音乐符号", type: "unicode", items: ["🎧", "💿", "🎸", "🎤", "🪩", "🎬", "📖", "🕯️", "🫧", "🧸", "🍀", "🎲", "✦", "✧", "✩", "⊹", "⋆", "˚", "✿", "❀", "❖", "◈", "○", "●"] },
  ];

  // ------------------------------------------------------------------------
  // 3. 6-PETAL 3D SCULPTURAL LILY CURATION (48 Hand-Picked Moments Originals)
  //    2 Staggered Botanical Whorls (3 Inner + 3 Outer Recurved Pointed Lily Petals)
  // ------------------------------------------------------------------------
  const FLOWER_PETALS = [
    {
      id: "lily-japan-1",
      albumId: "japan",
      subId: "fuji",
      num: "01",
      title: "JAPAN · MT. FUJI & KYOTO",
      meta: "2025.07 · KAWAGUCHIKO · KYOTO · NARA",
      whorl: 0,
      angle: 0,
      thumbOffset: 0,
      photos: [
        "assets/albums/japan/fuji-01.jpg",
        "assets/albums/japan/kyoto-01.jpg",
        "assets/albums/japan/fuji-02.jpg",
        "assets/albums/japan/kyoto-02.jpg",
        "assets/albums/japan/fuji-04.jpg",
        "assets/albums/japan/kyoto-03.jpg",
        "assets/albums/japan/fuji-05.jpg",
        "assets/albums/japan/kyoto-05.jpg",
      ],
    },
    {
      id: "lily-japan-2",
      albumId: "japan",
      subId: "osaka",
      num: "02",
      title: "JAPAN · OSAKA, KAMAKURA & TOKYO",
      meta: "2025.07 · SHINKAI TRAM · ENODEN · GINZA",
      whorl: 1,
      angle: 60,
      thumbOffset: 8,
      photos: [
        "assets/albums/japan/m-osaka-shinkai.jpg",
        "assets/albums/japan/kamakura-01.jpg",
        "assets/albums/japan/m-osaka-sunset-1.jpg",
        "assets/albums/japan/m-osaka-tsutenkaku.jpg",
        "assets/albums/japan/m-tokyo-ginza-1.jpg",
        "assets/albums/japan/m-tokyo-redbridge.jpg",
        "assets/albums/japan/m-tokyo-twilight.jpg",
        "assets/albums/japan/m-tokyo-wingsunset.jpg",
      ],
    },
    {
      id: "lily-korea-live",
      albumId: "korea",
      subId: "concert",
      num: "03",
      title: "KOREA · THE WEEKND LIVE",
      meta: "2026.10.07 · GOYANG STADIUM",
      whorl: 0,
      angle: 120,
      thumbOffset: 16,
      photos: [
        "assets/albums/korea/m-live-statue.jpg",
        "assets/albums/korea/m-live-redsilh.jpg",
        "assets/albums/korea/m-live-greenlaser.jpg",
        "assets/albums/korea/m-live-blueface.jpg",
        "assets/albums/korea/m-live-pinkmist.jpg",
        "assets/albums/korea/m-live-redcloaks.jpg",
        "assets/albums/korea/m-live-purple.jpg",
        "assets/albums/korea/m-live-whiteburst.jpg",
      ],
    },
    {
      id: "lily-korea-city",
      albumId: "korea",
      subId: "busan",
      num: "04",
      title: "KOREA · SEOUL & BUSAN",
      meta: "2026.10 · NAMSAN · HAN RIVER · GWANGALLI",
      whorl: 1,
      angle: 180,
      thumbOffset: 24,
      photos: [
        "assets/albums/korea/m-busan-bridge-1.jpg",
        "assets/albums/korea/m-busan-umbrella.jpg",
        "assets/albums/korea/m-seoul-namsan-view.jpg",
        "assets/albums/korea/m-seoul-hanbridge.jpg",
        "assets/albums/korea/m-busan-cafe.jpg",
        "assets/albums/korea/m-busan-goldbridge.jpg",
        "assets/albums/korea/m-seoul-duskbus.jpg",
        "assets/albums/korea/m-seoul-hantrain.jpg",
      ],
    },
    {
      id: "lily-jeju",
      albumId: "jeju",
      subId: "ccd-sea",
      num: "05",
      title: "JEJU · CCD SEA, SAKURA & RAIN",
      meta: "2026.04 · SONY CCD · HYEOPJAE · GWAKJI",
      whorl: 0,
      angle: 240,
      thumbOffset: 32,
      photos: [
        "assets/albums/jeju/m-ccd-island.jpg",
        "assets/albums/jeju/m-ccd-sakura-road.jpg",
        "assets/albums/jeju/m-ccd-mermaid.jpg",
        "assets/albums/jeju/m-ccd-bus.jpg",
        "assets/albums/jeju/m-ccd-swing.jpg",
        "assets/albums/jeju/m-ccd-shallows.jpg",
        "assets/albums/jeju/m-rain-neon-1.jpg",
        "assets/albums/jeju/m-rain-grandpa.jpg",
      ],
    },
    {
      id: "lily-film",
      albumId: "film",
      subId: "jeju-roll",
      num: "06",
      title: "FILM 35MM · ROLL 1 & ROLL 2",
      meta: "2026 · JEJU 35MM & FUJI C200 ORIGINALS",
      whorl: 1,
      angle: 300,
      thumbOffset: 40,
      photos: [
        "assets/albums/film/j1-09-windmills1.jpg",
        "assets/albums/film/j1-14-sakura1.jpg",
        "assets/albums/film/j1-02-jellysea.jpg",
        "assets/albums/film/j1-06-cafe1.jpg",
        "assets/albums/film/j1-19-hellojeju.jpg",
        "assets/albums/film/f2-03-nightsakura.jpg",
        "assets/albums/film/f2-08-bluestadium.jpg",
        "assets/albums/film/f2-13-bridge.jpg",
      ],
    },
  ];

  const LANDSCAPE_SET = new Set([
    "assets/albums/japan/fuji-01.jpg","assets/albums/japan/fuji-03.jpg","assets/albums/japan/kamakura-01.jpg","assets/albums/japan/kamakura-04.jpg",
    "assets/albums/japan/osaka-02.jpg","assets/albums/japan/osaka-05.jpg","assets/albums/japan/osaka-09.jpg","assets/albums/japan/osaka-10.jpg",
    "assets/albums/japan/m-osaka-sunplaza.jpg","assets/albums/japan/m-osaka-usj.jpg","assets/albums/japan/m-osaka-moat.jpg",
    "assets/albums/japan/m-tokyo-meal.jpg","assets/albums/japan/m-tokyo-sunset.jpg","assets/albums/japan/m-tokyo-airport.jpg",
    "assets/phone/jeju-windmills.jpg","assets/phone/jeju-coast.jpg","assets/phone/jeju-shallows.jpg","assets/phone/jeju-cove.jpg","assets/phone/jeju-waves.jpg","assets/phone/jeju-horizon.jpg",
    "assets/albums/jeju/ccd-sakura-01.jpg","assets/albums/jeju/ccd-sakura-02.jpg","assets/albums/jeju/ccd-sakura-03.jpg",
    "assets/albums/jeju/ccd-sea-01.jpg","assets/albums/jeju/ccd-sea-02.jpg","assets/albums/jeju/ccd-sea-04.jpg","assets/albums/jeju/ccd-sea-05.jpg",
    "assets/albums/jeju/ccd-sea-07.jpg","assets/albums/jeju/ccd-sea-08.jpg","assets/albums/jeju/ccd-sea-09.jpg","assets/albums/jeju/ccd-sea-10.jpg",
    "assets/albums/jeju/ccd-sea-11.jpg","assets/albums/jeju/ccd-sea-12.jpg","assets/albums/jeju/ccd-sea-14.jpg","assets/albums/jeju/ccd-sea-15.jpg",
    "assets/albums/jeju/ccd-sea-16.jpg","assets/albums/jeju/ccd-sea-17.jpg","assets/albums/jeju/ccd-sea-18.jpg",
    "assets/albums/jeju/m-rain-cross.jpg","assets/albums/jeju/m-rain-noodle.jpg","assets/albums/jeju/m-rain-daria.jpg",
    "assets/albums/jeju/m-ccd-sakura-road.jpg","assets/albums/jeju/m-ccd-sakura-sky.jpg","assets/albums/jeju/m-ccd-mermaid.jpg","assets/albums/jeju/m-ccd-island.jpg",
    "assets/albums/jeju/m-ccd-swing.jpg","assets/albums/jeju/m-ccd-tidepool.jpg","assets/albums/jeju/m-ccd-palms.jpg","assets/albums/jeju/m-ccd-stones.jpg",
    "assets/albums/jeju/m-ccd-windsea.jpg","assets/albums/jeju/m-ccd-gwakji.jpg","assets/albums/jeju/m-ccd-shallows.jpg",
    "assets/albums/jeju/film-01.jpg","assets/albums/jeju/film-02.jpg","assets/albums/jeju/film-03.jpg","assets/albums/jeju/film-04.jpg",
    "assets/albums/jeju/film-05.jpg","assets/albums/jeju/film-06.jpg","assets/albums/jeju/film-07.jpg",
    "assets/albums/jeju/sun-01.jpg","assets/albums/jeju/sun-04.jpg","assets/albums/jeju/sun-06.jpg","assets/albums/jeju/sun-11.jpg","assets/albums/jeju/sun-12.jpg",
    "assets/albums/korea/seoul-01-night.jpg","assets/albums/korea/busan-01-beach.jpg","assets/albums/korea/busan-08.jpg","assets/albums/korea/busan-09.jpg",
    "assets/albums/korea/concert-01-red.jpg","assets/albums/korea/concert-02-silhouette.jpg","assets/albums/korea/concert-03-green.jpg","assets/albums/korea/concert-05-blue.jpg",
    "assets/albums/korea/wknd-01.jpg","assets/albums/korea/wknd-02.jpg","assets/albums/korea/wknd-03.jpg","assets/albums/korea/wknd-04.jpg",
    "assets/albums/korea/wknd-05.jpg","assets/albums/korea/wknd-06.jpg","assets/albums/korea/wknd-07.jpg",
    "assets/albums/korea/m-seoul-namsan-view.jpg","assets/albums/korea/m-seoul-nightcity.jpg",
    "assets/albums/korea/m-busan-tracks-1.jpg","assets/albums/korea/m-busan-cafe.jpg","assets/albums/korea/m-busan-bridge-1.jpg","assets/albums/korea/m-busan-skyline.jpg",
    "assets/albums/korea/m-busan-umbrella.jpg","assets/albums/korea/m-busan-bridge-2.jpg","assets/albums/korea/m-busan-beachshade.jpg","assets/albums/korea/m-busan-goldbridge.jpg",
    "assets/albums/korea/m-live-purple.jpg","assets/albums/korea/m-live-redcloaks.jpg","assets/albums/korea/m-live-redsilh.jpg","assets/albums/korea/m-live-beams.jpg",
    "assets/albums/korea/m-live-greenstage.jpg","assets/albums/korea/m-live-greenlaser.jpg","assets/albums/korea/m-live-whitelaser.jpg","assets/albums/korea/m-live-pinkmist.jpg",
    "assets/albums/korea/m-live-blueface.jpg","assets/albums/korea/m-live-whiteburst.jpg","assets/albums/korea/m-live-bluexo.jpg",
    "assets/videos/korea/weeknd-green-live.mp4","assets/videos/korea/goyang-purple-live.mp4",
    "assets/albums/film/j1-01-coast.jpg","assets/albums/film/j1-02-jellysea.jpg","assets/albums/film/j1-03-waves.jpg","assets/albums/film/j1-04-island.jpg",
    "assets/albums/film/j1-05-horizon.jpg","assets/albums/film/j1-06-cafe1.jpg","assets/albums/film/j1-07-window.jpg","assets/albums/film/j1-08-cafe2.jpg",
    "assets/albums/film/j1-09-windmills1.jpg","assets/albums/film/j1-10-sunburst.jpg","assets/albums/film/j1-11-windmills2.jpg","assets/albums/film/j1-12-lavasunset.jpg",
    "assets/albums/film/j1-13-crosswalk.jpg","assets/albums/film/j1-14-sakura1.jpg","assets/albums/film/j1-15-sakurabus.jpg","assets/albums/film/j1-16-sakura2.jpg",
    "assets/albums/film/j1-17-cove.jpg","assets/albums/film/j1-18-street.jpg","assets/albums/film/j1-19-hellojeju.jpg",
    "assets/albums/film/f2-01-redbrick.jpg","assets/albums/film/f2-02-nightbus.jpg","assets/albums/film/f2-03-nightsakura.jpg","assets/albums/film/f2-04-plates.jpg",
    "assets/albums/film/f2-05-posters.jpg","assets/albums/film/f2-06-church.jpg","assets/albums/film/f2-07-airport.jpg","assets/albums/film/f2-08-bluestadium.jpg",
    "assets/albums/film/f2-09-miststatue.jpg","assets/albums/film/f2-10-sunwindow.jpg","assets/albums/film/f2-11-croffle.jpg","assets/albums/film/f2-12-busanbeach.jpg","assets/albums/film/f2-13-bridge.jpg",
    "assets/albums/film/film-01-bridge.jpg","assets/albums/film/film-02-window.jpg","assets/albums/film/film-03-beach.jpg","assets/albums/film/film-04-parasol.jpg","assets/albums/film/film-05-airport.jpg","assets/albums/film/film-06-sakura.jpg","assets/albums/film/film-07-church.jpg","assets/albums/film/film-08-stadium.jpg","assets/albums/film/film-09-lights.jpg","assets/albums/film/film-10-plates.jpg","assets/albums/film/film-11-posters.jpg","assets/albums/film/film-12-cafe.jpg","assets/albums/film/film-13-bus.jpg",
  ]);

  const JAPAN_STARTER_STICKERS = [
    { id: "jp-s1", type: "sticker", src: "assets/stickers/japan/st-deer.png", x: 18, y: 318, rot: -7, scale: 1.0, z: 1 },
    { id: "jp-s2", type: "sticker", src: "assets/stickers/japan/st-dango.png", x: 145, y: 310, rot: 11, scale: 0.72, z: 2 },
    { id: "jp-s3", type: "sticker", src: "assets/stickers/japan/st-enoden.png", x: 215, y: 342, rot: -4, scale: 1.05, z: 3 },
    { id: "jp-s4", type: "gblob", src: GOOGLE_PIG_SVG, x: 74, y: 416, rot: -5, scale: 0.96, z: 4 },
  ];

  // ------------------------------------------------------------------------
  // 4. 8 Curated Photo Albums
  // ------------------------------------------------------------------------
  const ALBUMS = [
    {
      id: "japan",
      titleEn: "JAPAN",
      titleCn: "日本 · 大阪 / 奈良京都 / 富士山 / 镰仓 / 东京",
      shortLabel: "Japan '25",
      location: "OSAKA · KYOTO · FUJI · TOKYO",
      time: "2025.07",
      cover: "assets/albums/japan/fuji-01.jpg",
      headerArt: "assets/art/japan-header.jpg",
      soundtrack: {
        title: "I'll Take Care of You (feat. Yebba)",
        artist: "Tyler, The Creator · DON'T TAP THE GLASS",
        src: "assets/music/full-dont-tap-the-glass.m4a",
        coverType: "img",
        coverSrc: "assets/covers/dont-tap-the-glass.jpg",
        startSec: 0,
        endSec: 0,
      },
      stickers: JAPAN_STICKERS,
      defaultStickers: JAPAN_STARTER_STICKERS,
      defaultNote: "2025.07 · 日本盛夏记事\n\n从大阪通天阁与道顿堀出发，在奈良遇见小鹿，在京都金阁寺与鸭川感受夏风，去河口湖看晴空下的富士山，沿着镰仓湘南海岸坐江之电，最后停在银座街角与东京湾的粉紫暮色里。",
      subAlbums: [
        { id: "osaka", titleEn: "OSAKA", titleCn: "大阪 · 新海诚铁轨 / 通天阁 / 落日", cover: "assets/albums/japan/m-osaka-shinkai.jpg", defaultNote: "「OSAKA就来了半天我已经一辈子忘不了你了」——新海诚蓝天铁轨、橙色落日路口、道顿堀运河、通天阁与热腾腾的葱花拉面。", photos: ["assets/albums/japan/m-osaka-shinkai.jpg","assets/albums/japan/m-osaka-sunset-1.jpg","assets/albums/japan/m-osaka-sunset-2.jpg","assets/albums/japan/m-osaka-sunplaza.jpg","assets/albums/japan/m-osaka-bay.jpg","assets/albums/japan/m-osaka-usj.jpg","assets/albums/japan/m-osaka-moat.jpg","assets/albums/japan/m-osaka-canal.jpg","assets/albums/japan/m-osaka-wheel.jpg","assets/albums/japan/m-osaka-tsutenkaku.jpg","assets/albums/japan/m-osaka-shinsekai.jpg","assets/albums/japan/m-osaka-ramen.jpg","assets/albums/japan/m-osaka-overpass.jpg","assets/albums/japan/osaka-02.jpg","assets/albums/japan/osaka-01.jpg","assets/albums/japan/osaka-05.jpg"] },
        { id: "kyoto-nara", titleEn: "KYOTO & NARA", titleCn: "京都 · 奈良", cover: "assets/albums/japan/kyoto-01.jpg", defaultNote: "奈良小鹿、金阁寺倒影、东大寺白云与蓝色贩卖机。", photos: ["assets/albums/japan/kyoto-01.jpg","assets/albums/japan/kyoto-02.jpg","assets/albums/japan/kyoto-03.jpg","assets/albums/japan/kyoto-04.jpg","assets/albums/japan/kyoto-05.jpg","assets/albums/japan/kyoto-06.jpg","assets/albums/japan/kyoto-07.jpg","assets/albums/japan/kyoto-08.jpg","assets/albums/japan/kyoto-09.jpg","assets/albums/japan/kyoto-10.jpg","assets/albums/japan/kyoto-11.jpg"] },
        { id: "fuji", titleEn: "MT. FUJI", titleCn: "富士山 · 河口湖", cover: "assets/albums/japan/fuji-01.jpg", defaultNote: "晴朗完整的河口湖富士山与忍野八海清泉。", photos: ["assets/albums/japan/fuji-01.jpg","assets/albums/japan/fuji-02.jpg","assets/albums/japan/fuji-04.jpg","assets/albums/japan/fuji-03.jpg","assets/albums/japan/fuji-05.jpg","assets/albums/japan/fuji-06.jpg","assets/albums/japan/fuji-07.jpg","assets/albums/japan/fuji-08.jpg"] },
        { id: "kamakura", titleEn: "KAMAKURA", titleCn: "镰仓 · 江之岛", cover: "assets/albums/japan/kamakura-01.jpg", defaultNote: "湘南海岸的红色敞篷车、贝壳地砖与绿色江之电。", photos: ["assets/albums/japan/kamakura-01.jpg","assets/albums/japan/kamakura-02.jpg","assets/albums/japan/kamakura-03.jpg","assets/albums/japan/kamakura-04.jpg","assets/albums/japan/kamakura-05.jpg","assets/albums/japan/kamakura-06.jpg","assets/albums/japan/kamakura-07.jpg","assets/albums/japan/kamakura-08.jpg"] },
        { id: "tokyo", titleEn: "TOKYO & GINZA", titleCn: "东京 · 银座 / 铁桥落日 / 羽田", cover: "assets/albums/japan/m-tokyo-redbridge.jpg", defaultNote: "驯服谷歌走出银座迷宫、红色铁桥落日、粉紫暮色与羽田 140 号登机口的归途晚霞。", photos: ["assets/albums/japan/m-tokyo-rail.jpg","assets/albums/japan/m-tokyo-ginza-1.jpg","assets/albums/japan/m-tokyo-ginza-2.jpg","assets/albums/japan/m-tokyo-crossing.jpg","assets/albums/japan/m-tokyo-redbridge.jpg","assets/albums/japan/m-tokyo-sunset.jpg","assets/albums/japan/m-tokyo-twilight.jpg","assets/albums/japan/m-tokyo-bay.jpg","assets/albums/japan/m-tokyo-airport.jpg","assets/albums/japan/m-tokyo-gate140.jpg","assets/albums/japan/m-tokyo-wingnight.jpg","assets/albums/japan/m-tokyo-wingsunset.jpg","assets/albums/japan/tokyo-01.jpg","assets/albums/japan/tokyo-02.jpg","assets/albums/japan/tokyo-05.jpg"] },
        { id: "food-life", titleEn: "FOOD & LIFE", titleCn: "美食与碎片", cover: "assets/albums/japan/life-01.jpg", defaultNote: "吉本芭娜娜《厨房》、炸猪排定食、琥珀冰美式、拉面与味噌烤团子。", photos: ["assets/albums/japan/life-01.jpg","assets/albums/japan/m-tokyo-meal.jpg","assets/albums/japan/life-02.jpg","assets/albums/japan/life-03.jpg","assets/albums/japan/life-04.jpg","assets/albums/japan/life-05.jpg","assets/albums/japan/life-06.jpg","assets/albums/japan/life-07.jpg","assets/albums/japan/life-08.jpg","assets/albums/japan/life-09.jpg","assets/albums/japan/life-10.jpg"] },
      ],
    },
    {
      id: "jeju",
      titleEn: "JEJU ISLAND",
      titleCn: "济州岛 · 晴天 CCD / 樱花 / 雨夜霓虹 / 日落风车",
      shortLabel: "Jeju '26",
      location: "HYEOPJAE · GWAKJI · JEJU",
      time: "2026.04",
      cover: "assets/albums/jeju/m-ccd-island.jpg",
      soundtrack: { title: "Timeless", artist: "The Weeknd", src: "assets/bgm-timeless-weeknd-inst.mp4", coverType: "img", coverSrc: "assets/albums/jeju/m-ccd-island.jpg", startSec: 0, endSec: 0 },
      defaultNote: "「晴天的济州岛是 26 年给我的第一份礼物」——雨天霓虹与戴黄帽的石头爷爷，转晴后的索尼 CCD 薄荷绿果冻海、樱花隧道、海女雕像与晚霞风车。",
      subAlbums: [
        {
          id: "ccd-sea",
          titleEn: "CCD JELLY SEA",
          titleCn: "CCD · 果冻海 / 海女雕像 / 郭支",
          cover: "assets/albums/jeju/m-ccd-island.jpg",
          defaultNote: "挟才与郭支海水浴场，索尼 CCD 直出的薄荷青蓝海水、火山礁石潮池与浅滩秋千。",
          photos: [
            "assets/albums/jeju/m-ccd-island.jpg","assets/albums/jeju/m-ccd-mermaid.jpg","assets/albums/jeju/m-ccd-swing.jpg","assets/albums/jeju/m-ccd-tidepool.jpg",
            "assets/albums/jeju/m-ccd-vertsea.jpg","assets/albums/jeju/m-ccd-palms.jpg","assets/albums/jeju/m-ccd-stones.jpg","assets/albums/jeju/m-ccd-windsea.jpg",
            "assets/albums/jeju/m-ccd-gwakji.jpg","assets/albums/jeju/m-ccd-shallows.jpg","assets/albums/jeju/ccd-sea-01.jpg","assets/albums/jeju/ccd-sea-02.jpg",
            "assets/albums/jeju/ccd-sea-03.jpg","assets/albums/jeju/ccd-sea-06.jpg","assets/albums/jeju/ccd-sea-08.jpg","assets/albums/jeju/ccd-sea-11.jpg",
          ],
        },
        {
          id: "ccd-sakura",
          titleEn: "CCD SAKURA",
          titleCn: "CCD · 樱花大道与公交",
          cover: "assets/albums/jeju/m-ccd-sakura-road.jpg",
          defaultNote: "四月的济州樱花隧道，蓝白色公交车缓缓穿过满树粉白花海。",
          photos: [
            "assets/albums/jeju/m-ccd-sakura-road.jpg","assets/albums/jeju/m-ccd-sakura-sky.jpg","assets/albums/jeju/m-ccd-bus.jpg","assets/albums/jeju/m-ccd-tunnel.jpg",
            "assets/albums/jeju/ccd-sakura-01.jpg","assets/albums/jeju/ccd-sakura-02.jpg","assets/albums/jeju/ccd-sakura-03.jpg","assets/albums/jeju/ccd-sakura-05.jpg",
          ],
        },
        {
          id: "jeju-rain",
          titleEn: "RAINY JEJU",
          titleCn: "雨天济州 · 霓虹 / 石头爷爷 / 炸酱面",
          cover: "assets/albums/jeju/m-rain-neon-1.jpg",
          defaultNote: "2026.04.06 🌧️→🍊→☂️→💊→🚶：落地济州的雨夜倒影、黄色毛线帽石头爷爷、太阳蛋炸酱面、橘子雨伞与电视里的 Daria。",
          photos: [
            "assets/albums/jeju/m-rain-cross.jpg","assets/albums/jeju/m-rain-grandpa.jpg","assets/albums/jeju/m-rain-noodle.jpg","assets/albums/jeju/m-rain-alley.jpg",
            "assets/albums/jeju/m-rain-neon-1.jpg","assets/albums/jeju/m-rain-neon-2.jpg","assets/albums/jeju/m-rain-neon-3.jpg","assets/albums/jeju/m-rain-plush.jpg",
            "assets/albums/jeju/m-rain-umbrella.jpg","assets/albums/jeju/m-rain-dessert.jpg","assets/albums/jeju/m-rain-daria.jpg",
          ],
        },
        {
          id: "jeju-sunset",
          titleEn: "SUNSET & WIND",
          titleCn: "日落 · 风车与海浪",
          cover: "assets/albums/jeju/sun-01.jpg",
          defaultNote: "海边风车落日、晚霞海岸与火山礁石海湾。",
          photos: [
            "assets/albums/jeju/sun-01.jpg","assets/albums/jeju/sun-04.jpg","assets/albums/jeju/sun-06.jpg","assets/albums/jeju/sun-11.jpg",
            "assets/albums/jeju/sun-12.jpg","assets/phone/jeju-windmills.jpg","assets/phone/jeju-coast.jpg","assets/phone/jeju-shallows.jpg","assets/phone/jeju-cove.jpg",
          ],
        },
      ],
    },
    {
      id: "korea",
      titleEn: "KOREA",
      titleCn: "韩国 · 盆栽演唱会 / 首尔 / 釜山",
      shortLabel: "Korea '26",
      location: "SEOUL · BUSAN · GOYANG",
      time: "2026.10",
      cover: "assets/albums/korea/m-live-statue.jpg",
      soundtrack: {
        title: "I'd Rather Be Alone",
        artist: "Tinashe · Popstar",
        src: "assets/music/full-popstar.m4a",
        coverType: "img",
        coverSrc: "assets/covers/popstar.jpg",
        startSec: 0,
        endSec: 0,
      },
      defaultNote: "2026 年秋天的韩国之行：高阳体育场盆栽（The Weeknd）赤红与翡翠激光之夜、南山万家灯火与汉江日落，以及晴朗蔚蓝的釜山广安里海滩。",
      subAlbums: [
        {
          id: "concert",
          titleEn: "CONCERT · LIVE",
          titleCn: "盆栽演唱会 · 高阳体育场（原片 + 3段现场视频）",
          cover: "assets/albums/korea/m-live-redsilh.jpg",
          soundtrack: {
            title: "Moth to a Flame",
            artist: "Swedish House Mafia & The Weeknd",
            src: "assets/music/korea-moth-to-a-flame.mp4",
            coverType: "img",
            coverSrc: "assets/albums/korea/m-live-redsilh.jpg",
            startSec: 0,
            endSec: 0,
          },
          defaultNote: "「我怎么一直在天上飞……」——高阳体育场 The Weeknd 全部高清原片与 3 段可直接点开播放的现场视频。",
          photos: [
            "assets/videos/korea/weeknd-green-live.mp4",
            "assets/albums/korea/m-live-ticket.jpg",
            "assets/albums/korea/m-live-lawn.jpg",
            "assets/albums/korea/m-live-statue.jpg",
            "assets/albums/korea/m-live-redsilh.jpg",
            "assets/videos/korea/weeknd-red-stage.mp4",
            "assets/albums/korea/m-live-redcloaks.jpg",
            "assets/albums/korea/m-live-greenlaser.jpg",
            "assets/albums/korea/m-live-greenstage.jpg",
            "assets/albums/korea/m-live-blueface.jpg",
            "assets/albums/korea/m-live-pinkmist.jpg",
            "assets/albums/korea/m-live-beams.jpg",
            "assets/albums/korea/m-live-whitelaser.jpg",
            "assets/videos/korea/goyang-purple-live.mp4",
            "assets/albums/korea/m-live-purple.jpg",
            "assets/albums/korea/m-live-whiteburst.jpg",
            "assets/albums/korea/m-live-bluexo.jpg",
          ],
        },
        {
          id: "seoul",
          titleEn: "SEOUL",
          titleCn: "首尔 · 南山夜色 / 汉江 / 街巷",
          cover: "assets/albums/korea/m-seoul-namsan-view.jpg",
          defaultNote: "汉江日落列车、南山俯瞰首尔万家灯火、蓝色暮色街道与安静的夜晚石阶。",
          photos: [
            "assets/albums/korea/m-seoul-airport.jpg","assets/albums/korea/m-seoul-hanbridge.jpg","assets/albums/korea/m-seoul-bluehour.jpg",
            "assets/albums/korea/m-seoul-namsan-view.jpg","assets/albums/korea/m-seoul-namsan-tower.jpg","assets/albums/korea/m-seoul-weeknd-red.jpg",
            "assets/albums/korea/m-seoul-nightcity.jpg","assets/albums/korea/m-seoul-locks.jpg","assets/albums/korea/m-seoul-neon.jpg",
            "assets/albums/korea/m-seoul-brickalley.jpg","assets/albums/korea/m-seoul-parknight.jpg","assets/albums/korea/m-seoul-morningalley.jpg",
            "assets/albums/korea/m-seoul-signs.jpg","assets/albums/korea/m-seoul-duskbus.jpg","assets/albums/korea/m-seoul-myeongdong.jpg",
            "assets/albums/korea/m-seoul-stairs.jpg","assets/albums/korea/m-seoul-hantrain.jpg","assets/albums/korea/m-seoul-sunnystreet.jpg",
          ],
        },
        {
          id: "busan",
          titleEn: "BUSAN",
          titleCn: "釜山 · 广安里海滩 / 广安大桥 / 咖啡",
          cover: "assets/albums/korea/m-busan-bridge-1.jpg",
          defaultNote: "铁轨绿树、草棚下的广安里海滩、蔚蓝与金色余晖中的广安大桥、芒果冰沙与华夫饼。",
          photos: [
            "assets/albums/korea/m-busan-tracks-1.jpg","assets/albums/korea/m-busan-tracks-2.jpg","assets/albums/korea/m-busan-crosswalk.jpg",
            "assets/albums/korea/m-busan-cafe.jpg","assets/albums/korea/m-busan-bridge-1.jpg","assets/albums/korea/m-busan-skyline.jpg",
            "assets/albums/korea/m-busan-umbrella.jpg","assets/albums/korea/m-busan-bridge-2.jpg","assets/albums/korea/m-busan-beachshade.jpg",
            "assets/albums/korea/m-busan-goldbridge.jpg","assets/albums/korea/m-busan-sunsetst.jpg","assets/albums/korea/m-busan-bibimbap.jpg","assets/albums/korea/m-busan-slope.jpg",
          ],
        },
      ],
    },
    {
      id: "film",
      titleEn: "FILM 35MM",
      titleCn: "35mm 胶卷档案 · 第一卷济州原片 & 第二卷 Fuji C200",
      shortLabel: "35mm Roll",
      location: "JEJU 35MM · FUJI C200",
      time: "2026.04 — 11",
      cover: "assets/albums/film/j1-09-windmills1.jpg",
      soundtrack: { title: "Timeless", artist: "The Weeknd", src: "assets/bgm-timeless-weeknd-inst.mp4", coverType: "img", coverSrc: "assets/albums/film/j1-09-windmills1.jpg", startSec: 0, endSec: 0 },
      defaultNote: "完整收录两卷未拼贴的 35mm 胶卷原片：第一卷济州海与风车落日（「第一卷大成功！」）与第二卷富士 C200 釜山首尔夜樱与演唱会（「🎞️2.0」）。",
      subAlbums: [
        {
          id: "jeju-roll",
          titleEn: "ROLL 01 · JEJU 35MM",
          titleCn: "第一卷 · 济州 35mm 原片（19张无拼贴）",
          cover: "assets/albums/film/j1-09-windmills1.jpg",
          defaultNote: "「这胶卷洗出来把我高兴了... 第一卷大成功！」——济州果冻海、白色圆桌咖啡、逆光大风车、樱花公交与 HELLO JEJU。",
          photos: [
            "assets/albums/film/j1-01-coast.jpg","assets/albums/film/j1-02-jellysea.jpg","assets/albums/film/j1-03-waves.jpg","assets/albums/film/j1-04-island.jpg",
            "assets/albums/film/j1-05-horizon.jpg","assets/albums/film/j1-06-cafe1.jpg","assets/albums/film/j1-07-window.jpg","assets/albums/film/j1-08-cafe2.jpg",
            "assets/albums/film/j1-09-windmills1.jpg","assets/albums/film/j1-10-sunburst.jpg","assets/albums/film/j1-11-windmills2.jpg","assets/albums/film/j1-12-lavasunset.jpg",
            "assets/albums/film/j1-13-crosswalk.jpg","assets/albums/film/j1-14-sakura1.jpg","assets/albums/film/j1-15-sakurabus.jpg","assets/albums/film/j1-16-sakura2.jpg",
            "assets/albums/film/j1-17-cove.jpg","assets/albums/film/j1-18-street.jpg","assets/albums/film/j1-19-hellojeju.jpg","assets/albums/jeju/film-08-sheet.jpg",
          ],
        },
        {
          id: "fuji-c200",
          titleEn: "ROLL 02 · FUJI C200",
          titleCn: "第二卷 · 富士 C200 胶卷原片（13张）",
          cover: "assets/albums/film/f2-13-bridge.jpg",
          defaultNote: "「🎞️2.0 还在分析......？」——暮色红砖楼、夜樱路灯、海报墙、机场落地窗、蓝夜高阳体育场、青提冰沙华夫与釜山广安大桥。",
          photos: [
            "assets/albums/film/f2-01-redbrick.jpg","assets/albums/film/f2-03-nightsakura.jpg","assets/albums/film/f2-05-posters.jpg","assets/albums/film/f2-07-airport.jpg",
            "assets/albums/film/f2-08-bluestadium.jpg","assets/albums/film/f2-09-miststatue.jpg","assets/albums/film/f2-11-croffle.jpg","assets/albums/film/f2-13-bridge.jpg",
            "assets/albums/film/f2-12-busanbeach.jpg","assets/albums/film/f2-10-sunwindow.jpg","assets/albums/film/f2-04-plates.jpg","assets/albums/film/f2-06-church.jpg","assets/albums/film/f2-02-nightbus.jpg",
          ],
        },
      ],
    },
  ];

  const DEFAULT_PROFILE = {
    name: "JIN RONG",
    bio: "VISUAL ARCHIVE · MUSIC & FILM-TONED JOURNEYS",
    wechat: "jinrong_archive",
    tel: "+86 138 0000 0000",
    email: "hello@jinrong.archive",
    location: "SHANGHAI · ON THE ROAD",
  };

  // Persistence Keys
  const PROFILE_KEY = "jr_black_profile_v7";
  const SHELF_ALBUMS_KEY = "jr_shelf_albums_v11";
  const SHELF_BOOKS_KEY = "jr_shelf_books_v13";
  const BOOK_NOTES_KEY = "jr_book_notes_v1";
  const BOOK_CUSTOM_TXT_KEY = "jr_book_txt_v1";
  const BOOK_PROGRESS_KEY = "jr_book_progress_v1";
  const OWNER_PASSCODE = "jinrong";
  const PHOTO_NOTES_KEY = "jr_photo_notes_v5";
  const DIARY_KEY = "jr_diary_v5";
  const DIARY_STICKERS_KEY = "jr_diary_stickers_v6";
  const GUESTBOOK_KEY = "jr_guestbook_v5";
  const LRC_CACHE_KEY = "jr_lrc_cache_v1";
  const LRC_CUSTOM_KEY = "jr_lrc_custom_v1";

  // Cover-Matched High-Contrast Editorial Ink Colors (for Floating Lyrics Dock on Gallery White #FFFFFF!)
  const ALBUM_COVER_PALETTE = {
    "al-popstar":       "#B8476B", // Tinashe Popstar deep dusty rose
    "al-petal":         "#262B36", // Ariana petal monochrome graphite ink
    "al-dttg":          "#D62828", // Tyler DON'T TAP THE GLASS vivid crimson
    "al-midwest":       "#C95F28", // Chappell Roan theater burnt coral-gold
    "al-melodrama":     "#1E4ED8", // Lorde Melodrama cobalt-ultramarine painting
    "al-backward":      "#234BB8", // Jordan Ward BACKWARD deep cobalt
    "al-essexhoney":    "#9E6324", // Blood Orange Essex Honey rich amber-ochre
    "al-spergy":        "#A82424", // Daniel Caesar Son Of Spergy velvet crimson
    "al-flowerboy":     "#C97A00", // Tyler Flower Boy deep sunflower honey
    "al-channelorange": "#E65C00", // Frank Ocean channel ORANGE signature orange
    "al-swimgood":      "#0E8696", // Frank Ocean Swim Good deep aqua teal
    "al-hmhas":         "#16689E", // Billie Eilish HIT ME HARD AND SOFT ocean abyss blue
    "al-dawnfm":        "#1D64A8", // The Weeknd Dawn FM synth slate-blue
    "al-blonde":        "#1B7A54", // Frank Ocean Blonde deep sage-emerald
    "al-ctrl":          "#1E7A45", // SZA Ctrl lush forest green
    "al-sos":           "#184FA8", // SZA SOS Pacific cobalt blue
    "al-inrainbows":    "#D45514", // Radiohead In Rainbows warm vermilion
  };

  // State
  let activeAlbumIdx = 0;
  let activeSubAlbumId = "all";
  let activeEmojiCatId = "gblobs";
  let currentPhotosFlat = [];
  let currentLightboxIdx = 0;
  let selectedPinnedId = null;
  let viewingShelfAlbumId = null;
  let viewingShelfBookId = null;
  let activeShelfTrackId = "al-popstar";
  let shelfTrackBounds = { start: 0, end: 0 };
  let currentTrackBounds = { start: 0, end: 0 };
  let diarySaveTimer = null;
  let userMutedBgm = false;
  let bgmUnlocked = false;

  // 3D Wheel Orbit State
  let wheelRotY = -18;
  let wheelRotX = -7;
  let targetRotY = -18;
  let targetRotX = -7;
  let wheelHovering = false;
  let wheelDragging = false;
  let wheelDragMoved = 0;
  let wheelDragStartX = 0;
  let wheelDragStartY = 0;
  let wheelItemCount = 17;

  // DOM References
  const bgmAudio = document.getElementById("bgmAudio");
  const shelfAudio = document.getElementById("shelfAudio");
  const albumAudio = document.getElementById("albumAudio");
  const audioToggleBtn = document.getElementById("audioToggleBtn");
  const audioLabel = document.getElementById("audioLabel");
  const detailAudioBtn = document.getElementById("detailAudioBtn");
  const detailAudioLabel = document.getElementById("detailAudioLabel");

  const homeView = document.getElementById("homeView");
  const detailView = document.getElementById("detailView");
  const wheelViewport = document.getElementById("wheelViewport");
  const wheelPivot = document.getElementById("wheelPivot");
  const wheelPrevBtn = document.getElementById("wheelPrevBtn");
  const wheelResetBtn = document.getElementById("wheelResetBtn");
  const wheelNextBtn = document.getElementById("wheelNextBtn");

  const shelfPlayerBar = document.getElementById("shelfPlayerBar");
  const spThumb = document.getElementById("spThumb");
  const spTrackTitle = document.getElementById("spTrackTitle");
  const spStatePill = document.getElementById("spStatePill");
  const spArtist = document.getElementById("spArtist");
  const spSeekBar = document.getElementById("spSeekBar");
  const spTime = document.getElementById("spTime");
  const spPlayBtn = document.getElementById("spPlayBtn");
  const spPlayIcon = document.getElementById("spPlayIcon");
  const spNoteBtn = document.getElementById("spNoteBtn");

  // Floating Synced Lyrics Dock & LRC Editor Modal DOM
  const lyricFloatDock = document.getElementById("lyricFloatDock");
  const lyricCurrentLine = document.getElementById("lyricCurrentLine");
  const lyricNextLine = document.getElementById("lyricNextLine");
  const openLrcModalBtn = document.getElementById("openLrcModalBtn");
  const lrcModal = document.getElementById("lrcModal");
  const lrcModalTrackLabel = document.getElementById("lrcModalTrackLabel");
  const lrcFileInput = document.getElementById("lrcFileInput");
  const lrcTextarea = document.getElementById("lrcTextarea");
  const lrcForm = document.getElementById("lrcForm");
  const resetLrcBtn = document.getElementById("resetLrcBtn");

  const bookRack = document.getElementById("bookRack");
  const bookCountBadge = document.getElementById("bookCountBadge");
  const bookScrollPrevBtn = document.getElementById("bookScrollPrevBtn");
  const bookScrollNextBtn = document.getElementById("bookScrollNextBtn");

  let isOwnerMode = false;
  const ownerGateTrigger = document.getElementById("ownerGateTrigger");
  const ownerExitBtn = document.getElementById("ownerExitBtn");
  const wrNotesHint = document.getElementById("wrNotesHint");

  function applyOwnerMode(enabled) {
    isOwnerMode = Boolean(enabled);
    document.body.classList.toggle("is-owner", isOwnerMode);
    if (diaryTextarea) diaryTextarea.readOnly = !isOwnerMode;
    if (wrNotesTextarea) wrNotesTextarea.readOnly = !isOwnerMode;
    if (wrNotesHint) {
      wrNotesHint.textContent = isOwnerMode
        ? "【馆主编辑模式】写下书摘与想法，自动保存于本地浏览器。"
        : "馆主读书摘录与随笔（访客仅可阅读）。";
    }
    if (!isOwnerMode) {
      closePopDrawers();
      if (typeof selectedPinnedId !== "undefined") selectedPinnedId = null;
      if (stickerEditBar) stickerEditBar.hidden = true;
    }
  }

  function promptOwnerUnlock() {
    if (isOwnerMode) {
      applyOwnerMode(false);
      showToast("已退出馆主编辑模式 · 恢复访客只读视图");
      return;
    }
    const input = window.prompt("请输入馆主管理密码以开启编辑模式：");
    if (input === null) return;
    if (input.trim() === OWNER_PASSCODE) {
      applyOwnerMode(true);
      showToast("已进入馆主编辑模式（再次双击底部文字或按 Ctrl+Shift+E 退出）");
    } else {
      showToast("密码不正确 · 当前保持访客只读模式");
    }
  }

  if (ownerGateTrigger) {
    ownerGateTrigger.addEventListener("dblclick", promptOwnerUnlock);
  }
  if (ownerExitBtn) {
    ownerExitBtn.addEventListener("click", () => {
      applyOwnerMode(false);
      showToast("已切回访客只读模式");
    });
  }

  // WeRead-Style Spacious Pure-White Reader + Top-Left Docked Cover DOM
  const bookPortal = document.getElementById("bookPortal");
  const bookReaderOverlay = document.getElementById("bookReaderOverlay");
  const brBadge = document.getElementById("brBadge");
  const brTocTopBtn = document.getElementById("brTocTopBtn");
  const brToggle3dBtn = document.getElementById("brToggle3dBtn");
  const brImportTxtBtn = document.getElementById("brImportTxtBtn");
  const brTxtFileInput = document.getElementById("brTxtFileInput");
  const brTopTitle = document.getElementById("brTopTitle");
  const brTopChapter = document.getElementById("brTopChapter");
  const brReadProgressFill = document.getElementById("brReadProgressFill");
  const brFontDownBtn = document.getElementById("brFontDownBtn");
  const brFontUpBtn = document.getElementById("brFontUpBtn");
  const brCloseBtn = document.getElementById("brCloseBtn");
  const book3dScene = document.getElementById("book3dScene");
  const book3dObj = document.getElementById("book3dObj");
  const book3dCoverImg = document.getElementById("book3dCoverImg");
  const bookCoverSheen = document.getElementById("bookCoverSheen");
  const b3dCoverIndex = document.getElementById("b3dCoverIndex");
  const b3dBackTitle = document.getElementById("b3dBackTitle");
  const b3dBackAuthor = document.getElementById("b3dBackAuthor");
  const b3dBackQuote = document.getElementById("b3dBackQuote");
  const brFlipOpenBtn = document.getElementById("brFlipOpenBtn");
  const bceMetaStat = document.getElementById("bceMetaStat");
  const bookSpreadWrap = document.getElementById("bookSpreadWrap");
  const wrMiniCoverBtn = document.getElementById("wrMiniCoverBtn");
  const wrMiniCoverImg = document.getElementById("wrMiniCoverImg");
  const wrDockedTitle = document.getElementById("wrDockedTitle");
  const wrDockedAuthor = document.getElementById("wrDockedAuthor");
  const wrDockedStat = document.getElementById("wrDockedStat");
  const wrDockedTocBtn = document.getElementById("wrDockedTocBtn");
  const wrScrollCanvas = document.getElementById("wrScrollCanvas");
  const wrChapterKicker = document.getElementById("wrChapterKicker");
  const wrChapterHeading = document.getElementById("wrChapterHeading");
  const wrProseBody = document.getElementById("wrProseBody");
  const brPrevSpreadBtn = document.getElementById("brPrevSpreadBtn");
  const brNextSpreadBtn = document.getElementById("brNextSpreadBtn");
  const brPageReadout = document.getElementById("brPageReadout");
  const wrRailTocBtn = document.getElementById("wrRailTocBtn");
  const wrFontSizeLbl = document.getElementById("wrFontSizeLbl");
  const wrLayoutToggleBtn = document.getElementById("wrLayoutToggleBtn");
  const wrLayoutLbl = document.getElementById("wrLayoutLbl");
  const brNoteJumpBtn = document.getElementById("brNoteJumpBtn");
  const wrScrollTopBtn = document.getElementById("wrScrollTopBtn");
  const wrTocDrawer = document.getElementById("wrTocDrawer");
  const wrTocTitle = document.getElementById("wrTocTitle");
  const wrTocCloseBtn = document.getElementById("wrTocCloseBtn");
  const wrTocList = document.getElementById("wrTocList");
  const wrNotesDrawer = document.getElementById("wrNotesDrawer");
  const wrNotesTitle = document.getElementById("wrNotesTitle");
  const wrNotesCloseBtn = document.getElementById("wrNotesCloseBtn");
  const wrNotesTextarea = document.getElementById("wrNotesTextarea");
  const wrSaveNoteBtn = document.getElementById("wrSaveNoteBtn");
  const wrClearTxtBtn = document.getElementById("wrClearTxtBtn");
  const wrDrawerScrim = document.getElementById("wrDrawerScrim");

  // 360° 3D Canon Prima Mini Camera, Dynamic Code Wave, Iris Transition & WebGL 3D Sculptural Lily DOM
  const asciiCameraTrigger = document.getElementById("asciiCameraTrigger");
  const camera3dCanvas = document.getElementById("camera3dCanvas");
  const asciiCameraCanvas = document.getElementById("asciiCameraCanvas");
  const camBlueLensDot = document.getElementById("camBlueLensDot");
  const camFxToggleBtn = document.getElementById("camFxToggleBtn");
  const camEnterLilyBtn = document.getElementById("camEnterLilyBtn");
  const irisPortal = document.getElementById("irisPortal");
  const flowerView = document.getElementById("flowerView");
  const flowerStage = document.getElementById("flowerStage");
  const lilyCanvas = document.getElementById("lilyCanvas");
  const flowerBackHomeBtn = document.getElementById("flowerBackHomeBtn");
  const flowerAudioBtn = document.getElementById("flowerAudioBtn");
  const flowerAudioLabel = document.getElementById("flowerAudioLabel");
  const flowerActiveNum = document.getElementById("flowerActiveNum");
  const flowerActiveTitle = document.getElementById("flowerActiveTitle");
  const flowerActiveSub = document.getElementById("flowerActiveSub");
  const flowerStepBtn = document.getElementById("flowerStepBtn");
  const flowerIndexList = document.getElementById("flowerIndexList");

  // Flower Photo Spotlight DOM
  const flowerSpotlight = document.getElementById("flowerSpotlight");
  const spotlightCounter = document.getElementById("spotlightCounter");
  const spotlightOpenAlbumBtn = document.getElementById("spotlightOpenAlbumBtn");
  const spotlightBackBtn = document.getElementById("spotlightBackBtn");
  const spotlightPrevBtn = document.getElementById("spotlightPrevBtn");
  const spotlightNextBtn = document.getElementById("spotlightNextBtn");
  const spotlightPrevThumb = document.getElementById("spotlightPrevThumb");
  const spotlightNextThumb = document.getElementById("spotlightNextThumb");
  const spotlightMainImg = document.getElementById("spotlightMainImg");
  const spotlightKicker = document.getElementById("spotlightKicker");
  const spotlightTitle = document.getElementById("spotlightTitle");
  const spotlightMetaLine = document.getElementById("spotlightMetaLine");
  const spotlightMetaSub = document.getElementById("spotlightMetaSub");

  // Detail View DOM
  const backGalleryBtn = document.getElementById("backGalleryBtn");
  const closeProjectBtn = document.getElementById("closeProjectBtn");
  const detailPrevBtn = document.getElementById("detailPrevBtn");
  const detailNextBtn = document.getElementById("detailNextBtn");
  const detailTopCounter = document.getElementById("detailTopCounter");

  const albumHeroBanner = document.querySelector(".album-hero-banner");
  const detailKicker = document.getElementById("detailKicker");
  const detailTitleEn = document.getElementById("detailTitleEn");
  const detailTitleCn = document.getElementById("detailTitleCn");
  const detailLocation = document.getElementById("detailLocation");
  const detailTime = document.getElementById("detailTime");
  const detailArchiveMeta = document.getElementById("detailArchiveMeta");
  const heroArtCol = document.getElementById("heroArtCol");
  const heroArtImg = document.getElementById("heroArtImg");

  const albumPlayerCard = document.getElementById("albumPlayerCard");
  const playerStatusDot = document.getElementById("playerStatusDot");
  const albumCoverVideo = document.getElementById("albumCoverVideo");
  const albumCoverImg = document.getElementById("albumCoverImg");
  const albumTrackTitle = document.getElementById("albumTrackTitle");
  const albumTrackArtist = document.getElementById("albumTrackArtist");
  const albumPlayBtn = document.getElementById("albumPlayBtn");
  const albumPlayIcon = document.getElementById("albumPlayIcon");
  const albumSeekBar = document.getElementById("albumSeekBar");
  const albumCurrentTime = document.getElementById("albumCurrentTime");
  const albumDurationTime = document.getElementById("albumDurationTime");

  const subalbumsSection = document.getElementById("subalbumsSection");
  const subalbumsGrid = document.getElementById("subalbumsGrid");
  const subalbumAllBtn = document.getElementById("subalbumAllBtn");
  const photobookWall = document.getElementById("photobookWall");

  // Diary & Guestbook DOM
  const diaryScopePill = document.getElementById("diaryScopePill");
  const diarySaveIndicator = document.getElementById("diarySaveIndicator");
  const toggleEmojiDrawerBtn = document.getElementById("toggleEmojiDrawerBtn");
  const toggleStickerDrawerBtn = document.getElementById("toggleStickerDrawerBtn");
  const diaryPolaroidInput = document.getElementById("diaryPolaroidInput");
  const emojiDrawer = document.getElementById("emojiDrawer");
  const emojiCategoryTabs = document.getElementById("emojiCategoryTabs");
  const emojiDrawerBody = document.getElementById("emojiDrawerBody");
  const stickerDrawer = document.getElementById("stickerDrawer");
  const stickerDrawerLabel = document.getElementById("stickerDrawerLabel");
  const stickerDrawerGrid = document.getElementById("stickerDrawerGrid");
  const resetStickersBtn = document.getElementById("resetStickersBtn");
  const stickerEditBar = document.getElementById("stickerEditBar");
  const stRotL = document.getElementById("stRotL");
  const stRotR = document.getElementById("stRotR");
  const stSmall = document.getElementById("stSmall");
  const stBig = document.getElementById("stBig");
  const stTop = document.getElementById("stTop");
  const stDel = document.getElementById("stDel");
  const diarySheet = document.getElementById("diarySheet");
  const diaryTextarea = document.getElementById("diaryTextarea");
  const diaryStickerLayer = document.getElementById("diaryStickerLayer");

  const guestbookScopePill = document.getElementById("guestbookScopePill");
  const guestbookCountBadge = document.getElementById("guestbookCountBadge");
  const guestbookForm = document.getElementById("guestbookForm");
  const gbAuthor = document.getElementById("gbAuthor");
  const gbRole = document.getElementById("gbRole");
  const gbMessage = document.getElementById("gbMessage");
  const toggleGbEmojiBtn = document.getElementById("toggleGbEmojiBtn");
  const gbEmojiPopover = document.getElementById("gbEmojiPopover");
  const guestbookList = document.getElementById("guestbookList");

  // Shelf & Profile Modals
  const openAddAlbumBtn = document.getElementById("openAddAlbumBtn");
  const addAlbumModal = document.getElementById("addAlbumModal");
  const addAlbumForm = document.getElementById("addAlbumForm");
  const viewAlbumModal = document.getElementById("viewAlbumModal");
  const viewAlbumArt = document.getElementById("viewAlbumArt");
  const viewAlbumTitle = document.getElementById("viewAlbumTitle");
  const viewAlbumArtist = document.getElementById("viewAlbumArtist");
  const viewAlbumTrack = document.getElementById("viewAlbumTrack");
  const viewAlbumNote = document.getElementById("viewAlbumNote");
  const deleteShelfAlbumBtn = document.getElementById("deleteShelfAlbumBtn");
  const modalPlayAlbumBtn = document.getElementById("modalPlayAlbumBtn");

  const openAddBookBtn = document.getElementById("openAddBookBtn");
  const addBookModal = document.getElementById("addBookModal");
  const addBookForm = document.getElementById("addBookForm");
  const viewBookModal = document.getElementById("viewBookModal");
  const viewBookStatus = document.getElementById("viewBookStatus");
  const viewBookArt = document.getElementById("viewBookArt");
  const viewBookTitle = document.getElementById("viewBookTitle");
  const viewBookAuthor = document.getElementById("viewBookAuthor");
  const viewBookNote = document.getElementById("viewBookNote");
  const deleteShelfBookBtn = document.getElementById("deleteShelfBookBtn");

  const profileModal = document.getElementById("profileModal");
  const openProfileBtn = document.getElementById("openProfileBtn");
  const profileForm = document.getElementById("profileForm");
  const resetProfileBtn = document.getElementById("resetProfileBtn");
  const copyEmailBtn = document.getElementById("copyEmailBtn");

  const photoLightbox = document.getElementById("photoLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCap = document.getElementById("lightboxCap");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  const toastEl = document.getElementById("toast");

  // Utilities
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2200);
  }

  function escapeHtml(str) {
    return String(str ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  function loadStore(key, fallback = {}) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch { return fallback; }
  }
  function saveStore(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch { showToast("本地存储空间接近上限"); }
  }

  function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return "00:00";
    return `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;
  }

  function compressFileToDataUrl(file, maxSide = 560) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = reject;
      reader.onload = () => {
        const img = new Image();
        img.onerror = reject;
        img.onload = () => {
          const ratio = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
          const c = document.createElement("canvas");
          c.width = Math.round(img.naturalWidth * ratio);
          c.height = Math.round(img.naturalHeight * ratio);
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          resolve(c.toDataURL("image/jpeg", 0.85));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  // Generic Modal Close Handlers
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.dataset.closeModal);
      if (target) target.hidden = true;
    });
  });
  [addAlbumModal, viewAlbumModal, addBookModal, viewBookModal, profileModal, lrcModal].forEach((m) => {
    m.addEventListener("click", (e) => { if (e.target === m) m.hidden = true; });
  });

  // ------------------------------------------------------------------------
  // 5. PART 2A — 3D SPINNING RADIAL ALBUM WALL (Real Covers + Click to Play Song)
  // ------------------------------------------------------------------------
  function getShelfAlbums() {
    const saved = loadStore(SHELF_ALBUMS_KEY, null);
    if (!Array.isArray(saved) || !saved.length) return DEFAULT_SHELF_ALBUMS.map((x) => ({ ...x }));

    // Smartly backfill official covers & audio tracks for default va-1..va-4 if previously saved without them
    const defaultsById = Object.fromEntries(DEFAULT_SHELF_ALBUMS.map((d) => [d.id, d]));
    let changed = false;
    const merged = saved.map((al) => {
      const def = defaultsById[al.id];
      if (!def) return al;
      const next = { ...al };
      if (!next.cover || next.cover === "assets/albums/korea/concert-01-red.jpg") { next.cover = def.cover; changed = true; }
      if (!next.audioSrc) {
        next.audioSrc = def.audioSrc;
        next.trackTitle = def.trackTitle;
        next.startSec = def.startSec;
        next.endSec = def.endSec;
        changed = true;
      }
      return next;
    });
    if (changed) saveStore(SHELF_ALBUMS_KEY, merged);
    return merged;
  }

  function renderAlbumWheel() {
    const list = getShelfAlbums();
    wheelPivot.innerHTML = "";
    const count = list.length;
    wheelItemCount = count;
    const cardSize = count >= 14 ? 92 : (count >= 8 ? 104 : 132);
    const gap = count >= 14 ? 14 : 16;
    const radius = count >= 8
      ? Math.round((count * (cardSize + gap)) / (2 * Math.PI))
      : clamp(128 + Math.max(0, count - 4) * 20, 128, 210);
    wheelPivot.style.setProperty("--card-sz", `${cardSize}px`);
    const albumCountBadge = document.getElementById("albumCountBadge");
    if (albumCountBadge) albumCountBadge.textContent = `${String(count).padStart(2, "0")} ALBUMS · DRAG OR SCROLL · CLICK COVER TO PLAY`;

    list.forEach((al, idx) => {
      const angle = (360 / count) * idx;
      const card = document.createElement("button");
      card.type = "button";
      card.className = "wheel-card";
      card.dataset.albumId = al.id;
      card.style.transform = `rotateY(${angle}deg) translateZ(${radius}px)`;
      card.title = `${al.title} — ${al.artist}（点击播放 ${al.trackTitle || "歌曲"}）`;

      const coverHtml = al.cover
        ? `<img src="${al.cover}" alt="${escapeHtml(al.title)}" draggable="false" />`
        : `<span class="wheel-card-typo" style="--cover-color:${al.color || "#222"}">${escapeHtml(al.title)}</span>`;

      card.innerHTML = `
        ${coverHtml}
        <span class="wheel-playing-dot" aria-hidden="true">${al.id === activeShelfTrackId && !shelfAudio.paused ? "❚❚" : "▶"}</span>
        <span class="wheel-card-overlay">
          <strong>${escapeHtml(al.title)}</strong>
          <span>${escapeHtml(al.trackTitle || al.artist)}</span>
        </span>
      `;

      card.addEventListener("click", (e) => {
        if (wheelDragMoved > 6) { e.preventDefault(); return; }
        const desiredAngle = -angle;
        const delta = ((((desiredAngle - targetRotY) % 360) + 540) % 360) - 180;
        targetRotY += delta;
        playShelfAlbum(al);
      });

      wheelPivot.appendChild(card);
    });

    syncShelfPlayerUI();
  }

  // Smooth 3D Wheel Animation Loop
  function animateWheel() {
    if (!homeView.hidden && !wheelDragging && !wheelHovering) {
      targetRotY -= 0.13;
    }
    wheelRotY += (targetRotY - wheelRotY) * 0.085;
    wheelRotX += (targetRotX - wheelRotX) * 0.085;
    const zPush = wheelItemCount >= 14 ? -150 : (wheelItemCount >= 8 ? -95 : -20);
    wheelPivot.style.transform = `translateZ(${zPush}px) rotateX(${wheelRotX.toFixed(2)}deg) rotateY(${wheelRotY.toFixed(2)}deg)`;
    requestAnimationFrame(animateWheel);
  }
  requestAnimationFrame(animateWheel);

  wheelViewport.addEventListener("pointerenter", () => { wheelHovering = true; });
  wheelViewport.addEventListener("pointerleave", () => { wheelHovering = false; });
  wheelViewport.addEventListener("wheel", (e) => {
    e.preventDefault();
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    targetRotY -= delta * 0.14;
  }, { passive: false });

  wheelViewport.addEventListener("pointerdown", (e) => {
    if (e.target && e.target.closest("#openLrcModalBtn")) return;
    wheelDragging = true;
    wheelDragMoved = 0;
    wheelDragStartX = e.clientX;
    wheelDragStartY = e.clientY;
  });

  window.addEventListener("pointermove", (e) => {
    if (!wheelDragging) return;
    const dx = e.clientX - wheelDragStartX;
    const dy = e.clientY - wheelDragStartY;
    wheelDragMoved += Math.abs(dx) + Math.abs(dy);
    wheelDragStartX = e.clientX;
    wheelDragStartY = e.clientY;
    targetRotY += dx * 0.42;
    targetRotX = clamp(targetRotX - dy * 0.22, -26, 20);
  });

  window.addEventListener("pointerup", () => { wheelDragging = false; });

  wheelPrevBtn.addEventListener("click", () => {
    const step = 360 / Math.max(1, getShelfAlbums().length);
    targetRotY += step;
  });
  wheelNextBtn.addEventListener("click", () => {
    const step = 360 / Math.max(1, getShelfAlbums().length);
    targetRotY -= step;
  });
  wheelResetBtn.addEventListener("click", () => {
    targetRotY = -18;
    targetRotX = -7;
  });

  // Shelf Album Audio Engine + Cover-Tinted Floating Synced Lyrics Engine
  shelfAudio.volume = 0.72;
  let activeLyricLines = []; // [{ t: sec, text: str }]
  let activeLyricPlain = []; // fallback untimed lines
  let lastRenderedLyricIdx = -2;
  let lyricFetchSeq = 0;

  function hexToRgba(hex, alpha = 0.34) {
    const clean = String(hex || "#ffffff").replace("#", "");
    const full = clean.length === 3 ? clean.split("").map((c) => c + c).join("") : clean;
    const num = parseInt(full, 16);
    if (Number.isNaN(num)) return `rgba(255, 255, 255, ${alpha})`;
    return `rgba(${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}, ${alpha})`;
  }

  function applyLyricAccentColor(hex) {
    const color = hex || "#1A1A1F";
    const glow = hexToRgba(color, 0.22);
    lyricFloatDock.style.setProperty("--lyric-accent", color);
    lyricFloatDock.style.setProperty("--lyric-glow", glow);
    shelfPlayerBar.style.setProperty("--lyric-accent", color);
  }

  function resolveAlbumAccentColor(al) {
    if (!al) return "#1A1A1F";
    if (ALBUM_COVER_PALETTE[al.id]) return ALBUM_COVER_PALETTE[al.id];
    // For custom uploaded albums, sample uploaded DataURL cover and ensure deep crisp contrast on #FFFFFF!
    if (al.cover && al.cover.startsWith("data:image")) {
      const img = new Image();
      img.onload = () => {
        try {
          const c = document.createElement("canvas");
          c.width = 20; c.height = 20;
          const ctx = c.getContext("2d");
          ctx.drawImage(img, 0, 0, 20, 20);
          const data = ctx.getImageData(0, 0, 20, 20).data;
          let bestR = 26, bestG = 32, bestB = 48, bestScore = -1;
          for (let i = 0; i < data.length; i += 4) {
            const r = data[i], g = data[i + 1], b = data[i + 2];
            const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
            const sat = mx ? (mx - mn) / mx : 0;
            const lum = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
            const score = sat * 1.45 + (lum > 0.16 && lum < 0.78 ? 0.6 : 0);
            if (score > bestScore) { bestScore = score; bestR = r; bestG = g; bestB = b; }
          }
          // Deepen bright hues so lyrics stay crisp and legible on pure white #FFFFFF
          const lum = (bestR * 0.299 + bestG * 0.587 + bestB * 0.114) / 255;
          const scale = lum > 0.52 ? (0.48 / lum) : 1;
          const toInk = (v) => clamp(Math.round(v * scale), 12, 215);
          const hex = "#" + [toInk(bestR), toInk(bestG), toInk(bestB)].map((v) => v.toString(16).padStart(2, "0")).join("");
          if (activeShelfTrackId === al.id) applyLyricAccentColor(hex);
        } catch {}
      };
      img.src = al.cover;
    }
    return al.color || "#1A1A1F";
  }

  function parseLrcText(raw) {
    if (!raw || typeof raw !== "string") return [];
    const out = [];
    const lines = raw.split(/\r?\n/);
    const tagRe = /\[(\d{1,2}):(\d{2})(?:\.(\d{1,3}))?\]/g;
    for (const line of lines) {
      const times = [];
      let m;
      tagRe.lastIndex = 0;
      while ((m = tagRe.exec(line)) !== null) {
        const min = parseInt(m[1], 10);
        const sec = parseInt(m[2], 10);
        const msStr = m[3] || "0";
        const frac = parseInt(msStr, 10) / Math.pow(10, msStr.length);
        times.push(min * 60 + sec + frac);
      }
      const text = line.replace(tagRe, "").trim();
      if (times.length && text) {
        times.forEach((t) => out.push({ t, text }));
      }
    }
    out.sort((a, b) => a.t - b.t);
    return out;
  }

  function setLyricDisplay(curText, nextText, animate = false) {
    lyricCurrentLine.textContent = curText;
    lyricNextLine.textContent = nextText || "";
    if (animate) {
      lyricCurrentLine.classList.remove("is-swap");
      void lyricCurrentLine.offsetWidth;
      lyricCurrentLine.classList.add("is-swap");
    }
  }

  function syncLyricToTime(sec) {
    const al = getShelfAlbums().find((x) => x.id === activeShelfTrackId);
    if (activeLyricLines.length) {
      let idx = -1;
      for (let i = 0; i < activeLyricLines.length; i++) {
        if (activeLyricLines[i].t <= sec + 0.18) idx = i;
        else break;
      }
      if (idx === lastRenderedLyricIdx) return;
      lastRenderedLyricIdx = idx;
      if (idx < 0) {
        setLyricDisplay(al ? `${al.trackTitle || al.title} — ${al.artist}` : "♪", activeLyricLines[0].text, true);
      } else {
        const cur = activeLyricLines[idx].text;
        const nxt = activeLyricLines[idx + 1] ? activeLyricLines[idx + 1].text : "✦";
        setLyricDisplay(cur, nxt, true);
      }
    } else if (activeLyricPlain.length && shelfAudio.duration > 1) {
      // Smooth proportional fallback if only untimed plain lyrics exist
      const ratio = clamp(sec / shelfAudio.duration, 0, 0.999);
      const idx = Math.floor(ratio * activeLyricPlain.length);
      if (idx === lastRenderedLyricIdx) return;
      lastRenderedLyricIdx = idx;
      setLyricDisplay(activeLyricPlain[idx], activeLyricPlain[idx + 1] || "✦", true);
    }
  }

  async function loadLyricsForAlbum(al) {
    if (!al) return;
    const seq = ++lyricFetchSeq;
    activeLyricLines = [];
    activeLyricPlain = [];
    lastRenderedLyricIdx = -2;

    // 1. Check user's custom LRC override first
    const customMap = loadStore(LRC_CUSTOM_KEY);
    if (customMap[al.id]) {
      activeLyricLines = parseLrcText(customMap[al.id]);
      if (!activeLyricLines.length) activeLyricPlain = customMap[al.id].split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
      syncLyricToTime(shelfAudio.currentTime || 0);
      return;
    }

    // 2. Check cached LRCLIB result
    const cacheMap = loadStore(LRC_CACHE_KEY);
    const cached = cacheMap[al.id];
    if (cached && (cached.synced || cached.plain)) {
      if (cached.synced) activeLyricLines = parseLrcText(cached.synced);
      else if (cached.plain) activeLyricPlain = cached.plain.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
      syncLyricToTime(shelfAudio.currentTime || 0);
      return;
    }

    // 3. Live fetch synced LRC from LRCLIB (CORS-enabled free API)
    setLyricDisplay(`${al.trackTitle || al.title} · ${al.artist}`, "正在匹配实时同步歌词...", false);
    const cleanTrack = String(al.trackTitle || al.title).replace(/\s*\(feat\.[^)]*\)/gi, "").trim();
    const cleanArtist = String(al.artist || "").trim();

    try {
      let hit = null;
      const getUrl = `https://lrclib.net/api/get?artist_name=${encodeURIComponent(cleanArtist)}&track_name=${encodeURIComponent(cleanTrack)}&album_name=${encodeURIComponent(al.title || "")}`;
      const res1 = await fetch(getUrl);
      if (res1.ok) {
        const d1 = await res1.json();
        if (d1 && (d1.syncedLyrics || d1.plainLyrics)) hit = d1;
      }
      if (!hit) {
        const searchUrl = `https://lrclib.net/api/search?q=${encodeURIComponent(`${cleanArtist} ${cleanTrack}`)}`;
        const res2 = await fetch(searchUrl);
        if (res2.ok) {
          const arr = await res2.json();
          if (Array.isArray(arr) && arr.length) {
            hit = arr.find((x) => x.syncedLyrics) || arr.find((x) => x.plainLyrics) || null;
          }
        }
      }
      if (seq !== lyricFetchSeq) return; // track switched while fetching
      if (hit) {
        const nextCache = loadStore(LRC_CACHE_KEY);
        nextCache[al.id] = { synced: hit.syncedLyrics || "", plain: hit.plainLyrics || "" };
        saveStore(LRC_CACHE_KEY, nextCache);
        if (hit.syncedLyrics) activeLyricLines = parseLrcText(hit.syncedLyrics);
        else if (hit.plainLyrics) activeLyricPlain = hit.plainLyrics.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
        syncLyricToTime(shelfAudio.currentTime || 0);
      } else {
        setLyricDisplay(`${al.trackTitle || al.title} — ${al.artist}`, "暂未收录在线歌词 · 点右侧 LRC 可手动贴入", false);
      }
    } catch {
      if (seq !== lyricFetchSeq) return;
      setLyricDisplay(`${al.trackTitle || al.title} — ${al.artist}`, "离线模式 · 点右侧 LRC 可导入本地歌词", false);
    }
  }

  function loadShelfPlayerDisplay(al) {
    if (!al) return;
    activeShelfTrackId = al.id;
    shelfTrackBounds = { start: al.startSec || 0, end: al.endSec || 0 };
    spTrackTitle.textContent = al.trackTitle || al.title;
    spArtist.textContent = `${al.artist} · ${al.title}`;
    spThumb.innerHTML = al.cover
      ? `<img src="${al.cover}" alt="${escapeHtml(al.title)}" />`
      : `<span>${escapeHtml(al.title.slice(0, 4))}</span>`;
    applyLyricAccentColor(resolveAlbumAccentColor(al));
    loadLyricsForAlbum(al);
  }

  function syncShelfPlayerUI() {
    const playing = !shelfAudio.paused;
    shelfPlayerBar.classList.toggle("is-playing", playing);
    lyricFloatDock.classList.toggle("is-playing", playing);
    spPlayIcon.textContent = playing ? "❚❚" : "▶";
    spStatePill.textContent = playing ? "PLAYING" : "STANDBY";

    wheelPivot.querySelectorAll(".wheel-card").forEach((card) => {
      const isThisPlaying = playing && card.dataset.albumId === activeShelfTrackId;
      card.classList.toggle("is-playing", isThisPlaying);
      const dot = card.querySelector(".wheel-playing-dot");
      if (dot) dot.textContent = isThisPlaying ? "❚❚" : "▶";
    });
  }

  // Custom LRC Editor Modal Handlers
  openLrcModalBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!isOwnerMode) return;
    const al = getShelfAlbums().find((x) => x.id === activeShelfTrackId);
    if (!al) return;
    lrcModalTrackLabel.textContent = `${al.trackTitle || al.title} — ${al.artist}`;
    const customMap = loadStore(LRC_CUSTOM_KEY);
    const cacheMap = loadStore(LRC_CACHE_KEY);
    lrcTextarea.value = customMap[al.id] || (cacheMap[al.id] && (cacheMap[al.id].synced || cacheMap[al.id].plain)) || "";
    lrcFileInput.value = "";
    lrcModal.hidden = false;
  });

  lrcFileInput.addEventListener("change", (e) => {
    const f = e.target.files && e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = () => { lrcTextarea.value = String(reader.result || ""); };
    reader.readAsText(f, "utf-8");
  });

  lrcForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const al = getShelfAlbums().find((x) => x.id === activeShelfTrackId);
    if (!al) return;
    const text = lrcTextarea.value.trim();
    const customMap = loadStore(LRC_CUSTOM_KEY);
    if (text) customMap[al.id] = text;
    else delete customMap[al.id];
    saveStore(LRC_CUSTOM_KEY, customMap);
    lrcModal.hidden = true;
    loadLyricsForAlbum(al);
    showToast("歌词已保存并同步");
  });

  resetLrcBtn.addEventListener("click", () => {
    const al = getShelfAlbums().find((x) => x.id === activeShelfTrackId);
    if (!al) return;
    const customMap = loadStore(LRC_CUSTOM_KEY);
    const cacheMap = loadStore(LRC_CACHE_KEY);
    delete customMap[al.id];
    delete cacheMap[al.id];
    saveStore(LRC_CUSTOM_KEY, customMap);
    saveStore(LRC_CACHE_KEY, cacheMap);
    lrcModal.hidden = true;
    loadLyricsForAlbum(al);
    showToast("正在重新匹配在线同步歌词...");
  });

  function pauseShelfTrack(autoResumeBgm = false) {
    shelfAudio.pause();
    syncShelfPlayerUI();
    if (autoResumeBgm) resumeTimelessIfAllowed();
  }

  async function playShelfAlbum(al) {
    if (!al) return;
    const isSame = activeShelfTrackId === al.id;
    if (isSame && !shelfAudio.paused) {
      pauseShelfTrack(true);
      return;
    }

    loadShelfPlayerDisplay(al);
    if (!al.audioSrc) {
      syncShelfPlayerUI();
      showToast(`《${al.title}》尚未绑定音频，可点击添加时上传歌曲`);
      return;
    }

    if (!bgmAudio.paused) bgmAudio.pause();
    if (!albumAudio.paused) pauseAlbumTrack(false);

    if (shelfAudio.getAttribute("src") !== al.audioSrc) {
      shelfAudio.src = al.audioSrc;
      shelfAudio.load();
    }
    const { start, end } = shelfTrackBounds;
    if (shelfAudio.currentTime < start || (end > 0 && shelfAudio.currentTime >= end - 0.5)) {
      try { shelfAudio.currentTime = start; } catch {}
    }
    try {
      await shelfAudio.play();
      syncShelfPlayerUI();
      showToast(`正在播放：${al.trackTitle || al.title}`);
    } catch {
      showToast("音频加载中，请再点一次封面播放");
    }
  }

  spPlayBtn.addEventListener("click", () => {
    const list = getShelfAlbums();
    const cur = list.find((x) => x.id === activeShelfTrackId) || list[0];
    playShelfAlbum(cur);
  });

  shelfAudio.addEventListener("timeupdate", () => {
    const start = shelfTrackBounds.start || 0;
    const end = shelfTrackBounds.end > 0 ? shelfTrackBounds.end : (shelfAudio.duration || 1);
    const total = Math.max(1, end - start);
    if (shelfAudio.currentTime >= end && end > 0) {
      shelfAudio.pause();
      shelfAudio.currentTime = start;
      syncShelfPlayerUI();
      resumeTimelessIfAllowed();
      return;
    }
    const elapsed = Math.max(0, shelfAudio.currentTime - start);
    spTime.textContent = formatTime(elapsed);
    spSeekBar.value = String(Math.min(100, (elapsed / total) * 100));
    syncLyricToTime(shelfAudio.currentTime);
  });

  shelfAudio.addEventListener("ended", () => {
    spSeekBar.value = "0";
    spTime.textContent = "00:00";
    syncShelfPlayerUI();
    resumeTimelessIfAllowed();
  });

  shelfAudio.addEventListener("play", syncShelfPlayerUI);
  shelfAudio.addEventListener("pause", syncShelfPlayerUI);

  spSeekBar.addEventListener("input", () => {
    const start = shelfTrackBounds.start || 0;
    const end = shelfTrackBounds.end > 0 ? shelfTrackBounds.end : (shelfAudio.duration || 1);
    shelfAudio.currentTime = start + (Number(spSeekBar.value) / 100) * Math.max(1, end - start);
    syncLyricToTime(shelfAudio.currentTime);
  });

  function openShelfAlbumModal(al) {
    if (!al) return;
    viewingShelfAlbumId = al.id;
    viewAlbumTitle.textContent = al.title;
    viewAlbumArtist.textContent = `${al.artist}${al.year ? " · " + al.year : ""}`;
    viewAlbumTrack.textContent = al.trackTitle ? `TRACK · ${al.trackTitle}` : "";
    viewAlbumNote.textContent = al.note || "暂无乐评。";
    viewAlbumArt.style.background = al.color || "#181818";
    viewAlbumArt.innerHTML = al.cover ? `<img src="${al.cover}" alt="${escapeHtml(al.title)}" />` : `<span>${escapeHtml(al.title)}</span>`;
    viewAlbumModal.hidden = false;
  }

  spNoteBtn.addEventListener("click", () => {
    const list = getShelfAlbums();
    openShelfAlbumModal(list.find((x) => x.id === activeShelfTrackId) || list[0]);
  });

  modalPlayAlbumBtn.addEventListener("click", () => {
    const al = getShelfAlbums().find((x) => x.id === viewingShelfAlbumId);
    viewAlbumModal.hidden = true;
    if (al) playShelfAlbum(al);
  });

  openAddAlbumBtn.addEventListener("click", () => {
    if (!isOwnerMode) return;
    addAlbumForm.reset();
    addAlbumModal.hidden = false;
  });

  addAlbumForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(addAlbumForm);
    let coverUrl = "";
    const coverFile = fd.get("coverFile");
    if (coverFile && coverFile.size > 0) {
      try { coverUrl = await compressFileToDataUrl(coverFile, 520); } catch {}
    }
    let audioUrl = "";
    const audioFile = fd.get("audioFile");
    if (audioFile && audioFile.size > 0) {
      audioUrl = URL.createObjectURL(audioFile);
    }
    const newAl = {
      id: `va-${Date.now()}`,
      title: String(fd.get("title") || "").trim(),
      artist: String(fd.get("artist") || "").trim(),
      year: String(fd.get("year") || "").trim(),
      trackTitle: String(fd.get("trackTitle") || "").trim() || String(fd.get("title") || "").trim(),
      audioSrc: audioUrl,
      startSec: 0,
      endSec: 0,
      color: "#1B2536",
      cover: coverUrl,
      note: String(fd.get("note") || "").trim(),
    };
    const list = getShelfAlbums();
    list.unshift(newAl);
    saveStore(SHELF_ALBUMS_KEY, list);
    renderAlbumWheel();
    loadShelfPlayerDisplay(newAl);
    addAlbumModal.hidden = true;
    showToast("已将新专辑加入 3D 专辑墙");
  });

  deleteShelfAlbumBtn.addEventListener("click", () => {
    if (!isOwnerMode || !viewingShelfAlbumId) return;
    const next = getShelfAlbums().filter((x) => x.id !== viewingShelfAlbumId);
    if (!next.length) { showToast("专辑墙至少保留一张专辑"); return; }
    saveStore(SHELF_ALBUMS_KEY, next);
    if (activeShelfTrackId === viewingShelfAlbumId) {
      pauseShelfTrack();
      loadShelfPlayerDisplay(next[0]);
    }
    renderAlbumWheel();
    viewAlbumModal.hidden = true;
    showToast("已从专辑墙移除");
  });

  // ------------------------------------------------------------------------
  // 6. PART 2B — 29-BOOK ARCHIVE BOOKSHELF + SPACIOUS WEREAD-STYLE PURE-WHITE READER
  // ------------------------------------------------------------------------
  function getShelfBooks() {
    const saved = loadStore(SHELF_BOOKS_KEY, null);
    return Array.isArray(saved) && saved.length ? saved : DEFAULT_SHELF_BOOKS;
  }

  let activeReaderBook = null;
  let activeChapters = [];
  let activeChapterIdx = 0;
  let readerFontSize = 18.5;
  let readerTwoCol = false;
  let readerOpenState = false;
  let bookPortalBusy = false;
  let coverAutoDockTimer = null;
  let coverHovering = false;
  const loadedBookScriptPromises = {};

  // Zero-CORS Lazy Loader for Per-Book Chapter Modules (assets/books/texts/<slug>.js)
  function loadBookTextModule(slug) {
    if (!slug) return Promise.resolve(null);
    if (window.__BOOK_TEXTS && window.__BOOK_TEXTS[slug]) {
      return Promise.resolve(window.__BOOK_TEXTS[slug]);
    }
    if (loadedBookScriptPromises[slug]) return loadedBookScriptPromises[slug];

    loadedBookScriptPromises[slug] = new Promise((resolve) => {
      const sc = document.createElement("script");
      sc.src = `assets/books/texts/${encodeURIComponent(slug)}.js`;
      sc.onload = () => resolve((window.__BOOK_TEXTS && window.__BOOK_TEXTS[slug]) || null);
      sc.onerror = () => resolve(null);
      document.body.appendChild(sc);
    });
    return loadedBookScriptPromises[slug];
  }

  function splitTxtIntoChapters(rawText, fallbackTitle) {
    const clean = String(rawText || "").replace(/\r\n/g, "\n").trim();
    if (!clean) return [];
    const lines = clean.split(/\n+/).map((l) => l.trim()).filter(Boolean);
    const chRe = /^(第[一二三四五六七八九十百零\d]+[章回节部卷篇].*|Chapter\s+\d+.*|序言?|楔子|尾声|后记)$/i;
    const chapters = [];
    let curTitle = fallbackTitle || "正文";
    let curParas = [];
    let curChars = 0;

    for (const line of lines) {
      if (line.length <= 34 && chRe.test(line)) {
        if (curParas.length) {
          chapters.push({ title: curTitle, paras: curParas });
          curParas = [];
          curChars = 0;
        }
        curTitle = line;
      } else {
        curParas.push(line);
        curChars += line.length;
        // If no explicit chapter markers exist, split neatly every ~4500 chars
        if (chapters.length === 0 && curChars > 5500 && curTitle === (fallbackTitle || "正文")) {
          chapters.push({ title: `第 ${chapters.length + 1} 节`, paras: curParas });
          curParas = [];
          curChars = 0;
          curTitle = `第 ${chapters.length + 1} 节`;
        } else if (curTitle.startsWith("第 ") && curTitle.endsWith(" 节") && curChars > 5000) {
          chapters.push({ title: curTitle, paras: curParas });
          curParas = [];
          curChars = 0;
          curTitle = `第 ${chapters.length + 1} 节`;
        }
      }
    }
    if (curParas.length) chapters.push({ title: curTitle, paras: curParas });
    return chapters;
  }

  // Front-Cover-Only Magnetic Parallax Spotlight (Glides & Shrinks to Top-Left Corner!)
  if (book3dScene && book3dObj) {
    book3dScene.addEventListener("pointerenter", () => {
      coverHovering = true;
      clearTimeout(coverAutoDockTimer);
    });
    book3dScene.addEventListener("pointermove", (e) => {
      if (!readerOpenState || !bookReaderOverlay.classList.contains("mode-3d")) return;
      const rect = book3dScene.getBoundingClientRect();
      const nx = clamp((e.clientX - rect.left) / rect.width, 0, 1);
      const ny = clamp((e.clientY - rect.top) / rect.height, 0, 1);
      const ry = (nx - 0.5) * 18;
      const rx = (0.5 - ny) * 14;
      book3dObj.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
      if (bookCoverSheen) {
        bookCoverSheen.style.setProperty("--sheen-x", `${(nx * 100).toFixed(1)}%`);
        bookCoverSheen.style.setProperty("--sheen-y", `${(ny * 100).toFixed(1)}%`);
      }
    });
    book3dScene.addEventListener("pointerleave", () => {
      coverHovering = false;
      book3dObj.style.transform = "rotateX(0deg) rotateY(0deg)";
    });
    book3dScene.addEventListener("click", () => dockCoverAndRead());
  }

  function closeBookDrawers() {
    if (wrTocDrawer) wrTocDrawer.hidden = true;
    if (wrNotesDrawer) wrNotesDrawer.hidden = true;
    if (wrDrawerScrim) wrDrawerScrim.hidden = true;
    if (wrRailTocBtn) wrRailTocBtn.classList.remove("is-active");
    if (brNoteJumpBtn) brNoteJumpBtn.classList.remove("is-active");
  }

  function openTocDrawer() {
    closeBookDrawers();
    if (wrTocDrawer) wrTocDrawer.hidden = false;
    if (wrDrawerScrim) wrDrawerScrim.hidden = false;
    if (wrRailTocBtn) wrRailTocBtn.classList.add("is-active");
    // Auto-scroll active chapter into view inside TOC
    const activeBtn = wrTocList && wrTocList.querySelector(".wr-toc-item.is-active");
    if (activeBtn) activeBtn.scrollIntoView({ block: "center", behavior: "instant" });
  }

  function openNotesDrawer() {
    closeBookDrawers();
    if (!activeReaderBook) return;
    const savedNotes = loadStore(BOOK_NOTES_KEY, {});
    const customTxts = loadStore(BOOK_CUSTOM_TXT_KEY, {});
    if (wrNotesTitle) wrNotesTitle.textContent = `随笔 · ${activeReaderBook.title}`;
    if (wrNotesTextarea) {
      wrNotesTextarea.value = savedNotes[activeReaderBook.id] !== undefined
        ? savedNotes[activeReaderBook.id]
        : (activeReaderBook.note || "");
    }
    if (wrClearTxtBtn) wrClearTxtBtn.hidden = !customTxts[activeReaderBook.id];
    if (wrNotesDrawer) wrNotesDrawer.hidden = false;
    if (wrDrawerScrim) wrDrawerScrim.hidden = false;
    if (brNoteJumpBtn) brNoteJumpBtn.classList.add("is-active");
  }

  function updateReadingProgressBar() {
    if (!brReadProgressFill || !activeChapters.length) return;
    let fracInCh = 0;
    if (wrScrollCanvas) {
      const maxScr = wrScrollCanvas.scrollHeight - wrScrollCanvas.clientHeight;
      fracInCh = maxScr > 20 ? clamp(wrScrollCanvas.scrollTop / maxScr, 0, 1) : 1;
    }
    const pct = ((activeChapterIdx + fracInCh) / activeChapters.length) * 100;
    brReadProgressFill.style.width = `${clamp(pct, 2, 100).toFixed(1)}%`;
  }

  function renderTocList() {
    if (!wrTocList) return;
    wrTocList.innerHTML = "";
    if (wrTocTitle && activeReaderBook) {
      wrTocTitle.textContent = `${activeReaderBook.title}（共 ${activeChapters.length} 章）`;
    }
    activeChapters.forEach((ch, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "wr-toc-item" + (idx === activeChapterIdx ? " is-active" : "");
      btn.innerHTML = `
        <span class="wr-toc-num">${String(idx + 1).padStart(2, "0")}</span>
        <span>${escapeHtml(ch.title)}</span>
      `;
      btn.addEventListener("click", () => {
        closeBookDrawers();
        goToChapter(idx);
      });
      wrTocList.appendChild(btn);
    });
  }

  function renderActiveChapter() {
    if (!activeReaderBook || !activeChapters.length) return;
    activeChapterIdx = clamp(activeChapterIdx, 0, activeChapters.length - 1);
    const ch = activeChapters[activeChapterIdx];
    const numStr = String(activeChapterIdx + 1).padStart(2, "0");
    const totStr = String(activeChapters.length).padStart(2, "0");

    if (brTopChapter) brTopChapter.textContent = ch.title;
    if (wrChapterKicker) wrChapterKicker.textContent = ch.isOverview ? "EDITION OVERVIEW" : `CHAPTER ${numStr} / ${totStr}`;
    if (wrChapterHeading) wrChapterHeading.textContent = ch.title;
    if (brPageReadout) brPageReadout.textContent = `${numStr} / ${totStr}`;
    if (brPrevSpreadBtn) brPrevSpreadBtn.disabled = activeChapterIdx <= 0;
    if (brNextSpreadBtn) brNextSpreadBtn.disabled = activeChapterIdx >= activeChapters.length - 1;

    if (ch.html) {
      wrProseBody.innerHTML = ch.html;
      const inlineImp = wrProseBody.querySelector(".js-inline-import-txt");
      if (inlineImp) inlineImp.addEventListener("click", () => brTxtFileInput.click());
    } else {
      wrProseBody.innerHTML = (ch.paras || []).map((p) => `<p>${escapeHtml(p)}</p>`).join("");
    }

    if (wrScrollCanvas) wrScrollCanvas.scrollTop = 0;

    // Persist reading chapter progress per book!
    const prog = loadStore(BOOK_PROGRESS_KEY, {});
    prog[activeReaderBook.id] = activeChapterIdx;
    saveStore(BOOK_PROGRESS_KEY, prog);

    renderTocList();
    updateReadingProgressBar();
  }

  function goToChapter(idx) {
    if (!activeChapters.length) return;
    const clamped = clamp(idx, 0, activeChapters.length - 1);
    activeChapterIdx = clamped;
    renderActiveChapter();
  }

  function buildFallbackOverviewChapters(bk) {
    return [
      {
        title: `${bk.title} · 导读与书摘`,
        isOverview: true,
        html: `
          ${bk.quote ? `<blockquote class="wr-quote-block">${escapeHtml(bk.quote)}</blockquote>` : ""}
          ${bk.summary ? `<p>${escapeHtml(bk.summary)}</p>` : ""}
          ${bk.themes ? `<p class="no-indent"><strong>核心意象：</strong>${escapeHtml(bk.themes)}</p>` : ""}
          ${bk.readingTip ? `<p class="no-indent"><strong>阅读手记：</strong>${escapeHtml(bk.readingTip)}</p>` : ""}
          <div class="wr-info-card">
            <strong>暂未载入本书完整正文</strong><br/>
            你可以随时点击右上角 <strong>「+ IMPORT .TXT」</strong> 导入你自己的 TXT 电子书文件，立刻按章节排入这套纯白阅读器中全本阅读。
            <div style="margin-top:12px;">
              <button type="button" class="br-pill-btn br-pill-btn--accent js-inline-import-txt">+ 立即导入本地 .TXT 全本</button>
            </div>
          </div>
        `,
      },
    ];
  }

  async function prepareChaptersForBook(bk) {
    const customTxts = loadStore(BOOK_CUSTOM_TXT_KEY, {});
    if (customTxts[bk.id] && customTxts[bk.id].text) {
      const chs = splitTxtIntoChapters(customTxts[bk.id].text, bk.title);
      if (chs.length) return { chapters: chs, stat: `${chs.length} 章 · 本地全本` };
    }
    if (bk.hasFullBook && bk.slug) {
      const mod = await loadBookTextModule(bk.slug);
      if (mod && Array.isArray(mod.chapters) && mod.chapters.length) {
        const wCount = bk.wordCount ? `${(bk.wordCount / 10000).toFixed(1)}万字` : "全本";
        return { chapters: mod.chapters, stat: `${mod.chapters.length} 章 · ${wCount}` };
      }
    }
    return { chapters: buildFallbackOverviewChapters(bk), stat: "导读版 · 可导 TXT" };
  }

  function setReaderMode(mode) {
    closeBookDrawers();
    bookReaderOverlay.classList.remove("mode-3d", "mode-read");
    bookReaderOverlay.classList.add(mode === "3d" ? "mode-3d" : "mode-read");
    if (brToggle3dBtn) {
      brToggle3dBtn.textContent = mode === "3d" ? "开始阅读 →" : "COVER";
    }
  }

  function dockCoverAndRead() {
    clearTimeout(coverAutoDockTimer);
    if (!readerOpenState) return;
    setReaderMode("read");
    updateReadingProgressBar();
  }

  async function openBook3dExperience(bk, bookIndex, totalCount) {
    if (bookPortalBusy) return;
    bookPortalBusy = true;
    clearTimeout(coverAutoDockTimer);
    activeReaderBook = bk;
    viewingShelfBookId = bk.id;

    // Populate Cover Spotlight & Docked Top-Left Mini Cover immediately
    const numStr = String(bookIndex + 1).padStart(2, "0");
    const totStr = String(totalCount).padStart(2, "0");
    brBadge.textContent = `${numStr} / ${totStr}`;
    if (b3dCoverIndex) b3dCoverIndex.textContent = `READING ARCHIVE · ${numStr} OF ${totStr}`;
    brTopTitle.textContent = bk.title;
    if (brTopChapter) brTopChapter.textContent = "加载章节中...";
    book3dCoverImg.src = bk.cover || "";
    book3dCoverImg.alt = bk.title;
    if (wrMiniCoverImg) { wrMiniCoverImg.src = bk.cover || ""; wrMiniCoverImg.alt = bk.title; }
    if (wrDockedTitle) wrDockedTitle.textContent = bk.title;
    if (wrDockedAuthor) wrDockedAuthor.textContent = bk.author;
    b3dBackTitle.textContent = bk.title;
    b3dBackAuthor.textContent = `${bk.author}${bk.year ? ` · ${bk.year}` : ""}`;
    b3dBackQuote.textContent = bk.quote || bk.note || "翻开书页，进入一段安静的阅读时光。";
    book3dObj.style.transform = "rotateX(0deg) rotateY(0deg)";
    bookReaderOverlay.style.setProperty("--br-font-size", `${readerFontSize}px`);
    if (wrFontSizeLbl) wrFontSizeLbl.textContent = `${Math.round(readerFontSize)}px`;

    // Kick off lazy-loading of book chapters in parallel with the Crimson Slash Transition!
    const loadPromise = prepareChaptersForBook(bk);

    // Launch Fashion Crimson Slash Wipe (Zero Lag!)
    bookPortal.classList.remove("is-active");
    void bookPortal.offsetWidth;
    bookPortal.classList.add("is-active");

    setTimeout(() => {
      readerOpenState = true;
      bookReaderOverlay.setAttribute("aria-hidden", "false");
      bookReaderOverlay.classList.add("is-open");
      setReaderMode("3d");
    }, 230);

    setTimeout(() => {
      bookPortal.classList.remove("is-active");
      bookPortalBusy = false;
    }, 640);

    const { chapters, stat } = await loadPromise;
    if (activeReaderBook && activeReaderBook.id === bk.id) {
      activeChapters = chapters;
      const savedProg = loadStore(BOOK_PROGRESS_KEY, {});
      activeChapterIdx = clamp(savedProg[bk.id] || 0, 0, Math.max(0, chapters.length - 1));
      if (wrDockedStat) wrDockedStat.textContent = stat;
      if (bceMetaStat) bceMetaStat.textContent = stat;
      renderActiveChapter();

      // After crisp 1.05s front-cover showcase beat, smoothly shrink & dock cover to Top-Left!
      clearTimeout(coverAutoDockTimer);
      coverAutoDockTimer = setTimeout(() => {
        if (readerOpenState && bookReaderOverlay.classList.contains("mode-3d") && !coverHovering) {
          dockCoverAndRead();
        }
      }, 1050);
    }
  }

  function closeBookReader() {
    clearTimeout(coverAutoDockTimer);
    closeBookDrawers();
    readerOpenState = false;
    bookReaderOverlay.classList.remove("is-open", "mode-3d", "mode-read");
    bookReaderOverlay.setAttribute("aria-hidden", "true");
  }

  // Reader Controls Wiring
  if (brCloseBtn) brCloseBtn.addEventListener("click", closeBookReader);
  if (brFlipOpenBtn) brFlipOpenBtn.addEventListener("click", dockCoverAndRead);
  if (wrMiniCoverBtn) wrMiniCoverBtn.addEventListener("click", () => { clearTimeout(coverAutoDockTimer); setReaderMode("3d"); });
  if (brToggle3dBtn) {
    brToggle3dBtn.addEventListener("click", () => {
      if (bookReaderOverlay.classList.contains("mode-read")) {
        clearTimeout(coverAutoDockTimer);
        setReaderMode("3d");
      } else {
        dockCoverAndRead();
      }
    });
  }
  if (brTocTopBtn) brTocTopBtn.addEventListener("click", () => { if (bookReaderOverlay.classList.contains("mode-3d")) dockCoverAndRead(); openTocDrawer(); });
  if (wrDockedTocBtn) wrDockedTocBtn.addEventListener("click", openTocDrawer);
  if (wrRailTocBtn) wrRailTocBtn.addEventListener("click", () => (wrTocDrawer.hidden ? openTocDrawer() : closeBookDrawers()));
  if (wrTocCloseBtn) wrTocCloseBtn.addEventListener("click", closeBookDrawers);
  if (brNoteJumpBtn) brNoteJumpBtn.addEventListener("click", () => (wrNotesDrawer.hidden ? openNotesDrawer() : closeBookDrawers()));
  if (wrNotesCloseBtn) wrNotesCloseBtn.addEventListener("click", closeBookDrawers);
  if (wrDrawerScrim) wrDrawerScrim.addEventListener("click", closeBookDrawers);

  if (brPrevSpreadBtn) brPrevSpreadBtn.addEventListener("click", () => goToChapter(activeChapterIdx - 1));
  if (brNextSpreadBtn) brNextSpreadBtn.addEventListener("click", () => goToChapter(activeChapterIdx + 1));

  if (wrScrollCanvas) {
    wrScrollCanvas.addEventListener("scroll", updateReadingProgressBar, { passive: true });
  }
  if (wrScrollTopBtn) {
    wrScrollTopBtn.addEventListener("click", () => {
      if (wrScrollCanvas) wrScrollCanvas.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
  if (wrLayoutToggleBtn && bookSpreadWrap) {
    wrLayoutToggleBtn.addEventListener("click", () => {
      readerTwoCol = !readerTwoCol;
      bookSpreadWrap.classList.toggle("is-two-col", readerTwoCol);
      wrLayoutToggleBtn.classList.toggle("is-active", readerTwoCol);
      if (wrLayoutLbl) wrLayoutLbl.textContent = readerTwoCol ? "双栏" : "单栏";
    });
  }
  if (brFontDownBtn) {
    brFontDownBtn.addEventListener("click", () => {
      readerFontSize = clamp(readerFontSize - 1, 15, 24);
      bookReaderOverlay.style.setProperty("--br-font-size", `${readerFontSize}px`);
      if (wrFontSizeLbl) wrFontSizeLbl.textContent = `${Math.round(readerFontSize)}px`;
    });
  }
  if (brFontUpBtn) {
    brFontUpBtn.addEventListener("click", () => {
      readerFontSize = clamp(readerFontSize + 1, 15, 24);
      bookReaderOverlay.style.setProperty("--br-font-size", `${readerFontSize}px`);
      if (wrFontSizeLbl) wrFontSizeLbl.textContent = `${Math.round(readerFontSize)}px`;
    });
  }

  // Notes Auto-Save & Save Button
  if (wrNotesTextarea) {
    let noteTmr = null;
    wrNotesTextarea.addEventListener("input", () => {
      if (!isOwnerMode || !activeReaderBook) return;
      clearTimeout(noteTmr);
      noteTmr = setTimeout(() => {
        const notes = loadStore(BOOK_NOTES_KEY, {});
        notes[activeReaderBook.id] = wrNotesTextarea.value;
        saveStore(BOOK_NOTES_KEY, notes);
      }, 380);
    });
  }
  if (wrSaveNoteBtn && wrNotesTextarea) {
    wrSaveNoteBtn.addEventListener("click", () => {
      if (!activeReaderBook) return;
      const notes = loadStore(BOOK_NOTES_KEY, {});
      notes[activeReaderBook.id] = wrNotesTextarea.value;
      saveStore(BOOK_NOTES_KEY, notes);
      showToast("读书随笔已保存");
    });
  }
  if (wrClearTxtBtn) {
    wrClearTxtBtn.addEventListener("click", async () => {
      if (!activeReaderBook) return;
      const customTxts = loadStore(BOOK_CUSTOM_TXT_KEY, {});
      delete customTxts[activeReaderBook.id];
      saveStore(BOOK_CUSTOM_TXT_KEY, customTxts);
      const { chapters, stat } = await prepareChaptersForBook(activeReaderBook);
      activeChapters = chapters;
      activeChapterIdx = 0;
      if (wrDockedStat) wrDockedStat.textContent = stat;
      wrClearTxtBtn.hidden = true;
      renderActiveChapter();
      showToast("已恢复书籍默认内容");
    });
  }

  if (brImportTxtBtn && brTxtFileInput) {
    brImportTxtBtn.addEventListener("click", () => {
      if (!isOwnerMode) return;
      brTxtFileInput.click();
    });
    brTxtFileInput.addEventListener("change", async () => {
      if (!isOwnerMode) return;
      const file = brTxtFileInput.files && brTxtFileInput.files[0];
      if (!file || !activeReaderBook) return;
      try {
        const buf = await file.arrayBuffer();
        let text = new TextDecoder("utf-8", { fatal: false }).decode(buf);
        const badCount = (text.match(/\uFFFD/g) || []).length;
        if (badCount > 8) {
          try { text = new TextDecoder("gb18030").decode(buf); } catch {}
        }
        const capped = text.slice(0, 320000);
        const customTxts = loadStore(BOOK_CUSTOM_TXT_KEY, {});
        customTxts[activeReaderBook.id] = { filename: file.name, text: capped };
        try { saveStore(BOOK_CUSTOM_TXT_KEY, customTxts); } catch {}
        activeChapters = splitTxtIntoChapters(capped, activeReaderBook.title);
        activeChapterIdx = 0;
        if (wrDockedStat) wrDockedStat.textContent = `${activeChapters.length} 章 · 本地全本`;
        dockCoverAndRead();
        renderActiveChapter();
        showToast(`已载入《${file.name}》，共 ${activeChapters.length} 章`);
      } catch {
        showToast("读取 TXT 文件失败，请检查文件格式");
      }
      brTxtFileInput.value = "";
    });
  }

  // Bookshelf Rack Rendering & Scroll Buttons
  function renderBookRack() {
    const list = getShelfBooks();
    bookRack.innerHTML = "";
    if (bookCountBadge) {
      const fullCnt = list.filter((x) => x.hasFullBook).length;
      bookCountBadge.textContent = `${list.length} BOOKS · ${fullCnt} FULL E-BOOKS READY`;
    }

    list.forEach((bk, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";

      if (bk.cover) {
        btn.className = "book-cover-card";
        btn.style.setProperty("--book-color", bk.color || "#2c2420");
        btn.title = `${bk.title} — ${bk.author}${bk.hasFullBook ? "（完整可读）" : ""}`;
        btn.innerHTML = `
          ${bk.hasFullBook ? `<span class="book-pd-dot">${bk.isPublicDomain ? "公版" : "全本"}</span>` : ""}
          <img src="${bk.cover}" alt="${escapeHtml(bk.title)}" loading="lazy" />
          <span class="book-card-caption">${escapeHtml(bk.title)}</span>
        `;
      } else {
        btn.className = "book-spine";
        btn.style.setProperty("--book-color", bk.color || "#24334A");
        btn.style.setProperty("--book-h", `${clamp(bk.height || 136, 126, 148)}px`);
        btn.title = `${bk.title} — ${bk.author}`;
        btn.innerHTML = `
          <span class="book-spine-title">${escapeHtml(bk.title)}</span>
          <span class="book-spine-author">${escapeHtml(bk.author)}</span>
        `;
      }

      btn.addEventListener("click", () => openBook3dExperience(bk, idx, list.length));
      bookRack.appendChild(btn);
    });
  }

  if (bookScrollPrevBtn) {
    bookScrollPrevBtn.addEventListener("click", () => { bookRack.scrollBy({ left: -340, behavior: "smooth" }); });
  }
  if (bookScrollNextBtn) {
    bookScrollNextBtn.addEventListener("click", () => { bookRack.scrollBy({ left: 340, behavior: "smooth" }); });
  }

  openAddBookBtn.addEventListener("click", () => {
    if (!isOwnerMode) return;
    addBookForm.reset();
    addBookModal.hidden = false;
  });

  addBookForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fd = new FormData(addBookForm);
    let coverUrl = "";
    const file = fd.get("coverFile");
    if (file && file.size > 0) {
      try { coverUrl = await compressFileToDataUrl(file, 480); } catch {}
    }
    const list = getShelfBooks().slice();
    list.unshift({
      id: `bk-${Date.now()}`,
      title: String(fd.get("title") || "").trim(),
      author: String(fd.get("author") || "").trim(),
      status: String(fd.get("status") || "已读"),
      color: String(fd.get("color") || "#6E3A24"),
      height: 136 + Math.round(Math.random() * 14),
      cover: coverUrl,
      quote: String(fd.get("note") || "").trim(),
      note: String(fd.get("note") || "").trim(),
    });
    saveStore(SHELF_BOOKS_KEY, list);
    renderBookRack();
    addBookModal.hidden = true;
    showToast("已将新书放上书架");
  });

  deleteShelfBookBtn.addEventListener("click", () => {
    if (!isOwnerMode || !viewingShelfBookId) return;
    const next = getShelfBooks().filter((x) => x.id !== viewingShelfBookId);
    saveStore(SHELF_BOOKS_KEY, next);
    renderBookRack();
    viewBookModal.hidden = true;
    showToast("已从书架移除");
  });

  // ------------------------------------------------------------------------
  // 7. PART 3 — 360° 3D CANON PRIMA MINI + MOUSE-REACTIVE CODE WAVE -> GPU IRIS -> WEBGL 3D LILY
  // ------------------------------------------------------------------------
  function getAlbumTotalPhotos(album) {
    return album.subAlbums ? album.subAlbums.reduce((s, x) => s + x.photos.length, 0) : (album.photos || []).length;
  }

  // Shared Lightweight Column-Major Mat4 & WebGL Helpers (Zero External Dependencies!)
  function mat4Identity() {
    return new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]);
  }
  function mat4Mul(a, b) {
    const out = new Float32Array(16);
    for (let col = 0; col < 4; col++) {
      const b0 = b[col*4], b1 = b[col*4+1], b2 = b[col*4+2], b3 = b[col*4+3];
      out[col*4]   = a[0]*b0 + a[4]*b1 + a[8]*b2  + a[12]*b3;
      out[col*4+1] = a[1]*b0 + a[5]*b1 + a[9]*b2  + a[13]*b3;
      out[col*4+2] = a[2]*b0 + a[6]*b1 + a[10]*b2 + a[14]*b3;
      out[col*4+3] = a[3]*b0 + a[7]*b1 + a[11]*b2 + a[15]*b3;
    }
    return out;
  }
  function mat4Perspective(fovyRad, aspect, near, far) {
    const f = 1.0 / Math.tan(fovyRad * 0.5);
    const nf = 1.0 / (near - far);
    return new Float32Array([
      f / aspect, 0, 0, 0,
      0, f, 0, 0,
      0, 0, (far + near) * nf, -1,
      0, 0, 2 * far * near * nf, 0,
    ]);
  }
  function mat4Translate(x, y, z) {
    return new Float32Array([1,0,0,0, 0,1,0,0, 0,0,1,0, x,y,z,1]);
  }
  function mat4RotX(rad) {
    const c = Math.cos(rad), s = Math.sin(rad);
    return new Float32Array([1,0,0,0, 0,c,s,0, 0,-s,c,0, 0,0,0,1]);
  }
  function mat4RotY(rad) {
    const c = Math.cos(rad), s = Math.sin(rad);
    return new Float32Array([c,0,-s,0, 0,1,0,0, s,0,c,0, 0,0,0,1]);
  }
  function mat4RotZ(rad) {
    const c = Math.cos(rad), s = Math.sin(rad);
    return new Float32Array([c,s,0,0, -s,c,0,0, 0,0,1,0, 0,0,0,1]);
  }
  function projectMat4Point(p, mvp, W, H) {
    const x = mvp[0]*p[0] + mvp[4]*p[1] + mvp[8]*p[2]  + mvp[12];
    const y = mvp[1]*p[0] + mvp[5]*p[1] + mvp[9]*p[2]  + mvp[13];
    const z = mvp[2]*p[0] + mvp[6]*p[1] + mvp[10]*p[2] + mvp[14];
    const w = mvp[3]*p[0] + mvp[7]*p[1] + mvp[11]*p[2] + mvp[15];
    if (w <= 0.05) return null;
    return { x: ((x / w) * 0.5 + 0.5) * W, y: (0.5 - (y / w) * 0.5) * H, z: z / w, w };
  }
  function compileGLProgram(gl, vsSrc, fsSrc) {
    const vs = gl.createShader(gl.VERTEX_SHADER);
    gl.shaderSource(vs, vsSrc);
    gl.compileShader(vs);
    if (!gl.getShaderParameter(vs, gl.COMPILE_STATUS)) {
      console.error("VS error:", gl.getShaderInfoLog(vs));
      return null;
    }
    const fs = gl.createShader(gl.FRAGMENT_SHADER);
    gl.shaderSource(fs, fsSrc);
    gl.compileShader(fs);
    if (!gl.getShaderParameter(fs, gl.COMPILE_STATUS)) {
      console.error("FS error:", gl.getShaderInfoLog(fs));
      return null;
    }
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.error("Link error:", gl.getProgramInfoLog(prog));
      return null;
    }
    return prog;
  }

  // ------------------------------------------------------------------------
  // 7A. TRUE 360° ORBITABLE WEBGL 3D CANON PRIMA MINI + MOUSE-REACTIVE CODE WAVE
  // ------------------------------------------------------------------------
  let camScrambleBoost = 0;
  let camCodeMode = 0; // 0 = Full Kinetic Code Wave, 1 = Subtle Rim Wave, 2 = Pure 3D Studio Model
  let camYaw = -0.34;
  let camPitch = 0.22;
  let camVelYaw = 0;
  let camVelPitch = 0;
  let camDragging = false;
  let camDragMoved = 0;
  let camDragStartX = 0;
  let camDragStartY = 0;
  let camHovering = false;
  let camCursorPx = { x: -999, y: -999, vx: 0, vy: 0 };
  const camRipples = [];

  // Procedural High-Res Front & Back Camera Textures (Zero CORS, 100% Crisp 3D Detail!)
  function createCanonFrontTexture() {
    const c = document.createElement("canvas");
    c.width = 1024; c.height = 512;
    const ctx = c.getContext("2d");
    // Glossy obsidian body base with subtle brushed clearcoat sheen
    const bg = ctx.createLinearGradient(0, 0, 1024, 512);
    bg.addColorStop(0, "#1c2029");
    bg.addColorStop(0.32, "#11141c");
    bg.addColorStop(0.7, "#161a24");
    bg.addColorStop(1, "#0d1017");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1024, 512);

    // Recessed glossy upper visor band (viewfinder + flash zone)
    const band = ctx.createLinearGradient(0, 36, 0, 165);
    band.addColorStop(0, "#0b0d12");
    band.addColorStop(1, "#1a1f2b");
    ctx.fillStyle = band;
    ctx.fillRect(280, 36, 670, 128);
    ctx.strokeStyle = "rgba(255,255,255,0.14)";
    ctx.lineWidth = 3;
    ctx.strokeRect(280, 36, 670, 128);

    // Subtle curved grip highlight contour on left side
    const grip = ctx.createRadialGradient(220, 290, 20, 220, 290, 220);
    grip.addColorStop(0, "rgba(255,255,255,0.09)");
    grip.addColorStop(0.65, "rgba(255,255,255,0.02)");
    grip.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = grip;
    ctx.fillRect(40, 120, 360, 350);

    // Classic Canon Wordmark (top-left front)
    ctx.save();
    ctx.fillStyle = "#E5EAF2";
    ctx.font = "700 56px Georgia, 'Times New Roman', serif";
    ctx.letterSpacing = "2px";
    ctx.fillText("Canon", 96, 152);
    ctx.restore();

    // PRIMA MINI Typography (top-right below flash)
    ctx.fillStyle = "#D4DBE6";
    ctx.font = "500 32px 'Space Grotesk', Inter, sans-serif";
    ctx.fillText("PRIMA", 726, 220);
    ctx.font = "400 42px 'Space Grotesk', Inter, sans-serif";
    ctx.fillText("MINI", 760, 266);

    // Lower glossy horizontal trim strip + RED EYE REDUCTION + crimson AiAF
    ctx.fillStyle = "rgba(255,255,255,0.07)";
    ctx.fillRect(500, 386, 460, 52);
    ctx.fillStyle = "rgba(255,255,255,0.18)";
    ctx.fillRect(500, 384, 460, 2);

    ctx.fillStyle = "#C2CAD8";
    ctx.font = "500 20px 'Space Grotesk', Inter, sans-serif";
    ctx.fillText("RED EYE REDUCTION", 554, 420);

    ctx.fillStyle = "#E53935";
    ctx.font = "700 22px 'Space Grotesk', Inter, sans-serif";
    ctx.fillText("AiAF", 804, 420);

    // Subtle lens bezel shadow ring where 3D lens mounts
    const lr = ctx.createRadialGradient(544, 272, 95, 544, 272, 168);
    lr.addColorStop(0, "rgba(0,0,0,0.92)");
    lr.addColorStop(0.78, "rgba(0,0,0,0.45)");
    lr.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = lr;
    ctx.beginPath();
    ctx.arc(544, 272, 168, 0, Math.PI * 2);
    ctx.fill();

    return c;
  }

  function createCanonBackTexture() {
    const c = document.createElement("canvas");
    c.width = 1024; c.height = 512;
    const ctx = c.getContext("2d");
    // Matte-black camera rear body
    const bg = ctx.createLinearGradient(0, 0, 1024, 512);
    bg.addColorStop(0, "#151820");
    bg.addColorStop(0.5, "#101319");
    bg.addColorStop(1, "#181c26");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1024, 512);

    // Film door hinge seam
    ctx.strokeStyle = "rgba(255,255,255,0.16)";
    ctx.lineWidth = 3;
    ctx.strokeRect(110, 88, 790, 368);

    // Textured ergonomic thumb-grip ribs on right side
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    for (let i = 0; i < 6; i++) {
      ctx.fillRect(790, 140 + i * 26, 84, 10);
    }

    // Rear Viewfinder Eyepiece (top-center)
    ctx.fillStyle = "#080a0f";
    ctx.fillRect(434, 46, 152, 94);
    ctx.strokeStyle = "rgba(180,196,220,0.34)";
    ctx.lineWidth = 4;
    ctx.strokeRect(434, 46, 152, 94);
    const vfGrad = ctx.createLinearGradient(452, 62, 568, 122);
    vfGrad.addColorStop(0, "#1E5BFF");
    vfGrad.addColorStop(0.5, "#0d1a38");
    vfGrad.addColorStop(1, "#182b52");
    ctx.fillStyle = vfGrad;
    ctx.fillRect(452, 62, 116, 62);

    // Green & Amber Focus Indicator LEDs next to eyepiece
    ctx.fillStyle = "#22C55E";
    ctx.beginPath(); ctx.arc(614, 78, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#F59E0B";
    ctx.beginPath(); ctx.arc(614, 108, 8, 0, Math.PI * 2); ctx.fill();

    // 35mm Film Canister Check Window (shows Fuji C200 roll peeking inside!)
    ctx.fillStyle = "#090b10";
    ctx.fillRect(216, 174, 150, 210);
    ctx.strokeStyle = "rgba(255,255,255,0.28)";
    ctx.lineWidth = 4;
    ctx.strokeRect(216, 174, 150, 210);
    // Film cartridge inside window
    const filmGrad = ctx.createLinearGradient(230, 186, 352, 186);
    filmGrad.addColorStop(0, "#0E6B47");
    filmGrad.addColorStop(0.45, "#199665");
    filmGrad.addColorStop(1, "#0A4A31");
    ctx.fillStyle = filmGrad;
    ctx.fillRect(230, 188, 122, 182);
    ctx.fillStyle = "#F5D042";
    ctx.fillRect(230, 294, 122, 42);
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 22px 'Space Grotesk', sans-serif";
    ctx.fillText("FUJI", 262, 238);
    ctx.font = "700 28px 'Space Grotesk', sans-serif";
    ctx.fillText("200", 262, 274);
    ctx.fillStyle = "#0F172A";
    ctx.font = "700 17px ui-monospace, monospace";
    ctx.fillText("36 EXP", 254, 321);
    // Glass diagonal sheen over window
    ctx.fillStyle = "rgba(255,255,255,0.14)";
    ctx.beginPath();
    ctx.moveTo(216, 174); ctx.lineTo(316, 174); ctx.lineTo(216, 290);
    ctx.closePath(); ctx.fill();

    // Rear Canon serial engraving
    ctx.fillStyle = "rgba(210,220,235,0.52)";
    ctx.font = "500 18px ui-monospace, monospace";
    ctx.fillText("QUARTZ DATE · 35MM FILM BACK · MADE IN JAPAN", 412, 342);
    ctx.fillStyle = "rgba(210,220,235,0.34)";
    ctx.font = "400 16px ui-monospace, monospace";
    ctx.fillText("CANON INC. · ARCHIVE EDITION NO. 0026", 412, 376);

    return c;
  }

  function createCanonTopTexture() {
    const c = document.createElement("canvas");
    c.width = 1024; c.height = 320;
    const ctx = c.getContext("2d");
    const bg = ctx.createLinearGradient(0, 0, 1024, 320);
    bg.addColorStop(0, "#1c212b");
    bg.addColorStop(0.5, "#12151d");
    bg.addColorStop(1, "#191e28");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1024, 320);

    // Classic green LCD Frame Counter Screen
    ctx.fillStyle = "#0a0c10";
    ctx.fillRect(360, 74, 240, 148);
    ctx.fillStyle = "#8EA68B";
    ctx.fillRect(376, 88, 208, 120);
    ctx.fillStyle = "#162116";
    ctx.font = "700 68px ui-monospace, monospace";
    ctx.fillText("24", 464, 172);
    ctx.font = "700 18px ui-monospace, monospace";
    ctx.fillText("AUTO", 392, 122);
    ctx.fillText("⚡", 396, 184);

    // Mode micro-labels
    ctx.fillStyle = "rgba(220,228,240,0.68)";
    ctx.font = "600 18px 'Space Grotesk', sans-serif";
    ctx.fillText("MODE", 648, 134);
    ctx.fillText("SELF", 648, 198);
    ctx.fillText("SHUTTER", 168, 250);

    return c;
  }

  function initAsciiFilmCamera() {
    if (!camera3dCanvas || !asciiCameraCanvas) return;

    // 1. Setup WebGL 3D Canon Prima Mini Renderer
    const gl = camera3dCanvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: true, preserveDrawingBuffer: true });
    const asciiCtx = asciiCameraCanvas.getContext("2d");

    // Offscreen tiny luminance/silhouette sampler (100% same-origin untainted!)
    const COLS = 68;
    const ROWS = 52;
    const tinyCanvas = document.createElement("canvas");
    tinyCanvas.width = COLS;
    tinyCanvas.height = ROWS;
    const tinyCtx = tinyCanvas.getContext("2d", { willReadFrequently: true });

    let camGL = null;
    if (gl) {
      const vsSrc = `
        attribute vec3 aPos;
        attribute vec3 aNorm;
        attribute vec2 aUv;
        attribute vec4 aCol;
        attribute float aMat;
        uniform mat4 uMVP;
        uniform mat4 uModel;
        varying vec3 vNorm;
        varying vec3 vWorldPos;
        varying vec2 vUv;
        varying vec4 vCol;
        varying float vMat;
        void main() {
          vec4 wp = uModel * vec4(aPos, 1.0);
          vWorldPos = wp.xyz;
          vNorm = normalize(mat3(uModel) * aNorm);
          vUv = aUv;
          vCol = aCol;
          vMat = aMat;
          gl_Position = uMVP * vec4(aPos, 1.0);
        }
      `;
      const fsSrc = `
        precision highp float;
        varying vec3 vNorm;
        varying vec3 vWorldPos;
        varying vec2 vUv;
        varying vec4 vCol;
        varying float vMat;
        uniform sampler2D uFrontTex;
        uniform sampler2D uBackTex;
        uniform sampler2D uTopTex;
        uniform float uTime;
        void main() {
          vec3 N = normalize(vNorm);
          vec3 V = normalize(vec3(0.0, 0.15, 5.4) - vWorldPos);

          // 3-Point Photography Studio Lighting (crisp on white gallery bg!)
          vec3 L1 = normalize(vec3(-0.55, 0.85, 0.92));
          vec3 L2 = normalize(vec3(0.82, 0.30, 0.55));
          vec3 L3 = normalize(vec3(0.0, -0.70, -0.85));

          float d1 = max(dot(N, L1), 0.0);
          float d2 = max(dot(N, L2), 0.0);
          float d3 = max(dot(N, L3), 0.0);

          vec3 H1 = normalize(L1 + V);
          vec3 H2 = normalize(L2 + V);
          float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.0);

          vec3 base = vCol.rgb;
          float specPow = 48.0;
          float specStrength = 0.55;

          if (vMat > 0.5 && vMat < 1.5) {
            // Front Faceplate Texture
            base = texture2D(uFrontTex, vUv).rgb;
            specPow = 76.0;
            specStrength = 0.72;
          } else if (vMat > 1.5 && vMat < 2.5) {
            // Back Film Door Texture
            base = texture2D(uBackTex, vUv).rgb;
            specPow = 36.0;
            specStrength = 0.35;
          } else if (vMat > 2.5 && vMat < 3.5) {
            // Top Plate Texture
            base = texture2D(uTopTex, vUv).rgb;
            specPow = 60.0;
            specStrength = 0.62;
          } else if (vMat > 3.5 && vMat < 4.5) {
            // Multi-Coated Iridescent Blue-Violet Canon 32mm Glass Lens!
            float r = length(vUv * 2.0 - 1.0);
            vec3 coat = mix(vec3(0.04, 0.08, 0.18), vec3(0.14, 0.42, 1.0), smoothstep(0.18, 0.82, r));
            coat += vec3(0.32, 0.56, 1.0) * pow(max(0.0, 1.0 - abs(r - 0.56) * 5.0), 2.0) * 0.75;
            float shimmer = 0.5 + 0.5 * sin(uTime * 1.8 + r * 6.0);
            base = mix(coat, vec3(0.45, 0.72, 1.0), fresnel * 0.65 + shimmer * 0.08);
            specPow = 160.0;
            specStrength = 1.35;
          } else if (vMat > 4.5 && vMat < 5.5) {
            // Xenon Flash Ribbed Reflector Glass
            float ribs = 0.5 + 0.5 * sin(vUv.x * 94.0);
            base = mix(vec3(0.78, 0.84, 0.94), vec3(0.98, 0.99, 1.0), ribs * 0.65);
            specPow = 120.0;
            specStrength = 1.1;
          } else if (vMat > 5.5) {
            // Brushed Silver Metallic Ring / Shutter Button
            specPow = 96.0;
            specStrength = 0.95;
          }

          float s1 = pow(max(dot(N, H1), 0.0), specPow);
          float s2 = pow(max(dot(N, H2), 0.0), specPow * 0.65);

          vec3 col = base * (0.34 + 0.62 * d1 + 0.28 * d2 + 0.20 * d3);
          col += vec3(1.0, 1.0, 1.0) * s1 * specStrength;
          col += vec3(0.42, 0.64, 1.0) * s2 * specStrength * 0.45;
          col += vec3(0.30, 0.52, 1.0) * fresnel * 0.34;

          gl_FragColor = vec4(col * vCol.a, vCol.a);
        }
      `;
      const prog = compileGLProgram(gl, vsSrc, fsSrc);

      // Build High-Poly Procedural 3D Canon Prima Mini Mesh
      const pos = [], norm = [], uv = [], col = [], mat = [], idx = [];
      function pushVert(x, y, z, nx, ny, nz, u, v, r, g, b, a, m) {
        const i = pos.length / 3;
        pos.push(x, y, z);
        const l = Math.hypot(nx, ny, nz) || 1;
        norm.push(nx / l, ny / l, nz / l);
        uv.push(u, v);
        col.push(r, g, b, a);
        mat.push(m);
        return i;
      }
      function addQuad(a, b, c, d) {
        idx.push(a, b, c, a, c, d);
      }

      // A. Sculpted Rounded Superellipse Body (Width 3.12, Height 1.84, Depth 1.04)
      function superEllipse(ang, rx, ry, n) {
        const ca = Math.cos(ang), sa = Math.sin(ang);
        return [
          Math.sign(ca) * Math.pow(Math.abs(ca), 2 / n) * rx,
          Math.sign(sa) * Math.pow(Math.abs(sa), 2 / n) * ry,
        ];
      }
      const PERIM = 56;
      const SLICES = 14;
      const bodyRing = [];
      for (let s = 0; s <= SLICES; s++) {
        const t = s / SLICES; // 0 = back (-Z), 1 = front (+Z)
        const zBase = (t - 0.5) * 1.02;
        // Smooth chamfer taper near front and back edges
        const edgeDist = Math.min(t, 1 - t);
        const bevel = edgeDist < 0.18 ? Math.sin((edgeDist / 0.18) * Math.PI * 0.5) : 1.0;
        const scale = 0.86 + 0.14 * bevel;
        const row = [];
        for (let p = 0; p <= PERIM; p++) {
          const ang = (p / PERIM) * Math.PI * 2;
          const [ex, ey] = superEllipse(ang, 1.56 * scale, 0.92 * scale, 5.2);
          // Ergonomic front-left finger grip bulge (Canon Prima Mini signature curve!)
          const gripFactor = Math.max(0, Math.min(1, (-ex - 0.15) / 1.1)) * Math.max(0, 1 - Math.abs(ey) / 0.95);
          const zGrip = t > 0.5 ? gripFactor * 0.16 * Math.sin(((t - 0.5) / 0.5) * Math.PI * 0.5) : 0;
          const z = zBase + zGrip;
          const nx = ex * 0.65;
          const ny = ey * 1.05;
          const nz = (edgeDist < 0.18 ? (t < 0.5 ? -1.4 : 1.4) * (1 - bevel) : 0) + zGrip * 0.6;
          row.push(pushVert(ex, ey, z, nx, ny, nz, p / PERIM, t, 0.085, 0.098, 0.128, 1.0, 0.0));
        }
        bodyRing.push(row);
      }
      for (let s = 0; s < SLICES; s++) {
        for (let p = 0; p < PERIM; p++) {
          addQuad(bodyRing[s][p], bodyRing[s + 1][p], bodyRing[s + 1][p + 1], bodyRing[s][p + 1]);
        }
      }

      // B. Sculpted Front Faceplate (Textured with Canon / PRIMA MINI / RED EYE REDUCTION AiAF)
      const FCOLS = 24, FROWS = 14;
      const frontGrid = [];
      for (let r = 0; r <= FROWS; r++) {
        const vr = r / FROWS;
        const row = [];
        for (let c = 0; c <= FCOLS; c++) {
          const uc = c / FCOLS;
          const sx = (uc * 2 - 1);
          const sy = (1 - vr * 2);
          // Clamp softly inside superellipse contour
          const rad = Math.pow(Math.pow(Math.abs(sx), 5.2) + Math.pow(Math.abs(sy), 5.2), 1 / 5.2);
          const k = rad > 1 ? 1 / rad : 1;
          const x = sx * k * 1.44;
          const y = sy * k * 0.84;
          const gripFactor = Math.max(0, Math.min(1, (-x - 0.12) / 1.15)) * Math.max(0, 1 - Math.abs(y) / 0.9);
          const z = 0.515 + gripFactor * 0.145;
          row.push(pushVert(x, y, z, gripFactor * -0.18, 0, 1, uc, vr, 1, 1, 1, 1, 1.0));
        }
        frontGrid.push(row);
      }
      for (let r = 0; r < FROWS; r++) {
        for (let c = 0; c < FCOLS; c++) {
          addQuad(frontGrid[r][c], frontGrid[r + 1][c], frontGrid[r + 1][c + 1], frontGrid[r][c + 1]);
        }
      }

      // C. Back Film Door Plate (Textured with Eyepiece, LEDs & Fuji 200 Film Window!)
      const b0 = pushVert(1.42,  0.82, -0.515, 0,0,-1, 0,0, 1,1,1,1, 2.0);
      const b1 = pushVert(-1.42, 0.82, -0.515, 0,0,-1, 1,0, 1,1,1,1, 2.0);
      const b2 = pushVert(-1.42,-0.82, -0.515, 0,0,-1, 1,1, 1,1,1,1, 2.0);
      const b3 = pushVert(1.42, -0.82, -0.515, 0,0,-1, 0,1, 1,1,1,1, 2.0);
      addQuad(b0, b3, b2, b1);

      // D. Top Control Plate Decal (LCD Counter "24" + Shutter Labels)
      const t0 = pushVert(-1.32, 0.925, -0.36, 0,1,0, 0,0, 1,1,1,1, 3.0);
      const t1 = pushVert(1.32,  0.925, -0.36, 0,1,0, 1,0, 1,1,1,1, 3.0);
      const t2 = pushVert(1.32,  0.925,  0.36, 0,1,0, 1,1, 1,1,1,1, 3.0);
      const t3 = pushVert(-1.32, 0.925,  0.36, 0,1,0, 0,1, 1,1,1,1, 3.0);
      addQuad(t0, t3, t2, t1);

      // Helper: Add 3D Cylinder / Beveled Ring along Z axis
      function addZTube(cx, cy, z0, z1, r0, r1, segs, cr, cg, cb, mType) {
        const ring0 = [], ring1 = [];
        for (let i = 0; i <= segs; i++) {
          const a = (i / segs) * Math.PI * 2;
          const ca = Math.cos(a), sa = Math.sin(a);
          ring0.push(pushVert(cx + ca * r0, cy + sa * r0, z0, ca, sa, 0.15, i / segs, 0, cr, cg, cb, 1, mType));
          ring1.push(pushVert(cx + ca * r1, cy + sa * r1, z1, ca, sa, 0.15, i / segs, 1, cr, cg, cb, 1, mType));
        }
        for (let i = 0; i < segs; i++) addQuad(ring0[i], ring0[i + 1], ring1[i + 1], ring1[i]);
      }
      function addZAnnulus(cx, cy, z, rIn, rOut, segs, nz, cr, cg, cb, mType) {
        const ri = [], ro = [];
        for (let i = 0; i <= segs; i++) {
          const a = (i / segs) * Math.PI * 2;
          const ca = Math.cos(a), sa = Math.sin(a);
          ri.push(pushVert(cx + ca * rIn, cy + sa * rIn, z, 0, 0, nz, 0.5 + ca * 0.5, 0.5 + sa * 0.5, cr, cg, cb, 1, mType));
          ro.push(pushVert(cx + ca * rOut, cy + sa * rOut, z, 0, 0, nz, 0.5 + ca * 0.5, 0.5 + sa * 0.5, cr, cg, cb, 1, mType));
        }
        for (let i = 0; i < segs; i++) addQuad(ri[i], ro[i], ro[i + 1], ri[i + 1]);
      }

      // E. Protruding Multi-Step 32mm f/3.5 Lens Barrel (Center at x=0.12, y=-0.04)
      const LX = 0.12, LY = -0.04;
      addZTube(LX, LY, 0.50, 0.64, 0.53, 0.50, 44, 0.10, 0.12, 0.16, 0.0);
      addZAnnulus(LX, LY, 0.64, 0.43, 0.50, 44, 1, 0.16, 0.19, 0.25, 0.0);
      // Brushed Metallic Precision Ring
      addZTube(LX, LY, 0.64, 0.72, 0.44, 0.42, 44, 0.58, 0.64, 0.74, 6.0);
      addZAnnulus(LX, LY, 0.72, 0.34, 0.42, 44, 1, 0.22, 0.26, 0.34, 6.0);
      // Recessed Inner Lens Collar
      addZTube(LX, LY, 0.66, 0.72, 0.34, 0.34, 40, 0.05, 0.06, 0.09, 0.0);
      // Multi-Coated Iridescent Blue Curved Optical Glass Element!
      const LSEG = 36, LRING = 8;
      const lensGrid = [];
      for (let r = 0; r <= LRING; r++) {
        const fr = r / LRING;
        const rad = fr * 0.34;
        const zCurve = 0.685 + Math.cos(fr * Math.PI * 0.5) * 0.045;
        const row = [];
        for (let s = 0; s <= LSEG; s++) {
          const a = (s / LSEG) * Math.PI * 2;
          const ca = Math.cos(a), sa = Math.sin(a);
          row.push(pushVert(LX + ca * rad, LY + sa * rad, zCurve, ca * fr * 0.4, sa * fr * 0.4, 1.0, 0.5 + ca * fr * 0.5, 0.5 + sa * fr * 0.5, 1, 1, 1, 1, 4.0));
        }
        lensGrid.push(row);
      }
      for (let r = 0; r < LRING; r++) {
        for (let s = 0; s < LSEG; s++) addQuad(lensGrid[r][s], lensGrid[r + 1][s], lensGrid[r + 1][s + 1], lensGrid[r][s + 1]);
      }

      // F. Top-Right Xenon Flash Window (Ribbed Chrome Glass)
      const fx0 = 0.66, fx1 = 1.24, fy0 = 0.44, fy1 = 0.72, fz = 0.535;
      const fl0 = pushVert(fx0, fy1, fz, 0,0,1, 0,0, 1,1,1,1, 5.0);
      const fl1 = pushVert(fx1, fy1, fz, 0,0,1, 1,0, 1,1,1,1, 5.0);
      const fl2 = pushVert(fx1, fy0, fz, 0,0,1, 1,1, 1,1,1,1, 5.0);
      const fl3 = pushVert(fx0, fy0, fz, 0,0,1, 0,1, 1,1,1,1, 5.0);
      addQuad(fl0, fl3, fl2, fl1);

      // G. Front Optical Viewfinder Window
      const vx0 = -0.18, vx1 = 0.10, vy0 = 0.47, vy1 = 0.70, vz = 0.535;
      const vf0 = pushVert(vx0, vy1, vz, 0,0,1, 0,0, 0.08,0.14,0.28,1, 4.0);
      const vf1 = pushVert(vx1, vy1, vz, 0,0,1, 1,0, 0.08,0.14,0.28,1, 4.0);
      const vf2 = pushVert(vx1, vy0, vz, 0,0,1, 1,1, 0.08,0.14,0.28,1, 4.0);
      const vf3 = pushVert(vx0, vy0, vz, 0,0,1, 0,1, 0.08,0.14,0.28,1, 4.0);
      addQuad(vf0, vf3, vf2, vf1);

      // H. Top Metallic Shutter Release Button (x=-0.94, y=0.92..1.02, z=0.06)
      const SSEG = 24;
      const shBot = [], shTop = [];
      for (let i = 0; i <= SSEG; i++) {
        const a = (i / SSEG) * Math.PI * 2;
        const ca = Math.cos(a), sa = Math.sin(a);
        shBot.push(pushVert(-0.94 + ca * 0.22, 0.91, 0.06 + sa * 0.14, ca, 0.2, sa, 0,0, 0.68,0.73,0.82,1, 6.0));
        shTop.push(pushVert(-0.94 + ca * 0.19, 1.01, 0.06 + sa * 0.12, ca * 0.3, 1.0, sa * 0.3, 0,1, 0.82,0.86,0.92,1, 6.0));
      }
      for (let i = 0; i < SSEG; i++) addQuad(shBot[i], shTop[i], shTop[i + 1], shBot[i + 1]);
      const shCenter = pushVert(-0.94, 1.02, 0.06, 0, 1, 0, 0.5, 0.5, 0.86, 0.90, 0.96, 1, 6.0);
      for (let i = 0; i < SSEG; i++) idx.push(shCenter, shTop[i + 1], shTop[i]);

      // I. Left-Side 3D Braided Wrist-Strap Loop (Matching the User's Real Canon Photo!)
      const STRAP_U = 28, STRAP_V = 8;
      const strapRings = [];
      for (let u = 0; u <= STRAP_U; u++) {
        const a = (u / STRAP_U) * Math.PI * 2;
        const cx = -1.78 - Math.cos(a) * 0.42;
        const cy = -0.34 + Math.sin(a) * 0.30;
        const cz = Math.sin(a * 2) * 0.07;
        const tx = Math.sin(a) * 0.42, ty = Math.cos(a) * 0.30;
        const tl = Math.hypot(tx, ty) || 1;
        const n1x = -ty / tl, n1y = tx / tl;
        const ring = [];
        for (let v = 0; v <= STRAP_V; v++) {
          const b = (v / STRAP_V) * Math.PI * 2;
          const rad = 0.048;
          const px = cx + n1x * Math.cos(b) * rad;
          const py = cy + n1y * Math.cos(b) * rad;
          const pz = cz + Math.sin(b) * rad;
          const braid = 0.14 + 0.07 * Math.sin(u * 4.5 + v * 2.0);
          ring.push(pushVert(px, py, pz, n1x * Math.cos(b), n1y * Math.cos(b), Math.sin(b), 0, 0, braid, braid + 0.01, braid + 0.03, 1, 0.0));
        }
        strapRings.push(ring);
      }
      for (let u = 0; u < STRAP_U; u++) {
        for (let v = 0; v < STRAP_V; v++) {
          addQuad(strapRings[u][v], strapRings[u + 1][v], strapRings[u + 1][v + 1], strapRings[u][v + 1]);
        }
      }

      // Upload Geometry & Textures to GPU ONCE
      function uploadBuf(arr, target = gl.ARRAY_BUFFER) {
        const b = gl.createBuffer();
        gl.bindBuffer(target, b);
        gl.bufferData(target, target === gl.ELEMENT_ARRAY_BUFFER ? new Uint16Array(arr) : new Float32Array(arr), gl.STATIC_DRAW);
        return b;
      }
      function uploadCanvasTex(cnv) {
        const tex = gl.createTexture();
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cnv);
        return tex;
      }

      camGL = {
        prog,
        posBuf: uploadBuf(pos),
        normBuf: uploadBuf(norm),
        uvBuf: uploadBuf(uv),
        colBuf: uploadBuf(col),
        matBuf: uploadBuf(mat),
        idxBuf: uploadBuf(idx, gl.ELEMENT_ARRAY_BUFFER),
        count: idx.length,
        frontTex: uploadCanvasTex(createCanonFrontTexture()),
        backTex: uploadCanvasTex(createCanonBackTexture()),
        topTex: uploadCanvasTex(createCanonTopTexture()),
        locs: {
          aPos: gl.getAttribLocation(prog, "aPos"),
          aNorm: gl.getAttribLocation(prog, "aNorm"),
          aUv: gl.getAttribLocation(prog, "aUv"),
          aCol: gl.getAttribLocation(prog, "aCol"),
          aMat: gl.getAttribLocation(prog, "aMat"),
          uMVP: gl.getUniformLocation(prog, "uMVP"),
          uModel: gl.getUniformLocation(prog, "uModel"),
          uFrontTex: gl.getUniformLocation(prog, "uFrontTex"),
          uBackTex: gl.getUniformLocation(prog, "uBackTex"),
          uTopTex: gl.getUniformLocation(prog, "uTopTex"),
          uTime: gl.getUniformLocation(prog, "uTime"),
        },
      };
    }

    // 2. Interactive 360° Drag-to-Orbit + Mouse Ripple Wave Spawner
    let lastRippleTime = 0;
    function spawnRipple(nx, ny, strength) {
      camRipples.push({ x: nx, y: ny, born: performance.now(), strength: clamp(strength, 0.35, 1.6) });
      if (camRipples.length > 10) camRipples.shift();
    }

    asciiCameraTrigger.addEventListener("pointerenter", () => { camHovering = true; });
    asciiCameraTrigger.addEventListener("pointerleave", () => {
      camHovering = false;
      camCursorPx.x = -999;
      camCursorPx.y = -999;
    });

    asciiCameraTrigger.addEventListener("pointerdown", (e) => {
      if (e.target.closest("#camFxToggleBtn, #camEnterLilyBtn")) return;
      camDragging = true;
      camDragMoved = 0;
      camDragStartX = e.clientX;
      camDragStartY = e.clientY;
      asciiCameraTrigger.classList.add("is-dragging");
      try { asciiCameraTrigger.setPointerCapture(e.pointerId); } catch {}
    });

    asciiCameraTrigger.addEventListener("pointermove", (e) => {
      const rect = asciiCameraCanvas.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * COLS;
      const ny = ((e.clientY - rect.top) / rect.height) * ROWS;
      const vx = nx - (camCursorPx.x < -500 ? nx : camCursorPx.x);
      const vy = ny - (camCursorPx.y < -500 ? ny : camCursorPx.y);
      camCursorPx.x = nx;
      camCursorPx.y = ny;
      camCursorPx.vx = vx;
      camCursorPx.vy = vy;

      const speed = Math.hypot(vx, vy);
      const now = performance.now();
      if (speed > 0.65 && now - lastRippleTime > 55) {
        spawnRipple(nx, ny, 0.55 + speed * 0.16);
        lastRippleTime = now;
      }

      if (camDragging) {
        const dx = e.clientX - camDragStartX;
        const dy = e.clientY - camDragStartY;
        camDragMoved += Math.abs(dx) + Math.abs(dy);
        camDragStartX = e.clientX;
        camDragStartY = e.clientY;
        camVelYaw = dx * 0.0115;
        camVelPitch = dy * 0.0085;
        camYaw += camVelYaw;
        camPitch = clamp(camPitch + camVelPitch, -1.15, 1.15);
      }
    });

    asciiCameraTrigger.addEventListener("pointerup", (e) => {
      if (!camDragging) return;
      camDragging = false;
      asciiCameraTrigger.classList.remove("is-dragging");
      try { asciiCameraTrigger.releasePointerCapture(e.pointerId); } catch {}
      // Short click (< 7px movement) opens the 3D Lily! Dragging orbits 360° smoothly!
      if (camDragMoved < 7 && !e.target.closest("#camFxToggleBtn")) {
        spawnRipple(camCursorPx.x, camCursorPx.y, 1.5);
        triggerCameraToFlowerTransition();
      }
    });

    asciiCameraTrigger.addEventListener("pointercancel", () => {
      camDragging = false;
      asciiCameraTrigger.classList.remove("is-dragging");
    });

    if (camEnterLilyBtn) {
      camEnterLilyBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        triggerCameraToFlowerTransition();
      });
    }

    if (camFxToggleBtn) {
      camFxToggleBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        camCodeMode = (camCodeMode + 1) % 3;
        const labels = ["CODE WAVE · ON", "CODE WAVE · RIM", "3D MODEL · PURE"];
        camFxToggleBtn.textContent = labels[camCodeMode];
        camFxToggleBtn.classList.toggle("is-subtle", camCodeMode > 0);
        camScrambleBoost = 0.8;
      });
    }

    // 3. Locked-60FPS 3D Camera + Flowing Mouse-Wave Code Renderer
    const RAMP = " .,:;+*?%S#@";
    const CODE_WAVE_CHARS = "01{}[]<>/\\*#+=~λ§≡";
    const W = asciiCameraCanvas.width;
    const H = asciiCameraCanvas.height;
    const cellW = W / COLS;
    const cellH = H / ROWS;
    let lastCodeDraw = 0;

    function renderCameraLoop(ts) {
      requestAnimationFrame(renderCameraLoop);
      if (homeView.hidden || isFlowerOpen()) return;

      // Inertial 360° Spin Physics + Gentle Showcase Auto-Orbit
      if (!camDragging) {
        camYaw += camVelYaw;
        camPitch = clamp(camPitch + camVelPitch, -1.15, 1.15);
        camVelYaw *= 0.92;
        camVelPitch *= 0.90;
        if (Math.abs(camVelYaw) < 0.0008) {
          camYaw += camHovering ? 0.0022 : 0.0052;
        }
      }
      if (camScrambleBoost > 0.01) camScrambleBoost *= 0.88;
      else camScrambleBoost = 0;

      // A. Render 360° WebGL Canon Prima Mini
      let mvp = null;
      if (gl && camGL) {
        gl.viewport(0, 0, camera3dCanvas.width, camera3dCanvas.height);
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        gl.enable(gl.DEPTH_TEST);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

        const floatY = Math.sin(ts * 0.0018) * 0.06;
        const aspect = camera3dCanvas.width / camera3dCanvas.height;
        const proj = mat4Perspective((34 * Math.PI) / 180, aspect, 0.5, 30.0);
        const view = mat4Translate(0.08, floatY, -5.25);
        const model = mat4Mul(mat4RotX(camPitch), mat4RotY(camYaw));
        mvp = mat4Mul(proj, mat4Mul(view, model));

        gl.useProgram(camGL.prog);
        gl.uniformMatrix4fv(camGL.locs.uMVP, false, mvp);
        gl.uniformMatrix4fv(camGL.locs.uModel, false, model);
        gl.uniform1f(camGL.locs.uTime, ts * 0.001);

        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, camGL.frontTex); gl.uniform1i(camGL.locs.uFrontTex, 0);
        gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, camGL.backTex);  gl.uniform1i(camGL.locs.uBackTex, 1);
        gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, camGL.topTex);   gl.uniform1i(camGL.locs.uTopTex, 2);

        const bindAttr = (buf, loc, size) => {
          gl.bindBuffer(gl.ARRAY_BUFFER, buf);
          gl.enableVertexAttribArray(loc);
          gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 0, 0);
        };
        bindAttr(camGL.posBuf, camGL.locs.aPos, 3);
        bindAttr(camGL.normBuf, camGL.locs.aNorm, 3);
        bindAttr(camGL.uvBuf, camGL.locs.aUv, 2);
        bindAttr(camGL.colBuf, camGL.locs.aCol, 4);
        bindAttr(camGL.matBuf, camGL.locs.aMat, 1);

        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, camGL.idxBuf);
        gl.drawElements(gl.TRIANGLES, camGL.count, gl.UNSIGNED_SHORT, 0);

        // Project the 3D Lens Center onto Screen % so the pulsing Cobalt Dot tracks 360°!
        if (camBlueLensDot) {
          const lensScreen = projectMat4Point([0.12, -0.04, 0.74], mvp, 100, 100);
          // Check front-facing visibility using rotated +Z normal
          const nzFront = Math.cos(camYaw) * Math.cos(camPitch);
          if (lensScreen && nzFront > 0.12) {
            camBlueLensDot.style.left = `${lensScreen.x.toFixed(2)}%`;
            camBlueLensDot.style.top = `${lensScreen.y.toFixed(2)}%`;
            camBlueLensDot.style.opacity = String(clamp((nzFront - 0.12) * 2.2, 0, 1));
          } else {
            camBlueLensDot.style.opacity = "0";
          }
        }
      }

      // B. Render Mouse-Reactive Dynamic Code Wave Synchronized to Live 3D Camera Silhouette
      if (ts - lastCodeDraw < 30) return;
      lastCodeDraw = ts;

      asciiCtx.clearRect(0, 0, W, H);
      if (camCodeMode === 2) return; // Pure 3D Glossy Studio Mode

      // Sample live 3D silhouette into tiny 68x52 grid (<0.15ms, zero CORS!)
      tinyCtx.clearRect(0, 0, COLS, ROWS);
      tinyCtx.drawImage(camera3dCanvas, 0, 0, COLS, ROWS);
      const pxData = tinyCtx.getImageData(0, 0, COLS, ROWS).data;

      // Prune expired mouse ripples (> 1.45s)
      const now = performance.now();
      while (camRipples.length && now - camRipples[0].born > 1450) camRipples.shift();

      // Project lens position into grid coords for electric cobalt highlight
      let lensGridX = COLS * 0.54, lensGridY = ROWS * 0.50;
      if (mvp) {
        const lp = projectMat4Point([0.12, -0.04, 0.74], mvp, COLS, ROWS);
        if (lp) { lensGridX = lp.x; lensGridY = lp.y; }
      }

      asciiCtx.font = `600 ${Math.floor(cellH * 0.94)}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
      asciiCtx.textAlign = "center";
      asciiCtx.textBaseline = "middle";

      const tSec = ts * 0.0028;
      const scanRow = ((ts * 0.022) % (ROWS + 14)) - 7;
      const tStep = Math.floor(ts / 95);

      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const off = (r * COLS + c) * 4;
          const a = pxData[off + 3];
          if (a < 28) continue;

          const lum = (pxData[off] * 0.299 + pxData[off + 1] * 0.587 + pxData[off + 2] * 0.114) / 255;
          const density = clamp(1.0 - lum * 0.85, 0.14, 1.0);

          // Edge detection for subtle rim mode (or silhouette rim glow!)
          const isEdge = (
            c === 0 || c === COLS - 1 || r === 0 || r === ROWS - 1 ||
            pxData[off - 1] < 28 || pxData[off + 7] < 28 ||
            pxData[off - COLS * 4 + 3] < 28 || pxData[off + COLS * 4 + 3] < 28
          );

          // Mouse proximity + dynamic fluid wake ripples!
          const mdx = c - camCursorPx.x;
          const mdy = r - camCursorPx.y;
          const mDist = Math.hypot(mdx, mdy);

          let waveDispX = 0;
          let waveDispY = 0;
          let waveEnergy = 0;

          // Continuous interactive magnetic wave around cursor
          if (camHovering && mDist < 24) {
            const falloff = Math.exp(-mDist * 0.11);
            const ringWave = Math.sin(mDist * 0.78 - tSec * 3.4) * falloff;
            const nx = mDist > 0.1 ? mdx / mDist : 0;
            const ny = mDist > 0.1 ? mdy / mDist : 0;
            waveDispX += nx * (ringWave * 6.5 + falloff * 5.2) + camCursorPx.vx * falloff * 0.45;
            waveDispY += ny * (ringWave * 6.5 + falloff * 5.2) + camCursorPx.vy * falloff * 0.45;
            waveEnergy += Math.abs(ringWave) * 1.15;
          }

          // Expanding circular ripples spawned along mouse movement path!
          for (let k = 0; k < camRipples.length; k++) {
            const rp = camRipples[k];
            const age = (now - rp.born) * 0.001;
            const rdx = c - rp.x;
            const rdy = r - rp.y;
            const rDist = Math.hypot(rdx, rdy);
            const front = age * 28.0;
            const delta = rDist - front;
            const envelope = Math.exp(-(delta * delta) / 24.0) * Math.max(0, 1 - age / 1.45) * rp.strength;
            if (envelope > 0.02) {
              const osc = Math.cos(delta * 0.72) * envelope;
              const inv = rDist > 0.1 ? 1 / rDist : 0;
              waveDispX += rdx * inv * osc * 8.0;
              waveDispY += rdy * inv * osc * 8.0;
              waveEnergy += envelope * 1.25;
            }
          }

          const scanBoost = Math.exp(-Math.pow((r - scanRow) * 0.36, 2)) * 0.55;
          const lensDist = Math.hypot(c - lensGridX, r - lensGridY);
          const nearLens = lensDist < 8.5;

          // In Subtle Rim Mode: only show glowing edges, scanline & mouse wave crests!
          if (camCodeMode === 1 && !isEdge && waveEnergy < 0.14 && scanBoost < 0.22 && !nearLens) continue;

          // Clarity window directly under cursor parts the code gracefully so glossy 3D camera shines through!
          let visibility = camHovering ? clamp((mDist - 5.5) / 11.5, 0.10, 0.92) : 0.72;
          if (camCodeMode === 1) visibility = clamp(visibility * 0.9 + waveEnergy * 0.65, 0.25, 0.98);
          if (waveEnergy > 0.22 || scanBoost > 0.28 || camScrambleBoost > 0.15) {
            visibility = Math.max(visibility, clamp(0.45 + waveEnergy * 0.65 + scanBoost * 0.5, 0.45, 0.98));
          }

          // Select kinetic character
          let ch;
          const hash = ((r * 37 + c * 19 + tStep) & 31);
          if (waveEnergy > 0.18 || scanBoost > 0.24 || camScrambleBoost > 0.12) {
            ch = CODE_WAVE_CHARS[(hash + Math.floor(waveEnergy * 12)) % CODE_WAVE_CHARS.length];
          } else {
            const rampIdx = clamp(Math.floor((density + Math.sin(c * 0.25 + r * 0.3 + tSec) * 0.08) * (RAMP.length - 1)), 1, RAMP.length - 1);
            ch = RAMP[rampIdx];
          }

          const alpha = clamp((0.26 + density * 0.64 + waveEnergy * 0.38 + scanBoost * 0.35) * visibility, 0.08, 0.98);
          if (waveEnergy > 0.38) {
            // Vivid Electric Cobalt-Cyan Crest!
            asciiCtx.fillStyle = `rgba(30, 91, 255, ${alpha.toFixed(2)})`;
          } else if (nearLens || scanBoost > 0.22 || isEdge) {
            asciiCtx.fillStyle = `rgba(42, 108, 255, ${(alpha * 0.92).toFixed(2)})`;
          } else {
            asciiCtx.fillStyle = `rgba(12, 16, 26, ${(alpha * 0.86).toFixed(2)})`;
          }

          const drawX = (c + 0.5) * cellW + waveDispX;
          const drawY = (r + 0.5) * cellH + waveDispY;
          asciiCtx.fillText(ch, drawX, drawY);
        }
      }
    }
    requestAnimationFrame(renderCameraLoop);
  }

  // ------------------------------------------------------------------------
  // 7B. HIGH-RES WEBGL 3D SCULPTURAL PORCELAIN-GLASS LILY (EXACT REFERENCE VIDEO!)
  // ------------------------------------------------------------------------
  const FLOWER_FLAT_PHOTOS = [];
  FLOWER_PETALS.forEach((petal, pIdx) => {
    petal.photos.forEach((src, localIdx) => {
      FLOWER_FLAT_PHOTOS.push({
        src,
        thumbSrc: `assets/flower-thumbs/l-${String(petal.thumbOffset + localIdx).padStart(2, "0")}.jpg`,
        petalIdx: pIdx,
        albumId: petal.albumId,
        subId: petal.subId,
        num: petal.num,
        title: petal.title,
        meta: petal.meta,
      });
    });
  });

  // 8 crisp photo frames inlaid along each curved sculptural lily petal (1 - 2 - 3 - 2 botanical rhythm!)
  const LILY_TILE_UVS = [
    { u0: 0.12, u1: 0.29, v0: -0.44, v1: 0.44 },
    { u0: 0.31, u1: 0.49, v0: -0.76, v1: -0.05 },
    { u0: 0.31, u1: 0.49, v0:  0.05, v1:  0.76 },
    { u0: 0.51, u1: 0.70, v0: -0.84, v1: -0.30 },
    { u0: 0.51, u1: 0.70, v0: -0.25, v1:  0.25 },
    { u0: 0.51, u1: 0.70, v0:  0.30, v1:  0.84 },
    { u0: 0.72, u1: 0.88, v0: -0.66, v1: -0.05 },
    { u0: 0.72, u1: 0.88, v0:  0.05, v1:  0.66 },
  ];

  // Shared 3D Lily Camera & Spring Bloom State
  let lilyYaw = -0.26;
  let lilyPitch = 0.88;
  let lilyTargetYaw = -0.26;
  let lilyTargetPitch = 0.88;
  let lilyCamDist = 6.2;
  let lilyTargetDist = 6.2;
  let lilyBloom = 0.06;
  let lilyTargetBloom = 1.0;
  let lilyHighlightAlbum = null;
  let lilyHoverTileIdx = -1;
  let lilyLastMVP = null;
  let lilyViewportW = window.innerWidth;
  let lilyViewportH = window.innerHeight;
  let lilyOpenState = false;

  let flowerDragging = false;
  let flowerDragMoved = 0;
  let flowerDragX = 0;
  let flowerDragY = 0;
  let flowerIsInside = false;
  let spotlightIdx = 0;

  function isFlowerOpen() { return lilyOpenState; }

  // Analytical 3D Lily Surface Point (Matches WebGL Vertex Shader 1:1 for Exact Hit-Testing!)
  function lilyPetalPointGL(petal, u, v, b) {
    const isOuter = petal.whorl === 1;
    const len = isOuter ? 2.95 : 2.72;
    const maxHalfW = isOuter ? 0.94 : 0.84;

    // Graceful organic lily silhouette: slender throat -> lush sculptural belly -> pointed curled tip
    const widthFactor = Math.pow(Math.sin(Math.pow(u, 0.72) * Math.PI), 0.72);
    const halfW = maxHalfW * widthFactor;

    const flare = (isOuter ? 1.08 : 0.94) * b;
    const r = 0.12 + len * (0.14 * u + 0.94 * flare * Math.pow(u, 1.10) - 0.10 * flare * Math.pow(u, 3.1));
    const yRise = len * (0.95 * u * (1.0 - 0.44 * flare) + 0.34 * flare * Math.sin(u * Math.PI * 0.96) - 0.28 * flare * Math.pow(u, 2.7));

    // Delicate concave cupping + central keel + soft natural petal-edge ripple
    const cup = (0.20 + 0.12 * (1.0 - b)) * (1.0 - v * v) * Math.sin(u * Math.PI);
    const ruffle = 0.025 * Math.sin(u * 13.0) * v * v * Math.sin(u * Math.PI);
    const midrib = 0.045 * (1.0 - Math.abs(v)) * Math.sin(u * Math.PI);

    const localR = r - cup * 0.25;
    const localY = yRise + cup * 0.52 - midrib + ruffle + (isOuter ? -0.07 : 0.05) - 0.55;
    const localX = v * halfW;

    const ang = (petal.angle * Math.PI) / 180;
    const ca = Math.cos(ang), sa = Math.sin(ang);
    return [
      localX * ca - localR * sa,
      localY,
      localX * sa + localR * ca,
    ];
  }

  function pointInQuad(px, py, q) {
    let inside = false;
    for (let i = 0, j = 3; i < 4; j = i++) {
      const xi = q[i].x, yi = q[i].y, xj = q[j].x, yj = q[j].y;
      if (((yi > py) !== (yj > py)) && (px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-7) + xi)) {
        inside = !inside;
      }
    }
    return inside;
  }

  function hitTestLilyTiles(mx, my) {
    if (!lilyLastMVP) return null;
    let best = null;
    let bestZ = Infinity;
    const effBloom = clamp(lilyBloom, 0.05, 1.05);
    for (let pIdx = 0; pIdx < FLOWER_PETALS.length; pIdx++) {
      const petal = FLOWER_PETALS[pIdx];
      for (let tIdx = 0; tIdx < LILY_TILE_UVS.length; tIdx++) {
        const uv = LILY_TILE_UVS[tIdx];
        const q = [
          projectMat4Point(lilyPetalPointGL(petal, uv.u0, uv.v0, effBloom), lilyLastMVP, lilyViewportW, lilyViewportH),
          projectMat4Point(lilyPetalPointGL(petal, uv.u0, uv.v1, effBloom), lilyLastMVP, lilyViewportW, lilyViewportH),
          projectMat4Point(lilyPetalPointGL(petal, uv.u1, uv.v1, effBloom), lilyLastMVP, lilyViewportW, lilyViewportH),
          projectMat4Point(lilyPetalPointGL(petal, uv.u1, uv.v0, effBloom), lilyLastMVP, lilyViewportW, lilyViewportH),
        ];
        if (!q[0] || !q[1] || !q[2] || !q[3]) continue;
        if (pointInQuad(mx, my, q)) {
          const avgZ = (q[0].z + q[1].z + q[2].z + q[3].z) * 0.25;
          if (avgZ < bestZ) {
            bestZ = avgZ;
            best = { flatIdx: petal.thumbOffset + tIdx, pIdx };
          }
        }
      }
    }
    return best;
  }

  function buildFlowerGallery() {
    flowerIndexList.innerHTML = "";
    ALBUMS.forEach((al, alIdx) => {
      const row = document.createElement("button");
      row.type = "button";
      row.className = "flower-index-row";
      row.dataset.albumId = al.id;
      const total = getAlbumTotalPhotos(al);
      row.innerHTML = `
        <span class="fi-num">${String(alIdx + 1).padStart(2, "0")}</span>
        <span class="fi-name">${escapeHtml(al.titleEn)}</span>
        <span class="fi-tag">${total} PHOTOS ↗</span>
      `;
      row.addEventListener("mouseenter", () => {
        lilyHighlightAlbum = al.id;
        const matchPetalIdx = FLOWER_PETALS.findIndex((p) => p.albumId === al.id);
        if (matchPetalIdx >= 0) {
          setFlowerReadout(matchPetalIdx);
          lilyTargetYaw = -((FLOWER_PETALS[matchPetalIdx].angle * Math.PI) / 180) + 0.12;
        }
      });
      row.addEventListener("mouseleave", () => { lilyHighlightAlbum = null; });
      row.addEventListener("click", () => openAlbumDetail(alIdx, "all"));
      flowerIndexList.appendChild(row);
    });
  }

  function setFlowerReadout(pIdx) {
    const p = FLOWER_PETALS[pIdx] || FLOWER_PETALS[0];
    flowerActiveNum.textContent = `( ${p.num} )`;
    flowerActiveTitle.textContent = p.title;
    flowerActiveSub.textContent = p.meta;
  }

  // Initialize & Pre-Warm High-Res GPU WebGL Sculptural Lily Engine ONCE at Page Load!
  let lilyGLState = null;
  function initWebGLLily() {
    if (!lilyCanvas) return;
    const gl = lilyCanvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: true });
    if (!gl) return;

    // 1. Petal Program (GPU Parametric Bloom + Analytical Normals + Porcelain Glass + Inlaid Glossy Photo Windows!)
    const petalVS = `
      attribute vec2 aUv;       // (u in 0..1, v in -1..1)
      attribute vec4 aMeta;     // x=angleRad, y=whorl(0/1), z=thumbOffset, w=petalIndex
      uniform mat4 uMVP;
      uniform mat4 uModel;
      uniform float uBloom;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vNorm;
      varying float vOffset;
      varying float vPetalIdx;

      vec3 evalPetal(float u, float v, float ang, float isOuter, float b) {
        float len = mix(2.72, 2.95, isOuter);
        float maxHalfW = mix(0.84, 0.94, isOuter);
        float uc = clamp(u, 0.001, 0.999);
        float widthFactor = pow(sin(pow(uc, 0.72) * 3.14159265), 0.72);
        float halfW = maxHalfW * widthFactor;

        float flare = mix(0.94, 1.08, isOuter) * b;
        float r = 0.12 + len * (0.14 * uc + 0.94 * flare * pow(uc, 1.10) - 0.10 * flare * pow(uc, 3.1));
        float yRise = len * (0.95 * uc * (1.0 - 0.44 * flare) + 0.34 * flare * sin(uc * 3.14159265 * 0.96) - 0.28 * flare * pow(uc, 2.7));

        float sU = sin(uc * 3.14159265);
        float cup = (0.20 + 0.12 * (1.0 - b)) * (1.0 - v * v) * sU;
        float ruffle = 0.025 * sin(uc * 13.0) * v * v * sU;
        float midrib = 0.045 * (1.0 - abs(v)) * sU;

        float localR = r - cup * 0.25;
        float localY = yRise + cup * 0.52 - midrib + ruffle + mix(0.05, -0.07, isOuter) - 0.55;
        float localX = v * halfW;

        float ca = cos(ang), sa = sin(ang);
        return vec3(localX * ca - localR * sa, localY, localX * sa + localR * ca);
      }

      void main() {
        float u = aUv.x;
        float v = aUv.y;
        float ang = aMeta.x;
        float isOuter = aMeta.y;

        vec3 p = evalPetal(u, v, ang, isOuter, uBloom);
        float eps = 0.014;
        vec3 pu = evalPetal(min(0.999, u + eps), v, ang, isOuter, uBloom) - evalPetal(max(0.001, u - eps), v, ang, isOuter, uBloom);
        vec3 pv = evalPetal(u, min(1.0, v + eps), ang, isOuter, uBloom) - evalPetal(u, max(-1.0, v - eps), ang, isOuter, uBloom);
        vec3 cN = cross(pv, pu);
        vec3 nLocal = normalize(length(cN) > 0.00001 ? cN : vec3(0.0, 1.0, 0.0));

        vUv = aUv;
        vOffset = aMeta.z;
        vPetalIdx = aMeta.w;
        vec4 wp = uModel * vec4(p, 1.0);
        vWorldPos = wp.xyz;
        vNorm = normalize(mat3(uModel) * nLocal);
        gl_Position = uMVP * vec4(p, 1.0);
      }
    `;

    const petalFS = `
      precision highp float;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      varying vec3 vNorm;
      varying float vOffset;
      varying float vPetalIdx;

      uniform sampler2D uAtlas;
      uniform float uHoverTile;
      uniform float uDimMask[6];
      uniform float uCamDist;

      // Clean rounded-box SDF in tile local coords [0..1]
      float tileMask(vec2 p, vec4 box, out vec2 localUv, out float borderDist) {
        vec2 sz = vec2(box.y - box.x, box.w - box.z);
        localUv = vec2((p.x - box.x) / sz.x, (p.y - box.z) / sz.y);
        vec2 q = abs(localUv - 0.5) - vec2(0.455, 0.455);
        float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 0.032;
        borderDist = d;
        return 1.0 - smoothstep(-0.008, 0.012, d);
      }

      void main() {
        vec3 N = normalize(vNorm);
        if (!gl_FrontFacing) N = -N;
        vec3 V = normalize(vec3(0.0, 0.0, uCamDist) - vWorldPos);

        // Soft Gallery Studio 3-Point Porcelain-Glass Lighting
        vec3 L1 = normalize(vec3(-0.45, 0.85, 0.78));
        vec3 L2 = normalize(vec3(0.75, 0.35, 0.52));
        vec3 L3 = normalize(vec3(0.0, -0.65, 0.45));
        float d1 = max(dot(N, L1), 0.0);
        float d2 = max(dot(N, L2), 0.0);
        float d3 = max(dot(N, L3), 0.0);
        vec3 H1 = normalize(L1 + V);
        float spec = pow(max(dot(N, H1), 0.0), 64.0);
        float fresnel = pow(1.0 - max(dot(N, V), 0.0), 2.6);

        // Translucent Cool-Porcelain Pearl Base (Matching Reference Video Frame 08!)
        float throatShadow = mix(0.78, 1.0, smoothstep(0.0, 0.28, vUv.x));
        float midribGroove = 1.0 - 0.055 * exp(-abs(vUv.y) * 9.0) * sin(vUv.x * 3.14159);
        float shade = (0.64 + 0.30 * d1 + 0.14 * d2 + 0.08 * d3) * throatShadow * midribGroove;
        vec3 porcelain = vec3(0.955, 0.968, 0.992) * shade;
        porcelain += vec3(0.76, 0.84, 0.98) * fresnel * 0.28;
        porcelain += vec3(1.0, 1.0, 1.0) * spec * 0.48;

        // Subtle cool-silver petal edge definition so white petal reads crisply on #FFFFFF white!
        float edgeRim = smoothstep(0.84, 0.99, abs(vUv.y)) + smoothstep(0.90, 0.995, vUv.x);
        porcelain = mix(porcelain, vec3(0.74, 0.80, 0.90), clamp(edgeRim, 0.0, 1.0) * 0.52);

        // Evaluate the 8 inlaid glossy photo frames on this petal
        float u = vUv.x;
        float v = vUv.y;
        float bestM = 0.0;
        float bestBorder = 1.0;
        vec2 bestLocal = vec2(0.5);
        float matchedTile = -1.0;

        vec2 luv; float bd; float m;
        // Tile 0 (throat)
        m = tileMask(vec2(u, v), vec4(0.12, 0.29, -0.44, 0.44), luv, bd);
        if (m > bestM || (bestM < 0.01 && bd < bestBorder)) { bestM = m; bestBorder = min(bestBorder, bd); if (m > 0.01) { bestLocal = luv; matchedTile = 0.0; } }
        // Tile 1 & 2 (lower belly)
        m = tileMask(vec2(u, v), vec4(0.31, 0.49, -0.76, -0.05), luv, bd);
        if (m > bestM || (bestM < 0.01 && bd < bestBorder)) { bestM = m; bestBorder = min(bestBorder, bd); if (m > 0.01) { bestLocal = luv; matchedTile = 1.0; } }
        m = tileMask(vec2(u, v), vec4(0.31, 0.49, 0.05, 0.76), luv, bd);
        if (m > bestM || (bestM < 0.01 && bd < bestBorder)) { bestM = m; bestBorder = min(bestBorder, bd); if (m > 0.01) { bestLocal = luv; matchedTile = 2.0; } }
        // Tile 3, 4, 5 (lush widest mid)
        m = tileMask(vec2(u, v), vec4(0.51, 0.70, -0.84, -0.30), luv, bd);
        if (m > bestM || (bestM < 0.01 && bd < bestBorder)) { bestM = m; bestBorder = min(bestBorder, bd); if (m > 0.01) { bestLocal = luv; matchedTile = 3.0; } }
        m = tileMask(vec2(u, v), vec4(0.51, 0.70, -0.25, 0.25), luv, bd);
        if (m > bestM || (bestM < 0.01 && bd < bestBorder)) { bestM = m; bestBorder = min(bestBorder, bd); if (m > 0.01) { bestLocal = luv; matchedTile = 4.0; } }
        m = tileMask(vec2(u, v), vec4(0.51, 0.70, 0.30, 0.84), luv, bd);
        if (m > bestM || (bestM < 0.01 && bd < bestBorder)) { bestM = m; bestBorder = min(bestBorder, bd); if (m > 0.01) { bestLocal = luv; matchedTile = 5.0; } }
        // Tile 6 & 7 (graceful upper taper)
        m = tileMask(vec2(u, v), vec4(0.72, 0.88, -0.66, -0.05), luv, bd);
        if (m > bestM || (bestM < 0.01 && bd < bestBorder)) { bestM = m; bestBorder = min(bestBorder, bd); if (m > 0.01) { bestLocal = luv; matchedTile = 6.0; } }
        m = tileMask(vec2(u, v), vec4(0.72, 0.88, 0.05, 0.66), luv, bd);
        if (m > bestM || (bestM < 0.01 && bd < bestBorder)) { bestM = m; bestBorder = min(bestBorder, bd); if (m > 0.01) { bestLocal = luv; matchedTile = 7.0; } }

        vec3 finalCol = porcelain;

        // Crisp recessed ceramic mullion shadow right around each inlaid photo window
        float bezelGlow = exp(-max(0.0, bestBorder) * 34.0);
        finalCol = mix(finalCol, vec3(0.76, 0.81, 0.90), bezelGlow * 0.28 * (1.0 - bestM));

        if (bestM > 0.01 && matchedTile >= 0.0) {
          float flatIdx = vOffset + matchedTile;
          float aCol = mod(flatIdx, 8.0);
          float aRow = floor(flatIdx / 8.0);
          // Map tile UV cleanly inside 2048x2048 POT atlas (8x6 tiles, each 0.125 x 0.125)
          vec2 padUv = clamp(bestLocal, 0.03, 0.97);
          vec2 atlasUv = vec2((aCol + padUv.y) * 0.125, (aRow + (1.0 - padUv.x)) * 0.125);
          vec3 photo = texture2D(uAtlas, atlasUv).rgb;
          // Preserve vivid crisp photo color with subtle glass sheen & recessed depth
          photo = photo * (0.86 + 0.18 * d1) + vec3(0.95, 0.98, 1.0) * spec * 0.16;

          // Subtle inner photo frame shadow
          float innerShadow = smoothstep(-0.055, 0.0, bestBorder);
          photo *= mix(1.0, 0.88, innerShadow);

          // Highlight hovered tile in vivid Electric Cobalt #1E5BFF!
          float isHov = 1.0 - step(0.5, abs(flatIdx - uHoverTile));
          if (isHov > 0.5) {
            float rimH = smoothstep(-0.075, -0.005, bestBorder);
            photo = mix(photo, vec3(0.118, 0.357, 1.0), rimH * 0.88);
            photo *= 1.07;
          }
          finalCol = mix(finalCol, photo, bestM);
        }

        // Apply chapter hover dimming smoothly
        float dim = 1.0;
        if (vPetalIdx < 0.5) dim = uDimMask[0];
        else if (vPetalIdx < 1.5) dim = uDimMask[1];
        else if (vPetalIdx < 2.5) dim = uDimMask[2];
        else if (vPetalIdx < 3.5) dim = uDimMask[3];
        else if (vPetalIdx < 4.5) dim = uDimMask[4];
        else dim = uDimMask[5];

        // Feather outer petal silhouette smoothly (zero jagged edges & zero depth-clipping!)
        float silAlpha = 1.0 - smoothstep(0.955, 1.0, abs(vUv.y));
        silAlpha *= 1.0 - smoothstep(0.97, 1.0, vUv.x);
        float alpha = clamp(silAlpha * mix(0.45, 0.97, dim), 0.0, 1.0);
        if (alpha < 0.05) discard;
        finalCol = mix(vec3(0.95, 0.96, 0.99), finalCol, mix(0.55, 1.0, dim));

        gl_FragColor = vec4(finalCol * alpha, alpha);
      }
    `;

    // 2. Botanical Stem & Stamens Program (Dark Sleek Chrome Stem + Pearlescent Stamens + Cobalt Anthers)
    const botVS = `
      attribute vec3 aPos;
      attribute vec3 aNorm;
      attribute vec4 aCol;
      uniform mat4 uMVP;
      uniform mat4 uModel;
      varying vec3 vNorm;
      varying vec3 vWorldPos;
      varying vec4 vCol;
      void main() {
        vec4 wp = uModel * vec4(aPos, 1.0);
        vWorldPos = wp.xyz;
        vNorm = normalize(mat3(uModel) * aNorm);
        vCol = aCol;
        gl_Position = uMVP * vec4(aPos, 1.0);
      }
    `;
    const botFS = `
      precision highp float;
      varying vec3 vNorm;
      varying vec3 vWorldPos;
      varying vec4 vCol;
      uniform float uCamDist;
      void main() {
        vec3 N = normalize(vNorm);
        vec3 V = normalize(vec3(0.0, 0.0, uCamDist) - vWorldPos);
        vec3 L1 = normalize(vec3(-0.4, 0.85, 0.8));
        vec3 L2 = normalize(vec3(0.8, 0.3, 0.5));
        float d1 = max(dot(N, L1), 0.0);
        float d2 = max(dot(N, L2), 0.0);
        float spec = pow(max(dot(N, normalize(L1 + V)), 0.0), 72.0);
        float fres = pow(1.0 - max(dot(N, V), 0.0), 2.8);
        vec3 col = vCol.rgb * (0.36 + 0.58 * d1 + 0.24 * d2) + vec3(1.0) * spec * 0.55 + vec3(0.35, 0.58, 1.0) * fres * 0.3;
        gl_FragColor = vec4(col * vCol.a, vCol.a);
      }
    `;

    const petalProg = compileGLProgram(gl, petalVS, petalFS);
    const botProg = compileGLProgram(gl, botVS, botFS);
    if (!petalProg || !botProg) return;

    // Build High-Res 44x24 Smooth Mesh for all 6 Petals (12,672 triangles on GPU!)
    const U_SEG = 44, V_SEG = 24;
    const pUvs = [], pMeta = [], pIdx = [];
    FLOWER_PETALS.forEach((petal, pIdxNum) => {
      const baseV = pUvs.length / 2;
      const angRad = (petal.angle * Math.PI) / 180;
      for (let iu = 0; iu <= U_SEG; iu++) {
        const u = iu / U_SEG;
        for (let iv = 0; iv <= V_SEG; iv++) {
          const v = -1 + (2 * iv) / V_SEG;
          pUvs.push(u, v);
          pMeta.push(angRad, petal.whorl, petal.thumbOffset, pIdxNum);
        }
      }
      const stride = V_SEG + 1;
      for (let iu = 0; iu < U_SEG; iu++) {
        for (let iv = 0; iv < V_SEG; iv++) {
          const a = baseV + iu * stride + iv;
          const b = a + 1;
          const c = a + stride + 1;
          const d = a + stride;
          pIdx.push(a, b, c, a, c, d);
        }
      }
    });

    // Build Sleek Curved Dark-Chrome Botanical Stem + 6 Arched Stamens + Cobalt Anthers
    const bPos = [], bNorm = [], bCol = [], bIdx = [];
    function pushBotVert(x, y, z, nx, ny, nz, r, g, b, a) {
      const i = bPos.length / 3;
      bPos.push(x, y, z);
      const l = Math.hypot(nx, ny, nz) || 1;
      bNorm.push(nx / l, ny / l, nz / l);
      bCol.push(r, g, b, a);
      return i;
    }
    function addTubePath(pts, radii, colFn, segs = 10) {
      const rings = [];
      for (let i = 0; i < pts.length; i++) {
        const p = pts[i];
        const prev = pts[Math.max(0, i - 1)];
        const next = pts[Math.min(pts.length - 1, i + 1)];
        let tx = next[0] - prev[0], ty = next[1] - prev[1], tz = next[2] - prev[2];
        const tl = Math.hypot(tx, ty, tz) || 1;
        tx /= tl; ty /= tl; tz /= tl;
        // Orthonormal frame
        const ref = Math.abs(ty) < 0.9 ? [0, 1, 0] : [1, 0, 0];
        let nx = ty * ref[2] - tz * ref[1], ny = tz * ref[0] - tx * ref[2], nz = tx * ref[1] - ty * ref[0];
        const nl = Math.hypot(nx, ny, nz) || 1;
        nx /= nl; ny /= nl; nz /= nl;
        const bx = ty * nz - tz * ny, by = tz * nx - tx * nz, bz = tx * ny - ty * nx;
        const rad = radii[i];
        const [cr, cg, cb, ca] = colFn(i / (pts.length - 1));
        const ring = [];
        for (let s = 0; s <= segs; s++) {
          const a = (s / segs) * Math.PI * 2;
          const c = Math.cos(a), sn = Math.sin(a);
          const dx = nx * c + bx * sn, dy = ny * c + by * sn, dz = nz * c + bz * sn;
          ring.push(pushBotVert(p[0] + dx * rad, p[1] + dy * rad, p[2] + dz * rad, dx, dy, dz, cr, cg, cb, ca));
        }
        rings.push(ring);
      }
      for (let i = 0; i < rings.length - 1; i++) {
        for (let s = 0; s < segs; s++) {
          bIdx.push(rings[i][s], rings[i + 1][s], rings[i + 1][s + 1], rings[i][s], rings[i + 1][s + 1], rings[i][s + 1]);
        }
      }
    }

    // Sleek Dark-Obsidian Chrome Stem curving cleanly down (matches reference video frame 08!)
    const stemPts = [], stemRads = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      stemPts.push([Math.sin(t * 1.55) * 0.24, -0.45 - t * 2.95, -t * 0.22]);
      stemRads.push(0.088 * (1 - t * 0.28));
    }
    addTubePath(stemPts, stemRads, (t) => [0.10 + t * 0.05, 0.13 + t * 0.06, 0.20 + t * 0.08, Math.max(0, 1 - Math.pow(t, 2.8))], 12);

    // 6 Graceful Curved Stamens + Sculptural Cobalt Pollen Anthers
    for (let s = 0; s < 6; s++) {
      const ang = ((s * 60 + 30) * Math.PI) / 180;
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const pts = [], rads = [];
      for (let k = 0; k <= 12; k++) {
        const t = k / 12;
        const radOut = 0.06 + Math.pow(t, 1.35) * 0.68;
        const y = -0.44 + t * 1.18 - Math.pow(t, 3.0) * 0.14;
        pts.push([ca * radOut, y, sa * radOut]);
        rads.push(0.017 * (1 - t * 0.25));
      }
      addTubePath(pts, rads, (t) => [0.76 - t * 0.12, 0.82 - t * 0.08, 0.92, 0.94], 7);

      // 3D Anther Capsule Tip in Electric Cobalt!
      const tip = pts[pts.length - 1];
      const aPts = [
        [tip[0] - sa * 0.065, tip[1] - 0.01, tip[2] + ca * 0.065],
        [tip[0],              tip[1] + 0.015, tip[2]],
        [tip[0] + sa * 0.065, tip[1] - 0.01, tip[2] - ca * 0.065],
      ];
      addTubePath(aPts, [0.012, 0.044, 0.012], () => [0.118, 0.357, 1.0, 1.0], 8);
    }

    const mkBuf = (arr, target = gl.ARRAY_BUFFER) => {
      const b = gl.createBuffer();
      gl.bindBuffer(target, b);
      gl.bufferData(target, target === gl.ELEMENT_ARRAY_BUFFER ? new Uint16Array(arr) : new Float32Array(arr), gl.STATIC_DRAW);
      return b;
    };

    // Upload Zero-CORS 2048x2048 Power-of-Two Photo Atlas ONCE at Boot!
    const atlasTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, atlasTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([235, 240, 248, 255]));
    if (window.LILY_ATLAS_DATAURL) {
      const atlasImg = new Image();
      atlasImg.onload = () => {
        gl.bindTexture(gl.TEXTURE_2D, atlasTex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlasImg);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.generateMipmap(gl.TEXTURE_2D);
        const aniso = gl.getExtension("EXT_texture_filter_anisotropic") || gl.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        if (aniso) {
          const maxA = gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
          gl.texParameterf(gl.TEXTURE_2D, aniso.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, maxA));
        }
        // Render 1 pre-warm frame so GPU pipelines are hot before user clicks!
        drawLilyWebGLFrame(performance.now(), true);
      };
      atlasImg.src = window.LILY_ATLAS_DATAURL;
    }

    lilyGLState = {
      gl,
      petalProg,
      botProg,
      atlasTex,
      pUvBuf: mkBuf(pUvs),
      pMetaBuf: mkBuf(pMeta),
      pIdxBuf: mkBuf(pIdx, gl.ELEMENT_ARRAY_BUFFER),
      pCount: pIdx.length,
      bPosBuf: mkBuf(bPos),
      bNormBuf: mkBuf(bNorm),
      bColBuf: mkBuf(bCol),
      bIdxBuf: mkBuf(bIdx, gl.ELEMENT_ARRAY_BUFFER),
      bCount: bIdx.length,
      pLoc: {
        aUv: gl.getAttribLocation(petalProg, "aUv"),
        aMeta: gl.getAttribLocation(petalProg, "aMeta"),
        uMVP: gl.getUniformLocation(petalProg, "uMVP"),
        uModel: gl.getUniformLocation(petalProg, "uModel"),
        uBloom: gl.getUniformLocation(petalProg, "uBloom"),
        uAtlas: gl.getUniformLocation(petalProg, "uAtlas"),
        uHoverTile: gl.getUniformLocation(petalProg, "uHoverTile"),
        uDimMask: gl.getUniformLocation(petalProg, "uDimMask") || gl.getUniformLocation(petalProg, "uDimMask[0]"),
        uCamDist: gl.getUniformLocation(petalProg, "uCamDist"),
      },
      bLoc: {
        aPos: gl.getAttribLocation(botProg, "aPos"),
        aNorm: gl.getAttribLocation(botProg, "aNorm"),
        aCol: gl.getAttribLocation(botProg, "aCol"),
        uMVP: gl.getUniformLocation(botProg, "uMVP"),
        uModel: gl.getUniformLocation(botProg, "uModel"),
        uCamDist: gl.getUniformLocation(botProg, "uCamDist"),
      },
    };
  }

  function resizeLilyCanvas() {
    if (!lilyCanvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    lilyViewportW = window.innerWidth;
    lilyViewportH = window.innerHeight;
    lilyCanvas.width = Math.round(lilyViewportW * dpr);
    lilyCanvas.height = Math.round(lilyViewportH * dpr);
  }
  window.addEventListener("resize", () => {
    resizeLilyCanvas();
    if (isFlowerOpen()) drawLilyWebGLFrame(performance.now(), true);
  });

  function drawLilyWebGLFrame(ts, force = false) {
    if (!lilyGLState) return;
    if (!force && (!isFlowerOpen() || !flowerSpotlight.hidden)) return;
    const { gl, petalProg, botProg, pLoc, bLoc } = lilyGLState;

    // Gentle orbital drift & silky spring damping
    if (!flowerDragging && !flowerIsInside && !lilyHighlightAlbum) {
      lilyTargetYaw += 0.0024;
    }
    lilyYaw += (lilyTargetYaw - lilyYaw) * 0.095;
    lilyPitch += (lilyTargetPitch - lilyPitch) * 0.095;
    lilyCamDist += (lilyTargetDist - lilyCamDist) * 0.095;
    lilyBloom += (lilyTargetBloom - lilyBloom) * 0.082;

    const breath = Math.sin(ts * 0.0014) * 0.016;
    const effBloom = clamp(lilyBloom + breath, 0.04, 1.04);

    gl.viewport(0, 0, lilyCanvas.width, lilyCanvas.height);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST);
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

    const aspect = lilyCanvas.width / lilyCanvas.height;
    const proj = mat4Perspective((40 * Math.PI) / 180, aspect, 0.2, 40.0);
    const shiftX = flowerIsInside ? 0.0 : -0.18;
    const shiftY = flowerIsInside ? -0.08 : -0.12;
    const view = mat4Translate(shiftX, shiftY, -lilyCamDist);
    const model = mat4Mul(mat4RotX(lilyPitch), mat4RotY(lilyYaw));
    const mvp = mat4Mul(proj, mat4Mul(view, model));
    lilyLastMVP = mvp;

    // Pass 1: Sleek Dark-Chrome Stem & 6 Cobalt-Tipped Stamens
    gl.useProgram(botProg);
    gl.uniformMatrix4fv(bLoc.uMVP, false, mvp);
    gl.uniformMatrix4fv(bLoc.uModel, false, model);
    gl.uniform1f(bLoc.uCamDist, lilyCamDist);
    const bindB = (buf, loc, sz) => {
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, sz, gl.FLOAT, false, 0, 0);
    };
    bindB(lilyGLState.bPosBuf, bLoc.aPos, 3);
    bindB(lilyGLState.bNormBuf, bLoc.aNorm, 3);
    bindB(lilyGLState.bColBuf, bLoc.aCol, 4);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, lilyGLState.bIdxBuf);
    gl.drawElements(gl.TRIANGLES, lilyGLState.bCount, gl.UNSIGNED_SHORT, 0);

    // Pass 2: 6 Sculptural Porcelain-Glass Lily Petals with 48 Crisp Inlaid Photo Frames
    gl.useProgram(petalProg);
    gl.uniformMatrix4fv(pLoc.uMVP, false, mvp);
    gl.uniformMatrix4fv(pLoc.uModel, false, model);
    gl.uniform1f(pLoc.uBloom, effBloom);
    gl.uniform1f(pLoc.uHoverTile, lilyHoverTileIdx);
    gl.uniform1f(pLoc.uCamDist, lilyCamDist);

    const dimArr = new Float32Array(6);
    for (let i = 0; i < 6; i++) {
      dimArr[i] = (!lilyHighlightAlbum || FLOWER_PETALS[i].albumId === lilyHighlightAlbum) ? 1.0 : 0.25;
    }
    gl.uniform1fv(pLoc.uDimMask, dimArr);

    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, lilyGLState.atlasTex);
    gl.uniform1i(pLoc.uAtlas, 0);

    bindB(lilyGLState.pUvBuf, pLoc.aUv, 2);
    bindB(lilyGLState.pMetaBuf, pLoc.aMeta, 4);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, lilyGLState.pIdxBuf);
    gl.drawElements(gl.TRIANGLES, lilyGLState.pCount, gl.UNSIGNED_SHORT, 0);
  }

  function renderLilyLoop(ts) {
    requestAnimationFrame(renderLilyLoop);
    drawLilyWebGLFrame(ts, false);
  }
  resizeLilyCanvas();
  initWebGLLily();
  requestAnimationFrame(renderLilyLoop);

  // Interactive Orbit, Hover Hit-Test, Click-to-Spotlight & Scroll Zoom on WebGL 3D Lily
  flowerStage.addEventListener("pointerdown", (e) => {
    flowerDragging = true;
    flowerDragMoved = 0;
    flowerDragX = e.clientX;
    flowerDragY = e.clientY;
  });

  window.addEventListener("pointermove", (e) => {
    if (flowerDragging) {
      const dx = e.clientX - flowerDragX;
      const dy = e.clientY - flowerDragY;
      flowerDragMoved += Math.abs(dx) + Math.abs(dy);
      flowerDragX = e.clientX;
      flowerDragY = e.clientY;
      lilyTargetYaw += dx * 0.0075;
      lilyTargetPitch = clamp(lilyTargetPitch + dy * 0.0055, -0.35, 1.32);
      return;
    }
    if (isFlowerOpen() && flowerSpotlight.hidden) {
      const rect = lilyCanvas.getBoundingClientRect();
      const hit = hitTestLilyTiles(e.clientX - rect.left, e.clientY - rect.top);
      if (hit) {
        lilyHoverTileIdx = hit.flatIdx;
        flowerStage.style.cursor = "pointer";
        setFlowerReadout(hit.pIdx);
      } else {
        lilyHoverTileIdx = -1;
        flowerStage.style.cursor = "grab";
      }
    }
  });

  window.addEventListener("pointerup", (e) => {
    if (!flowerDragging) return;
    flowerDragging = false;
    if (flowerDragMoved < 6 && isFlowerOpen() && flowerSpotlight.hidden) {
      const rect = lilyCanvas.getBoundingClientRect();
      const hit = hitTestLilyTiles(e.clientX - rect.left, e.clientY - rect.top);
      if (hit) openFlowerSpotlight(hit.flatIdx);
    }
  });

  flowerStage.addEventListener("wheel", (e) => {
    e.preventDefault();
    lilyTargetDist = clamp(lilyTargetDist + e.deltaY * 0.0045, 2.55, 8.8);
    flowerIsInside = lilyTargetDist < 3.85;
    flowerView.classList.toggle("is-inside", flowerIsInside);
    flowerStepBtn.textContent = flowerIsInside ? "STEP OUT ↙" : "STEP INSIDE ↗";
  }, { passive: false });

  flowerStepBtn.addEventListener("click", () => {
    flowerIsInside = !flowerIsInside;
    flowerView.classList.toggle("is-inside", flowerIsInside);
    if (flowerIsInside) {
      lilyTargetDist = 2.75;
      lilyTargetPitch = 1.12;
      flowerStepBtn.textContent = "STEP OUT ↙";
    } else {
      lilyTargetDist = 6.2;
      lilyTargetPitch = 0.88;
      flowerStepBtn.textContent = "STEP INSIDE ↗";
    }
  });

  // Zero-Lag Locked-60FPS GPU Shutter Flash + Expanding Cobalt-Blue Iris Portal -> Sculptural Lily!
  let transitionBusy = false;
  function setFlowerOpen(open, instant = false) {
    lilyOpenState = open;
    flowerView.setAttribute("aria-hidden", String(!open));
    if (open) {
      flowerView.classList.remove("is-closing");
      flowerView.classList.add("is-open");
      drawLilyWebGLFrame(performance.now(), true);
    } else {
      flowerView.classList.remove("is-open");
      if (!instant) {
        flowerView.classList.add("is-closing");
        setTimeout(() => flowerView.classList.remove("is-closing"), 440);
      } else {
        flowerView.classList.remove("is-closing");
      }
    }
  }

  function triggerCameraToFlowerTransition() {
    if (transitionBusy) return;
    transitionBusy = true;
    camScrambleBoost = 1.0;

    // Anchor expanding Cobalt-Blue Iris Portal directly onto the 3D Camera's Blue Lens!
    let originX = window.innerWidth * 0.76;
    let originY = window.innerHeight * 0.50;
    const anchorEl = camBlueLensDot && parseFloat(camBlueLensDot.style.opacity || "1") > 0.2 ? camBlueLensDot : asciiCameraTrigger;
    if (anchorEl) {
      const r = anchorEl.getBoundingClientRect();
      originX = r.left + r.width * 0.5;
      originY = r.top + r.height * 0.5;
    }
    const ox = `${Math.round(originX)}px`;
    const oy = `${Math.round(originY)}px`;
    irisPortal.style.setProperty("--iris-x", ox);
    irisPortal.style.setProperty("--iris-y", oy);
    flowerView.style.setProperty("--iris-x", ox);
    flowerView.style.setProperty("--iris-y", oy);

    // Prepare graceful unfurling bloom state BEFORE opening the GPU circular aperture (ZERO reflow!)
    flowerIsInside = false;
    flowerView.classList.remove("is-inside");
    flowerStepBtn.textContent = "STEP INSIDE ↗";
    lilyBloom = 0.08;
    lilyTargetBloom = 1.0;
    lilyCamDist = 7.8;
    lilyTargetDist = 6.2;
    lilyYaw = -0.82;
    lilyTargetYaw = -0.26;
    lilyPitch = 1.18;
    lilyTargetPitch = 0.88;
    lilyHighlightAlbum = null;
    lilyHoverTileIdx = -1;
    flowerSpotlight.hidden = true;
    setFlowerReadout(0);

    // Fire GPU Iris Ring + Clip-Path Aperture simultaneously on next rAF for butter-smooth 60FPS!
    irisPortal.classList.remove("is-active");
    void irisPortal.offsetWidth;
    irisPortal.classList.add("is-active");

    requestAnimationFrame(() => {
      detailView.hidden = true;
      setFlowerOpen(true);
    });

    setTimeout(() => {
      irisPortal.classList.remove("is-active");
      transitionBusy = false;
    }, 760);
  }

  asciiCameraTrigger.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); triggerCameraToFlowerTransition(); }
  });

  flowerBackHomeBtn.addEventListener("click", () => {
    flowerSpotlight.hidden = true;
    homeView.hidden = false;
    setFlowerOpen(false, false);
  });

  // 7C. Editorial Photo Spotlight (Inside 3D Lily Gallery)
  function openFlowerSpotlight(idx) {
    if (!FLOWER_FLAT_PHOTOS.length) return;
    const n = FLOWER_FLAT_PHOTOS.length;
    spotlightIdx = (idx + n) % n;
    const item = FLOWER_FLAT_PHOTOS[spotlightIdx];
    const prevItem = FLOWER_FLAT_PHOTOS[(spotlightIdx - 1 + n) % n];
    const nextItem = FLOWER_FLAT_PHOTOS[(spotlightIdx + 1) % n];

    spotlightCounter.textContent = `( ${String(spotlightIdx + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")} )`;
    spotlightMainImg.src = item.src;
    spotlightPrevThumb.src = prevItem.thumbSrc;
    spotlightNextThumb.src = nextItem.thumbSrc;
    spotlightKicker.textContent = `${item.num} · ${item.albumId.toUpperCase()}`;
    spotlightTitle.textContent = item.title;
    spotlightMetaLine.textContent = item.meta;
    spotlightMetaSub.textContent = "CLICK 'OPEN FULL ALBUM & DIARY' FOR COMPLETE ROLL, STICKERS & SOUNDTRACK";
    flowerSpotlight.hidden = false;
  }

  spotlightBackBtn.addEventListener("click", () => { flowerSpotlight.hidden = true; });
  spotlightPrevBtn.addEventListener("click", () => openFlowerSpotlight(spotlightIdx - 1));
  spotlightNextBtn.addEventListener("click", () => openFlowerSpotlight(spotlightIdx + 1));
  spotlightOpenAlbumBtn.addEventListener("click", () => {
    const item = FLOWER_FLAT_PHOTOS[spotlightIdx];
    const alIdx = ALBUMS.findIndex((a) => a.id === item.albumId);
    flowerSpotlight.hidden = true;
    openAlbumDetail(alIdx >= 0 ? alIdx : 0, "all");
  });

  // ------------------------------------------------------------------------
  // 8. GLOBAL BGM & ALBUM DETAIL SOUNDTRACK ENGINE
  // ------------------------------------------------------------------------
  bgmAudio.volume = 0.5;
  albumAudio.volume = 0.72;

  function syncBgmUI() {
    const playing = !bgmAudio.paused;
    audioToggleBtn.classList.toggle("is-playing", playing);
    audioToggleBtn.setAttribute("aria-pressed", String(playing));
    audioLabel.textContent = playing ? "TIMELESS · ON" : "SOUND OFF";

    detailAudioBtn.classList.toggle("is-playing", playing);
    detailAudioBtn.setAttribute("aria-pressed", String(playing));
    detailAudioLabel.textContent = playing ? "BGM ON" : "BGM OFF";

    if (flowerAudioBtn && flowerAudioLabel) {
      flowerAudioBtn.classList.toggle("is-playing", playing);
      flowerAudioBtn.setAttribute("aria-pressed", String(playing));
      flowerAudioLabel.textContent = playing ? "BGM ON" : "BGM OFF";
    }
  }

  function removeBgmUnlockListeners() {
    window.removeEventListener("pointerdown", unlockBgmOnGesture, true);
    window.removeEventListener("click", unlockBgmOnGesture, true);
    window.removeEventListener("keydown", unlockBgmOnGesture, true);
    window.removeEventListener("touchstart", unlockBgmOnGesture, true);
  }

  function resumeTimelessIfAllowed() {
    if (userMutedBgm) return;
    if (!shelfAudio.paused || !albumAudio.paused) return;
    const playingVid = Array.from(document.querySelectorAll("video")).some((v) => !v.paused && !v.muted);
    if (playingVid) return;
    if (bgmAudio.paused) {
      const p = bgmAudio.play();
      if (p && typeof p.then === "function") {
        p.then(() => {
          bgmUnlocked = true;
          removeBgmUnlockListeners();
          syncBgmUI();
        }).catch(() => {
          syncBgmUI();
        });
      }
    } else {
      bgmUnlocked = true;
      removeBgmUnlockListeners();
      syncBgmUI();
    }
  }

  function unlockBgmOnGesture(e) {
    if (bgmUnlocked || userMutedBgm) {
      if (bgmUnlocked) removeBgmUnlockListeners();
      return;
    }
    // Skip clicks that intentionally start an album song or toggle BGM directly (keep listeners alive otherwise!)
    if (e.target && e.target.closest("#audioToggleBtn, #detailAudioBtn, #flowerAudioBtn, .wheel-card, #spPlayBtn, #albumPlayBtn, #modalPlayAlbumBtn")) {
      return;
    }
    resumeTimelessIfAllowed();
  }
  window.addEventListener("pointerdown", unlockBgmOnGesture, true);
  window.addEventListener("click", unlockBgmOnGesture, true);
  window.addEventListener("keydown", unlockBgmOnGesture, true);
  window.addEventListener("touchstart", unlockBgmOnGesture, true);
  bgmAudio.addEventListener("canplay", () => {
    if (!bgmUnlocked && !userMutedBgm) resumeTimelessIfAllowed();
  });
  window.addEventListener("load", () => {
    if (!bgmUnlocked && !userMutedBgm) resumeTimelessIfAllowed();
  });

  async function toggleBgm() {
    if (bgmAudio.paused) {
      userMutedBgm = false;
      bgmUnlocked = true;
      removeBgmUnlockListeners();
      if (!shelfAudio.paused) pauseShelfTrack(false);
      if (!albumAudio.paused) pauseAlbumTrack(false);
      try { await bgmAudio.play(); syncBgmUI(); showToast("背景音乐已开启 · Timeless"); } catch {}
    } else {
      userMutedBgm = true;
      bgmAudio.pause();
      syncBgmUI();
    }
  }

  audioToggleBtn.addEventListener("click", (e) => { e.stopPropagation(); toggleBgm(); });
  detailAudioBtn.addEventListener("click", (e) => { e.stopPropagation(); toggleBgm(); });
  flowerAudioBtn.addEventListener("click", (e) => { e.stopPropagation(); toggleBgm(); });
  bgmAudio.addEventListener("play", syncBgmUI);
  bgmAudio.addEventListener("pause", syncBgmUI);

  function setupAlbumPlayer(album, sub) {
    pauseAlbumTrack(false);
    const st = (sub && sub.soundtrack) ? sub.soundtrack : album.soundtrack;
    albumTrackTitle.textContent = st.title;
    albumTrackArtist.textContent = st.artist;
    currentTrackBounds = { start: st.startSec || 0, end: st.endSec || 0 };

    if (st.coverType === "video") {
      albumCoverImg.hidden = true;
      albumCoverVideo.hidden = false;
      if (albumCoverVideo.getAttribute("src") !== st.src) albumCoverVideo.src = st.src;
      albumCoverVideo.onloadedmetadata = () => { albumCoverVideo.currentTime = st.coverFrameSec || 12; };
      if (albumCoverVideo.readyState >= 1) albumCoverVideo.currentTime = st.coverFrameSec || 12;
    } else {
      albumCoverVideo.hidden = true;
      albumCoverImg.hidden = false;
      albumCoverImg.src = st.coverSrc || album.cover;
    }

    if (albumAudio.getAttribute("src") !== st.src) {
      albumAudio.src = st.src;
      albumAudio.load();
    }

    const dur = currentTrackBounds.end > currentTrackBounds.start ? currentTrackBounds.end - currentTrackBounds.start : 0;
    albumSeekBar.value = 0;
    albumCurrentTime.textContent = "00:00";
    albumDurationTime.textContent = dur > 0 ? formatTime(dur) : "03:13";
  }

  function syncAlbumPlayerUI() {
    const playing = !albumAudio.paused;
    albumPlayerCard.classList.toggle("is-playing", playing);
    albumPlayIcon.textContent = playing ? "❚❚" : "▶";
    playerStatusDot.textContent = playing ? "PLAYING" : "STANDBY";
  }

  async function playAlbumTrack() {
    if (!bgmAudio.paused) bgmAudio.pause();
    if (!shelfAudio.paused) pauseShelfTrack(false);
    const { start, end } = currentTrackBounds;
    if (albumAudio.currentTime < start || (end > 0 && albumAudio.currentTime >= end - 0.5)) {
      albumAudio.currentTime = start;
    }
    try { await albumAudio.play(); syncAlbumPlayerUI(); } catch { showToast("音频加载中，请再点一次播放"); }
  }

  function pauseAlbumTrack(autoResumeBgm = false) {
    albumAudio.pause();
    syncAlbumPlayerUI();
    if (autoResumeBgm) resumeTimelessIfAllowed();
  }
  albumPlayBtn.addEventListener("click", () => { if (albumAudio.paused) playAlbumTrack(); else pauseAlbumTrack(true); });

  albumAudio.addEventListener("loadedmetadata", () => {
    const start = currentTrackBounds.start || 0;
    const end = currentTrackBounds.end > 0 ? currentTrackBounds.end : albumAudio.duration;
    albumDurationTime.textContent = formatTime(Math.max(0, end - start));
  });

  albumAudio.addEventListener("timeupdate", () => {
    const start = currentTrackBounds.start || 0;
    const end = currentTrackBounds.end > 0 ? currentTrackBounds.end : (albumAudio.duration || 1);
    const total = Math.max(1, end - start);
    if (albumAudio.currentTime >= end && end > 0) {
      albumAudio.pause();
      albumAudio.currentTime = start;
      syncAlbumPlayerUI();
      resumeTimelessIfAllowed();
      return;
    }
    const elapsed = Math.max(0, albumAudio.currentTime - start);
    albumCurrentTime.textContent = formatTime(elapsed);
    albumSeekBar.value = String(Math.min(100, (elapsed / total) * 100));
  });

  albumAudio.addEventListener("ended", () => {
    albumSeekBar.value = "0";
    albumCurrentTime.textContent = "00:00";
    syncAlbumPlayerUI();
    resumeTimelessIfAllowed();
  });

  albumSeekBar.addEventListener("input", () => {
    const start = currentTrackBounds.start || 0;
    const end = currentTrackBounds.end > 0 ? currentTrackBounds.end : (albumAudio.duration || 1);
    albumAudio.currentTime = start + (Number(albumSeekBar.value) / 100) * Math.max(1, end - start);
  });

  // ------------------------------------------------------------------------
  // 9. ALBUM DETAIL VIEW (Zero-Crop Photobook + Diary + Stickers + Guestbook)
  // ------------------------------------------------------------------------
  function getScopeKey() {
    const album = ALBUMS[activeAlbumIdx];
    return activeSubAlbumId === "all" ? album.id : `${album.id}__${activeSubAlbumId}`;
  }

  function getScopeLabel() {
    const album = ALBUMS[activeAlbumIdx];
    const sub = album.subAlbums && activeSubAlbumId !== "all" ? album.subAlbums.find((s) => s.id === activeSubAlbumId) : null;
    return sub ? `${album.titleEn} · ${sub.titleEn}` : album.titleEn;
  }

  function openAlbumDetail(idx, subId = "all") {
    const wasShelfPlaying = !shelfAudio.paused;
    pauseShelfTrack(false);
    activeAlbumIdx = (idx + ALBUMS.length) % ALBUMS.length;
    activeSubAlbumId = subId;
    selectedPinnedId = null;
    closePopDrawers();

    renderAlbumDetail();
    homeView.hidden = true;
    setFlowerOpen(false, true);
    detailView.hidden = false;
    window.scrollTo({ top: 0, behavior: "instant" });
    if (wasShelfPlaying) resumeTimelessIfAllowed();
  }

  function closeAlbumDetail() {
    pauseAlbumTrack(true);
    closePopDrawers();
    detailView.hidden = true;
    homeView.hidden = false;
    setFlowerOpen(true, true);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function renderAlbumDetail() {
    const album = ALBUMS[activeAlbumIdx];
    const sub = album.subAlbums && activeSubAlbumId !== "all" ? album.subAlbums.find((s) => s.id === activeSubAlbumId) : null;

    setupAlbumPlayer(album, sub);

    const total = getAlbumTotalPhotos(album);
    detailTopCounter.textContent = `ALBUM ${String(activeAlbumIdx + 1).padStart(2, "0")} / ${String(ALBUMS.length).padStart(2, "0")}`;
    detailKicker.textContent = `ARCHIVE ${String(activeAlbumIdx + 1).padStart(2, "0")} / ${String(ALBUMS.length).padStart(2, "0")} · ${album.time}`;
    detailTitleEn.textContent = sub ? `${album.titleEn} / ${sub.titleEn}` : album.titleEn;
    detailTitleCn.textContent = sub ? sub.titleCn : album.titleCn;
    detailLocation.textContent = sub ? `${album.titleEn} · ${sub.titleEn}` : album.location;
    detailTime.textContent = album.time;
    detailArchiveMeta.textContent = album.subAlbums ? `${total} PHOTOS · ${album.subAlbums.length} CHAPTERS` : `${total} PHOTOS`;

    if (album.headerArt) {
      heroArtCol.hidden = false;
      heroArtImg.src = album.headerArt;
      heroArtImg.alt = `${album.titleEn} 主题插画`;
      albumHeroBanner.classList.remove("no-art");
    } else {
      heroArtCol.hidden = true;
      albumHeroBanner.classList.add("no-art");
    }

    if (album.subAlbums && album.subAlbums.length) {
      subalbumsSection.hidden = false;
      subalbumAllBtn.classList.toggle("is-active", activeSubAlbumId === "all");
      subalbumsGrid.innerHTML = "";
      album.subAlbums.forEach((s) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = `subalbum-card ${activeSubAlbumId === s.id ? "is-active" : ""}`;
        card.innerHTML = `
          <div class="subalbum-thumb"><img src="${s.cover}" alt="${escapeHtml(s.titleCn)}" loading="lazy" /></div>
          <div class="subalbum-info"><strong>${escapeHtml(s.titleEn)}</strong><span>${escapeHtml(s.titleCn)} · ${s.photos.length}</span></div>
        `;
        card.addEventListener("click", () => {
          activeSubAlbumId = s.id;
          selectedPinnedId = null;
          renderAlbumDetail();
        });
        subalbumsGrid.appendChild(card);
      });
    } else {
      subalbumsSection.hidden = true;
    }

    if (sub) currentPhotosFlat = [...sub.photos];
    else if (album.subAlbums) currentPhotosFlat = album.subAlbums.flatMap((s) => s.photos);
    else currentPhotosFlat = [...(album.photos || [])];

    renderZeroCropPhotobook();
    renderStickerDrawer(album);
    renderDiaryAndStickers();
    renderGuestbook();
  }

  function buildPhotoRows(photoUrls) {
    const rows = [];
    let portraitBuf = [];
    photoUrls.forEach((src, flatIdx) => {
      if (LANDSCAPE_SET.has(src)) {
        if (portraitBuf.length === 2) { rows.push({ type: "portrait-pair", items: portraitBuf }); portraitBuf = []; }
        rows.push({ type: "landscape", items: [{ src, flatIdx }] });
      } else {
        portraitBuf.push({ src, flatIdx });
        if (portraitBuf.length === 2) { rows.push({ type: "portrait-pair", items: portraitBuf }); portraitBuf = []; }
      }
    });
    if (portraitBuf.length === 2) rows.push({ type: "portrait-pair", items: portraitBuf });
    else if (portraitBuf.length === 1) rows.push({ type: "portrait-single", items: portraitBuf });
    return rows;
  }

  function renderZeroCropPhotobook() {
    const notesStore = loadStore(PHOTO_NOTES_KEY);
    photobookWall.innerHTML = "";

    buildPhotoRows(currentPhotosFlat).forEach((row) => {
      const rowEl = document.createElement("div");
      rowEl.className = `pb-row pb-row--${row.type}`;

      row.items.forEach(({ src, flatIdx }) => {
        const fig = document.createElement("figure");
        fig.className = "pb-card";
        const savedNote = notesStore[src] || "";
        const isVideo = /\.mp4$/i.test(src);
        const posterAttr = isVideo ? `poster="${src.replace(/\.mp4$/i, ".jpg")}"` : "";
        const mediaHtml = isVideo
          ? `<video src="${src}" ${posterAttr} controls playsinline preload="metadata"></video><span class="video-badge-pill">LIVE VIDEO</span>`
          : `<img src="${src}" alt="" loading="lazy" />`;
        fig.innerHTML = `
          <div class="pb-img-wrap">
            ${mediaHtml}
            <button type="button" class="photo-note-trigger">${savedNote ? "编辑备注" : "+ 添加备注"}</button>
          </div>
          <div class="photo-user-note" ${savedNote ? "" : "hidden"}>${escapeHtml(savedNote)}</div>
          <div class="photo-note-editor" hidden>
            <input type="text" value="${escapeHtml(savedNote)}" placeholder="写下这张照片的记忆（留空则隐藏）" maxlength="120" />
            <button type="button">保存</button>
          </div>
        `;
        const imgWrap = fig.querySelector(".pb-img-wrap");
        const noteTrigger = fig.querySelector(".photo-note-trigger");
        const noteDisplay = fig.querySelector(".photo-user-note");
        const noteEditor = fig.querySelector(".photo-note-editor");
        const noteInput = noteEditor.querySelector("input");
        const noteSaveBtn = noteEditor.querySelector("button");

        if (isVideo) {
          const vidEl = fig.querySelector("video");
          vidEl.addEventListener("play", () => {
            if (!bgmAudio.paused) bgmAudio.pause();
            if (!shelfAudio.paused) pauseShelfTrack(false);
            if (!albumAudio.paused) pauseAlbumTrack(false);
          });
          vidEl.addEventListener("pause", () => resumeTimelessIfAllowed());
          vidEl.addEventListener("ended", () => resumeTimelessIfAllowed());
        } else {
          imgWrap.addEventListener("click", (e) => { if (e.target !== noteTrigger) openPhotoLightbox(flatIdx); });
        }
        const openEditor = (e) => { e.stopPropagation(); noteEditor.hidden = false; noteDisplay.hidden = true; noteInput.focus(); };
        noteTrigger.addEventListener("click", openEditor);
        noteDisplay.addEventListener("click", openEditor);

        const commitNote = () => {
          const val = noteInput.value.trim();
          const store = loadStore(PHOTO_NOTES_KEY);
          if (val) store[src] = val; else delete store[src];
          saveStore(PHOTO_NOTES_KEY, store);
          noteDisplay.textContent = val;
          noteDisplay.hidden = !val;
          noteEditor.hidden = true;
          noteTrigger.textContent = val ? "编辑备注" : "+ 添加备注";
        };
        noteSaveBtn.addEventListener("click", commitNote);
        noteInput.addEventListener("keydown", (e) => {
          if (e.key === "Enter") { e.preventDefault(); commitNote(); }
          if (e.key === "Escape") { noteEditor.hidden = true; noteDisplay.hidden = !noteDisplay.textContent; }
        });
        rowEl.appendChild(fig);
      });
      photobookWall.appendChild(rowEl);
    });
  }

  subalbumAllBtn.addEventListener("click", () => { activeSubAlbumId = "all"; selectedPinnedId = null; renderAlbumDetail(); });
  backGalleryBtn.addEventListener("click", closeAlbumDetail);
  closeProjectBtn.addEventListener("click", closeAlbumDetail);
  detailPrevBtn.addEventListener("click", () => openAlbumDetail(activeAlbumIdx - 1, "all"));
  detailNextBtn.addEventListener("click", () => openAlbumDetail(activeAlbumIdx + 1, "all"));

  // ------------------------------------------------------------------------
  // 10. UNIFIED DIARY, POP-OUT STICKERS, GOOGLE BLOBS & GUESTBOOK
  // ------------------------------------------------------------------------
  function closePopDrawers() {
    emojiDrawer.hidden = true;
    stickerDrawer.hidden = true;
    gbEmojiPopover.hidden = true;
    toggleEmojiDrawerBtn.classList.remove("is-open");
    toggleEmojiDrawerBtn.setAttribute("aria-expanded", "false");
    toggleStickerDrawerBtn.classList.remove("is-open");
    toggleStickerDrawerBtn.setAttribute("aria-expanded", "false");
  }

  toggleEmojiDrawerBtn.addEventListener("click", () => {
    const willOpen = emojiDrawer.hidden;
    closePopDrawers();
    if (willOpen) { emojiDrawer.hidden = false; toggleEmojiDrawerBtn.classList.add("is-open"); toggleEmojiDrawerBtn.setAttribute("aria-expanded", "true"); }
  });
  toggleStickerDrawerBtn.addEventListener("click", () => {
    const willOpen = stickerDrawer.hidden;
    closePopDrawers();
    if (willOpen) { stickerDrawer.hidden = false; toggleStickerDrawerBtn.classList.add("is-open"); toggleStickerDrawerBtn.setAttribute("aria-expanded", "true"); }
  });

  function initEmojiDrawer() {
    emojiCategoryTabs.innerHTML = "";
    EMOJI_CATEGORIES.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `drawer-tab-btn ${cat.id === activeEmojiCatId ? "is-active" : ""}`;
      btn.textContent = cat.label;
      btn.addEventListener("click", () => {
        activeEmojiCatId = cat.id;
        emojiCategoryTabs.querySelectorAll(".drawer-tab-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
        renderEmojiDrawerBody();
      });
      emojiCategoryTabs.appendChild(btn);
    });
    renderEmojiDrawerBody();

    gbEmojiPopover.innerHTML = "";
    EMOJI_CATEGORIES.filter((c) => c.type === "unicode").forEach((c) => {
      c.items.forEach((em) => {
        const b = document.createElement("button");
        b.type = "button"; b.className = "emoji-pick-btn"; b.textContent = em;
        b.addEventListener("click", () => insertAtCursor(gbMessage, em));
        gbEmojiPopover.appendChild(b);
      });
    });
  }

  function renderEmojiDrawerBody() {
    const cat = EMOJI_CATEGORIES.find((c) => c.id === activeEmojiCatId) || EMOJI_CATEGORIES[0];
    emojiDrawerBody.innerHTML = "";
    if (cat.type === "blobs") {
      cat.items.forEach((blob) => {
        const btn = document.createElement("button");
        btn.type = "button"; btn.className = "gblob-pick-btn";
        btn.innerHTML = `<img src="${blob.src}" alt="${escapeHtml(blob.label)}" /><span>${escapeHtml(blob.label)}</span>`;
        btn.addEventListener("click", () => { addPinnedItem({ type: "gblob", src: blob.src }); showToast(`已贴上「${blob.label}」`); });
        emojiDrawerBody.appendChild(btn);
      });
    } else {
      cat.items.forEach((em) => {
        const btn = document.createElement("button");
        btn.type = "button"; btn.className = "emoji-pick-btn"; btn.textContent = em;
        btn.addEventListener("click", () => { insertAtCursor(diaryTextarea, em); persistDiaryText(); });
        emojiDrawerBody.appendChild(btn);
      });
    }
  }

  function insertAtCursor(textarea, text) {
    const start = textarea.selectionStart ?? textarea.value.length;
    const end = textarea.selectionEnd ?? textarea.value.length;
    textarea.value = textarea.value.slice(0, start) + text + textarea.value.slice(end);
    textarea.focus();
    textarea.selectionStart = textarea.selectionEnd = start + text.length;
  }

  function renderStickerDrawer(album) {
    const list = album.stickers || JAPAN_STICKERS;
    stickerDrawerLabel.textContent = `DIE-CUT STICKERS · 异形贴纸 (${list.length})`;
    stickerDrawerGrid.innerHTML = "";
    list.forEach((st) => {
      const btn = document.createElement("button");
      btn.type = "button"; btn.className = "sticker-pick-btn";
      btn.innerHTML = `<img src="${st.src}" alt="${escapeHtml(st.label)}" loading="lazy" /><span>${escapeHtml(st.label)}</span>`;
      btn.addEventListener("click", () => { addPinnedItem({ type: "sticker", src: st.src }); showToast(`已贴上异形贴纸「${st.label}」`); });
      stickerDrawerGrid.appendChild(btn);
    });
  }

  function getDefaultNoteForCurrentScope() {
    const album = ALBUMS[activeAlbumIdx];
    const sub = album.subAlbums && activeSubAlbumId !== "all" ? album.subAlbums.find((s) => s.id === activeSubAlbumId) : null;
    return (sub && sub.defaultNote) ? sub.defaultNote : (album.defaultNote || "");
  }

  function persistDiaryText() {
    const store = loadStore(DIARY_KEY);
    store[getScopeKey()] = diaryTextarea.value;
    saveStore(DIARY_KEY, store);
    diarySaveIndicator.textContent = "已保存";
  }

  diaryTextarea.addEventListener("input", () => {
    if (!isOwnerMode) return;
    diarySaveIndicator.textContent = "保存中...";
    autoGrowDiary();
    clearTimeout(diarySaveTimer);
    diarySaveTimer = setTimeout(persistDiaryText, 350);
  });

  function autoGrowDiary() {
    diaryTextarea.style.height = "auto";
    const nextH = Math.max(540, diaryTextarea.scrollHeight + 140);
    diaryTextarea.style.height = `${nextH}px`;
    diarySheet.style.minHeight = `${nextH}px`;
  }

  function getPinnedItems() {
    const scopeKey = getScopeKey();
    const album = ALBUMS[activeAlbumIdx];
    const store = loadStore(DIARY_STICKERS_KEY);
    if (Array.isArray(store[scopeKey])) return store[scopeKey];
    if (activeSubAlbumId === "all" && album.defaultStickers) return album.defaultStickers.map((x) => ({ ...x }));
    return [];
  }

  function savePinnedItems(items) {
    const store = loadStore(DIARY_STICKERS_KEY);
    store[getScopeKey()] = items;
    saveStore(DIARY_STICKERS_KEY, store);
  }

  function addPinnedItem(payload) {
    const items = getPinnedItems();
    const maxZ = items.reduce((m, i) => Math.max(m, i.z || 1), 1);
    const w = diarySheet.clientWidth || 320;
    const h = diarySheet.clientHeight || 540;
    const newItem = {
      id: `pin-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      ...payload,
      x: Math.round(24 + Math.random() * Math.max(60, w - 140)),
      y: Math.round(Math.min(h - 150, 260 + Math.random() * 140)),
      rot: Math.round((Math.random() - 0.5) * 18),
      scale: 1,
      z: maxZ + 1,
    };
    items.push(newItem);
    savePinnedItems(items);
    selectedPinnedId = newItem.id;
    renderPinnedLayer();
  }

  function renderDiaryAndStickers() {
    const scopeKey = getScopeKey();
    diaryScopePill.textContent = getScopeLabel();
    const diaryStore = loadStore(DIARY_KEY);
    diaryTextarea.value = diaryStore[scopeKey] !== undefined ? diaryStore[scopeKey] : getDefaultNoteForCurrentScope();
    diarySaveIndicator.textContent = "已自动保存";
    autoGrowDiary();
    renderPinnedLayer();
  }

  function renderPinnedLayer() {
    const items = getPinnedItems();
    diaryStickerLayer.innerHTML = "";
    items.forEach((item) => {
      const el = document.createElement("div");
      el.className = `pinned-item pinned-item--${item.type} ${item.id === selectedPinnedId ? "is-selected" : ""}`;
      el.style.left = `${item.x}px`; el.style.top = `${item.y}px`;
      el.style.zIndex = String(item.z || 1);
      el.style.transform = `rotate(${item.rot || 0}deg) scale(${item.scale || 1})`;
      el.innerHTML = `<img src="${item.src}" alt="" draggable="false" />`;

      el.addEventListener("pointerdown", (e) => {
        e.stopPropagation();
        selectedPinnedId = item.id;
        syncStickerEditBar();
        diaryStickerLayer.querySelectorAll(".pinned-item").forEach((n) => n.classList.remove("is-selected"));
        el.classList.add("is-selected");
        const startX = e.clientX, startY = e.clientY, origX = item.x, origY = item.y;
        el.setPointerCapture(e.pointerId);
        const onMove = (me) => {
          item.x = Math.round(origX + (me.clientX - startX));
          item.y = Math.round(origY + (me.clientY - startY));
          el.style.left = `${item.x}px`; el.style.top = `${item.y}px`;
        };
        const onUp = () => {
          el.removeEventListener("pointermove", onMove);
          el.removeEventListener("pointerup", onUp);
          savePinnedItems(getPinnedItems().map((it) => (it.id === item.id ? { ...it, x: item.x, y: item.y } : it)));
        };
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerup", onUp);
      });
      diaryStickerLayer.appendChild(el);
    });
    syncStickerEditBar();
  }

  function syncStickerEditBar() { stickerEditBar.hidden = !getPinnedItems().some((i) => i.id === selectedPinnedId); }
  diaryTextarea.addEventListener("focus", () => {
    selectedPinnedId = null;
    diaryStickerLayer.querySelectorAll(".pinned-item").forEach((n) => n.classList.remove("is-selected"));
    syncStickerEditBar();
  });

  function mutateSelectedSticker(fn) {
    if (!selectedPinnedId) return;
    savePinnedItems(fn(getPinnedItems()));
    renderPinnedLayer();
  }
  stRotL.addEventListener("click", () => mutateSelectedSticker((l) => l.map((i) => i.id === selectedPinnedId ? { ...i, rot: (i.rot || 0) - 10 } : i)));
  stRotR.addEventListener("click", () => mutateSelectedSticker((l) => l.map((i) => i.id === selectedPinnedId ? { ...i, rot: (i.rot || 0) + 10 } : i)));
  stSmall.addEventListener("click", () => mutateSelectedSticker((l) => l.map((i) => i.id === selectedPinnedId ? { ...i, scale: clamp((i.scale || 1) - 0.12, 0.45, 2.2) } : i)));
  stBig.addEventListener("click", () => mutateSelectedSticker((l) => l.map((i) => i.id === selectedPinnedId ? { ...i, scale: clamp((i.scale || 1) + 0.12, 0.45, 2.2) } : i)));
  stTop.addEventListener("click", () => mutateSelectedSticker((l) => { const mz = l.reduce((m, i) => Math.max(m, i.z || 1), 1); return l.map((i) => i.id === selectedPinnedId ? { ...i, z: mz + 1 } : i); }));
  stDel.addEventListener("click", () => { mutateSelectedSticker((l) => l.filter((i) => i.id !== selectedPinnedId)); selectedPinnedId = null; syncStickerEditBar(); });
  resetStickersBtn.addEventListener("click", () => { const s = loadStore(DIARY_STICKERS_KEY); delete s[getScopeKey()]; saveStore(DIARY_STICKERS_KEY, s); selectedPinnedId = null; renderPinnedLayer(); showToast("已重置本页贴纸"); });

  diaryPolaroidInput.addEventListener("change", async (e) => {
    const files = Array.from(e.target.files || []).filter((f) => f.type.startsWith("image/"));
    for (const f of files) {
      try { addPinnedItem({ type: "polaroid", src: await compressFileToDataUrl(f, 520) }); } catch {}
    }
    diaryPolaroidInput.value = "";
    if (files.length) showToast(`已贴入 ${files.length} 张生活拍立得`);
  });

  // Guestbook
  toggleGbEmojiBtn.addEventListener("click", () => { gbEmojiPopover.hidden = !gbEmojiPopover.hidden; });
  function formatNow() {
    const d = new Date(), p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
  }

  function renderGuestbook() {
    const scopeKey = getScopeKey();
    const store = loadStore(GUESTBOOK_KEY);
    const entries = Array.isArray(store[scopeKey]) ? store[scopeKey] : [];
    guestbookScopePill.textContent = getScopeLabel();
    guestbookCountBadge.textContent = `${entries.length} 条`;
    guestbookList.innerHTML = "";
    if (!entries.length) {
      guestbookList.innerHTML = `<div class="gb-empty">「${escapeHtml(getScopeLabel())}」暂时还没有留言，来留下第一条足迹吧 ✦</div>`;
      return;
    }
    entries.forEach((entry) => {
      const item = document.createElement("div");
      item.className = "gb-item";
      const isOwner = entry.role === "owner";
      item.innerHTML = `
        <div class="gb-item-head">
          <div><span class="gb-author">${escapeHtml(entry.author)}</span><span class="gb-role ${isOwner ? "gb-role--owner" : ""}">${isOwner ? "OWNER" : "VISITOR"}</span></div>
          <div class="gb-meta-actions"><span class="gb-time">${escapeHtml(entry.time)}</span><button type="button" class="gb-action-btn" data-edit>编辑</button><button type="button" class="gb-action-btn" data-del>删除</button></div>
        </div>
        <p class="gb-body">${escapeHtml(entry.message)}</p>
      `;
      item.querySelector("[data-del]").addEventListener("click", () => {
        const s = loadStore(GUESTBOOK_KEY);
        s[scopeKey] = (s[scopeKey] || []).filter((m) => m.id !== entry.id);
        saveStore(GUESTBOOK_KEY, s);
        renderGuestbook();
      });
      item.querySelector("[data-edit]").addEventListener("click", () => {
        const bodyEl = item.querySelector(".gb-body");
        if (item.querySelector(".gb-edit-box")) return;
        bodyEl.hidden = true;
        const box = document.createElement("div");
        box.className = "gb-edit-box";
        box.innerHTML = `<textarea rows="3">${escapeHtml(entry.message)}</textarea><div class="editor-actions"><button type="button" class="outline-btn" data-cancel>取消</button><button type="button" class="solid-btn" data-save>保存</button></div>`;
        box.querySelector("[data-cancel]").addEventListener("click", () => { box.remove(); bodyEl.hidden = false; });
        box.querySelector("[data-save]").addEventListener("click", () => {
          const val = box.querySelector("textarea").value.trim();
          if (!val) return;
          const s = loadStore(GUESTBOOK_KEY);
          s[scopeKey] = (s[scopeKey] || []).map((m) => m.id === entry.id ? { ...m, message: val, time: `${formatNow()} (已编辑)` } : m);
          saveStore(GUESTBOOK_KEY, s);
          renderGuestbook();
        });
        item.appendChild(box);
      });
      guestbookList.appendChild(item);
    });
  }

  guestbookForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const author = gbAuthor.value.trim(), message = gbMessage.value.trim();
    if (!author || !message) return;
    const scopeKey = getScopeKey();
    const store = loadStore(GUESTBOOK_KEY);
    if (!Array.isArray(store[scopeKey])) store[scopeKey] = [];
    store[scopeKey].unshift({ id: `gb-${Date.now()}`, author, role: gbRole.value, message, time: formatNow() });
    saveStore(GUESTBOOK_KEY, store);
    gbMessage.value = "";
    gbEmojiPopover.hidden = true;
    renderGuestbook();
    showToast("留言已发布");
  });

  // ------------------------------------------------------------------------
  // 11. Lightbox & Profile Editor
  // ------------------------------------------------------------------------
  function openPhotoLightbox(idx, step = 1) {
    if (!currentPhotosFlat.length) return;
    let tries = 0;
    let next = (idx + currentPhotosFlat.length) % currentPhotosFlat.length;
    while (/\.mp4$/i.test(currentPhotosFlat[next]) && tries < currentPhotosFlat.length) {
      next = (next + step + currentPhotosFlat.length) % currentPhotosFlat.length;
      tries++;
    }
    if (/\.mp4$/i.test(currentPhotosFlat[next])) return;
    currentLightboxIdx = next;
    const src = currentPhotosFlat[currentLightboxIdx];
    const notesStore = loadStore(PHOTO_NOTES_KEY);
    lightboxImg.src = src;
    lightboxCap.textContent = notesStore[src] || "";
    photoLightbox.hidden = false;
  }
  function closePhotoLightbox() { photoLightbox.hidden = true; }
  lightboxClose.addEventListener("click", closePhotoLightbox);
  photoLightbox.addEventListener("click", (e) => { if (e.target === photoLightbox) closePhotoLightbox(); });
  lightboxPrev.addEventListener("click", () => openPhotoLightbox(currentLightboxIdx - 1, -1));
  lightboxNext.addEventListener("click", () => openPhotoLightbox(currentLightboxIdx + 1, 1));

  function loadProfile() { return { ...DEFAULT_PROFILE, ...loadStore(PROFILE_KEY) }; }
  function applyProfile(profile) {
    document.querySelectorAll("[data-editable]").forEach((el) => {
      const k = el.dataset.editable;
      if (profile[k] !== undefined) el.textContent = profile[k];
    });
    document.title = `${profile.name} — Personal Archive`;
  }

  openProfileBtn.addEventListener("click", () => {
    if (!isOwnerMode) return;
    const p = loadProfile();
    Object.keys(p).forEach((k) => { if (profileForm.elements[k]) profileForm.elements[k].value = p[k]; });
    profileModal.hidden = false;
  });
  profileForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const updated = { ...loadProfile() };
    for (const [k, v] of new FormData(profileForm).entries()) {
      const val = String(v).trim();
      if (val) updated[k] = val;
    }
    saveStore(PROFILE_KEY, updated);
    applyProfile(updated);
    profileModal.hidden = true;
    showToast("个人信息已保存");
  });
  resetProfileBtn.addEventListener("click", () => {
    localStorage.removeItem(PROFILE_KEY);
    applyProfile(DEFAULT_PROFILE);
    profileModal.hidden = true;
    showToast("已恢复默认信息");
  });
  copyEmailBtn.addEventListener("click", () => {
    const email = copyEmailBtn.textContent.trim();
    if (navigator.clipboard) navigator.clipboard.writeText(email).catch(() => {});
    showToast(`邮箱 ${email} 已复制`);
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "e") {
      e.preventDefault();
      promptOwnerUnlock();
      return;
    }
    if (readerOpenState) {
      if (e.target && e.target.closest("textarea, input")) return;
      if (e.key === "Escape") {
        if ((wrTocDrawer && !wrTocDrawer.hidden) || (wrNotesDrawer && !wrNotesDrawer.hidden)) closeBookDrawers();
        else closeBookReader();
      }
      if (e.key === "ArrowLeft" && bookReaderOverlay.classList.contains("mode-read")) goToChapter(activeChapterIdx - 1);
      if (e.key === "ArrowRight" && bookReaderOverlay.classList.contains("mode-read")) goToChapter(activeChapterIdx + 1);
      return;
    }
    if (!photoLightbox.hidden) {
      if (e.key === "Escape") closePhotoLightbox();
      if (e.key === "ArrowLeft") openPhotoLightbox(currentLightboxIdx - 1, -1);
      if (e.key === "ArrowRight") openPhotoLightbox(currentLightboxIdx + 1, 1);
    } else if (!flowerSpotlight.hidden) {
      if (e.key === "Escape") flowerSpotlight.hidden = true;
      if (e.key === "ArrowLeft") openFlowerSpotlight(spotlightIdx - 1);
      if (e.key === "ArrowRight") openFlowerSpotlight(spotlightIdx + 1);
    } else if (e.key === "Escape") {
      [addAlbumModal, viewAlbumModal, addBookModal, viewBookModal, profileModal, lrcModal].forEach((m) => { m.hidden = true; });
    }
  });

  // ------------------------------------------------------------------------
  // 12. Boot (Auto-Start Timeless BGM + Live ASCII Camera + 3D Photo Flower!)
  // ------------------------------------------------------------------------
  applyProfile(loadProfile());
  applyOwnerMode(false);
  const initialAlbums = getShelfAlbums();
  loadShelfPlayerDisplay(initialAlbums[0]);
  renderAlbumWheel();
  renderBookRack();
  initAsciiFilmCamera();
  buildFlowerGallery();
  initEmojiDrawer();
  syncBgmUI();
  // Immediately attempt to auto-start Timeless BGM on site load (with first-gesture fallback above)
  resumeTimelessIfAllowed();
})();
