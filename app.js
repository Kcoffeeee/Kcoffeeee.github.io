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

  // Tencent Cloud COS (ap-shanghai) high-speed lossless media origin for mainland China direct access
  const COS_MEDIA_ORIGIN = "https://kcoffeeee-1591307770.cos.ap-shanghai.myqcloud.com";
  const USE_COS_MEDIA = !(
    location.protocol === "file:" ||
    /^(localhost|127\.0\.0\.1|0\.0\.0\.0|\[::1\])$/i.test(location.hostname)
  );
  function cosUrl(rawSrc) {
    if (!rawSrc || typeof rawSrc !== "string") return rawSrc || "";
    if (!USE_COS_MEDIA) return rawSrc;
    if (/^https?:\/\//i.test(rawSrc) || /^data:/i.test(rawSrc) || /^blob:/i.test(rawSrc)) return rawSrc;
    const clean = rawSrc.replace(/^\.?\//, "");
    if (clean.startsWith("assets/")) return `${COS_MEDIA_ORIGIN}/${clean}`;
    return rawSrc;
  }
  window.__COS_URL = cosUrl;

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
      id: "al-gtavi",
      title: "Grand Theft Auto VI: Original Score",
      artist: "Justice",
      year: "2026",
      color: "#221226",
      cover: "assets/covers/gtavi-score.jpg",
      trackTitle: "My Only Vice (feat. The Weeknd)",
      audioSrc: "assets/music/full-gtavi-my-only-vice.m4a",
      startSec: 0,
      endSec: 0,
      tracks: [
        {
          id: "tr-vice",
          num: "01",
          title: "My Only Vice",
          fullTitle: "My Only Vice (feat. The Weeknd)",
          feat: "feat. The Weeknd",
          duration: "04:59",
          audioSrc: "assets/music/full-gtavi-my-only-vice.m4a",
          mvSrc: "assets/videos/albums/mv-gtavi-my-only-vice.mp4",
          mvAspect: "16 / 9",
          mvMeta: "MY ONLY VICE · THE GAME AWARDS LIVE",
          mvFallbackBg: [16, 24, 30],
          mvFallbackAccent: "#E267C8",
          startSec: 0,
          endSec: 0,
        },
        {
          id: "tr-flower",
          num: "02",
          title: "Flower In A Hurricane",
          fullTitle: "Flower In A Hurricane (feat. Tame Impala, SZA & King Gizzard)",
          feat: "feat. Tame Impala, SZA & King Gizzard",
          duration: "03:45",
          audioSrc: "assets/music/full-gtavi-flower-in-a-hurricane.m4a",
          startSec: 0,
          endSec: 0,
        },
      ],
      note: "Justice《Grand Theft Auto VI: Original Score》—— 收录两首重磅合作单曲：《My Only Vice (feat. The Weeknd)》与《Flower In A Hurricane (feat. Tame Impala, SZA & King Gizzard)》。",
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
      mvSrc: "assets/videos/albums/mv-petal-stay.mp4",
      mvAspect: "16 / 9",
      mvMeta: "STAY · OFFICIAL VISUALIZER",
      mvFallbackBg: [12, 12, 14],
      mvFallbackAccent: "#ECEEF4",
      startSec: 0,
      endSec: 0,
      note: "Ariana Grande《petal》—— 无损完整版《stay》，配暗调黑白雏菊官方 Visualizer。",
    },
    {
      id: "al-midwest",
      title: "The Rise and Fall of a Midwest Princess",
      artist: "Chappell Roan",
      year: "2023",
      color: "#7C3B28",
      cover: "assets/covers/midwest-princess.jpg",
      trackTitle: "Casual",
      audioSrc: "assets/music/full-midwest-casual.flac",
      startSec: 0,
      endSec: 0,
      tracks: [
        {
          id: "tr-casual",
          num: "01",
          title: "Casual",
          fullTitle: "Casual",
          feat: "",
          duration: "03:52",
          audioSrc: "assets/music/full-midwest-casual.flac",
          mvSrc: "assets/videos/albums/mv-midwest-casual.mp4",
          mvAspect: "16 / 9",
          mvOffsetSec: 94.44,
          mvMeta: "CASUAL · OFFICIAL MV",
          mvFallbackBg: [64, 128, 156],
          mvFallbackAccent: "#F4A6B4",
          startSec: 0,
          endSec: 0,
        },
        {
          id: "tr-naked",
          num: "02",
          title: "Naked In Manhattan",
          fullTitle: "Naked In Manhattan",
          feat: "",
          duration: "03:31",
          audioSrc: "assets/music/full-midwest-naked.flac",
          mvSrc: "assets/videos/albums/mv-midwest-naked.mp4",
          mvAspect: "4 / 3",
          mvMeta: "NAKED IN MANHATTAN · OFFICIAL MV",
          mvFallbackBg: [58, 54, 48],
          mvFallbackAccent: "#F04452",
          startSec: 0,
          endSec: 0,
        },
      ],
      note: "Chappell Roan《The Rise and Fall of a Midwest Princess》—— 无损 24-bit FLAC 收录《Casual》与《Naked In Manhattan》，双曲均配高清官方 MV。",
    },
    {
      id: "al-melodrama",
      title: "Melodrama",
      artist: "Lorde",
      year: "2017",
      color: "#1B3B8C",
      cover: "assets/covers/melodrama.jpg",
      trackTitle: "Perfect Places",
      audioSrc: "assets/music/full-melodrama-perfect-places.mp3",
      startSec: 0,
      endSec: 0,
      tracks: [
        {
          id: "tr-perfect-places",
          num: "01",
          title: "Perfect Places",
          fullTitle: "Perfect Places",
          feat: "",
          duration: "03:42",
          audioSrc: "assets/music/full-melodrama-perfect-places.mp3",
          mvSrc: "assets/videos/albums/mv-melodrama-perfect-places.mp4",
          mvAspect: "16 / 9",
          mvOffsetSec: 40.28,
          mvMeta: "PERFECT PLACES · OFFICIAL MV",
          mvFallbackBg: [188, 206, 212],
          mvFallbackAccent: "#1E607A",
          startSec: 0,
          endSec: 0,
        },
        {
          id: "tr-sober",
          num: "02",
          title: "Sober",
          fullTitle: "Sober",
          feat: "",
          duration: "03:17",
          audioSrc: "assets/music/full-melodrama.m4a",
          startSec: 0,
          endSec: 0,
        },
      ],
      note: "Lorde《Melodrama》—— 收录《Perfect Places》（配 1080p 官方 MV）与无损完整版《Sober》，午夜霓虹蓝紫油画里的微醺与清醒。",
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
      tracks: [
        {
          id: "tr-themselves",
          num: "01",
          title: "THEMSELVES",
          fullTitle: "THEMSELVES",
          feat: "",
          duration: "02:59",
          audioSrc: "assets/music/full-backward.m4a",
          mvSrc: "assets/videos/albums/mv-backward-themselves.mp4?v=2",
          mvAspect: "4 / 3",
          mvOffsetSec: 7.48,
          mvMeta: "THEMSELVES · 16MM OFFICIAL MV",
          mvFallbackBg: [118, 62, 46],
          mvFallbackAccent: "#F2C6B0",
          startSec: 0,
          endSec: 0,
        },
        {
          id: "tr-juicy",
          num: "02",
          title: "JUICY",
          fullTitle: "JUICY",
          feat: "",
          duration: "03:12",
          audioSrc: "assets/music/full-backward-juicy.mp3",
          mvSrc: "assets/videos/albums/mv-backward-juicy.mp4",
          mvAspect: "16 / 9",
          mvMeta: "JUICY · OFFICIAL MV",
          mvFallbackBg: [76, 114, 110],
          mvFallbackAccent: "#9AE0D8",
          startSec: 0,
          endSec: 0,
        },
      ],
      note: "Jordan Ward《BACKWARD》—— 收录《THEMSELVES》与《JUICY》，双曲均配无水印官方高清 MV。",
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
      tracks: [
        {
          id: "tr-mind-loaded",
          num: "01",
          title: "Mind Loaded",
          fullTitle: "Mind Loaded (feat. Caroline Polachek, Lorde & Mustafa)",
          feat: "feat. Caroline Polachek, Lorde & Mustafa",
          duration: "03:39",
          audioSrc: "assets/music/full-essex-honey.m4a",
          mvSrc: "assets/videos/albums/mv-essexhoney-mind-loaded.mp4?v=2",
          mvAspect: "4 / 3",
          mvOffsetSec: 0.53,
          mvMeta: "MIND LOADED · OFFICIAL VISUALIZER",
          mvFallbackBg: [108, 126, 94],
          mvFallbackAccent: "#3E5434",
          startSec: 0,
          endSec: 0,
        },
        {
          id: "tr-the-field",
          num: "02",
          title: "The Field",
          fullTitle: "The Field (feat. The Durutti Column, Tariq Al-Sabir, Caroline Polachek & Daniel Caesar)",
          feat: "feat. Caroline Polachek & Daniel Caesar",
          duration: "03:19",
          audioSrc: "assets/music/full-essexhoney-the-field.mp3",
          mvSrc: "assets/videos/albums/mv-essexhoney-the-field.mp4",
          mvAspect: "16 / 9",
          mvOffsetSec: 44.26,
          mvMeta: "THE FIELD · OFFICIAL MV",
          mvFallbackBg: [34, 38, 46],
          mvFallbackAccent: "#D8B68A",
          startSec: 0,
          endSec: 0,
        },
      ],
      note: "Blood Orange《Essex Honey》—— 收录《Mind Loaded》与《The Field》，双曲均配 1080p 官方影像。",
    },
    {
      id: "al-spergy",
      title: "Son Of Spergy",
      artist: "Daniel Caesar",
      year: "2025",
      color: "#6E1D1B",
      cover: "assets/covers/son-of-spergy.jpg",
      trackTitle: "Who Knows",
      audioSrc: "assets/music/full-spergy-who-knows.mp3",
      startSec: 0,
      endSec: 0,
      tracks: [
        {
          id: "tr-who-knows",
          num: "01",
          title: "Who Knows",
          fullTitle: "Who Knows",
          feat: "",
          duration: "03:46",
          audioSrc: "assets/music/full-spergy-who-knows.mp3",
          mvSrc: "assets/videos/albums/mv-spergy-who-knows.mp4",
          mvAspect: "16 / 9",
          mvMeta: "WHO KNOWS · OFFICIAL LYRIC VIDEO",
          mvFallbackBg: [46, 22, 22],
          mvFallbackAccent: "#F08C86",
          startSec: 0,
          endSec: 0,
        },
        {
          id: "tr-touching-god",
          num: "02",
          title: "Touching God",
          fullTitle: "Touching God (feat. Yebba & Blood Orange)",
          feat: "feat. Yebba & Blood Orange",
          duration: "04:10",
          audioSrc: "assets/music/full-son-of-spergy.m4a",
          startSec: 0,
          endSec: 0,
        },
      ],
      note: "Daniel Caesar《Son Of Spergy》—— 收录《Who Knows》（配 1080p 官方影像）与无损完整版《Touching God》。",
    },
    {
      id: "al-neverenough",
      title: "NEVER ENOUGH",
      artist: "Daniel Caesar",
      year: "2023",
      color: "#1B34D6",
      cover: "assets/covers/never-enough.jpg",
      trackTitle: "Toronto 2014 (feat. Mustafa)",
      audioSrc: "assets/music/full-neverenough-toronto-2014.mp3",
      mvSrc: "assets/videos/albums/mv-neverenough-toronto-2014.mp4",
      mvAspect: "16 / 9",
      mvOffsetSec: 1.03,
      mvMeta: "TORONTO 2014 · OFFICIAL MV",
      mvFallbackBg: [14, 20, 44],
      mvFallbackAccent: "#7AA4FF",
      startSec: 0,
      endSec: 0,
      note: "Daniel Caesar《NEVER ENOUGH》——《Toronto 2014 (feat. Mustafa)》，配蓝夜多伦多街头 1080p 官方 MV。",
    },
    {
      id: "al-flowerboy",
      title: "Flower Boy",
      artist: "Tyler, The Creator",
      year: "2017",
      color: "#C47D1A",
      cover: "assets/covers/flower-boy.jpg",
      trackTitle: "See You Again (feat. Kali Uchis)",
      audioSrc: "assets/music/full-flowerboy-see-you-again.mp3",
      startSec: 0,
      endSec: 0,
      tracks: [
        {
          id: "tr-see-you-again",
          num: "01",
          title: "See You Again",
          fullTitle: "See You Again (feat. Kali Uchis)",
          feat: "feat. Kali Uchis",
          duration: "03:00",
          audioSrc: "assets/music/full-flowerboy-see-you-again.mp3",
          mvSrc: "assets/videos/albums/mv-flowerboy-see-you-again.mp4",
          mvAspect: "16 / 9",
          mvMeta: "SEE YOU AGAIN · OFFICIAL MV",
          mvFallbackBg: [128, 134, 140],
          mvFallbackAccent: "#C97A00",
          startSec: 0,
          endSec: 0,
        },
        {
          id: "tr-911",
          num: "02",
          title: "911 / Mr. Lonely",
          fullTitle: "911 / Mr. Lonely (feat. Frank Ocean & Steve Lacy)",
          feat: "feat. Frank Ocean & Steve Lacy",
          duration: "04:15",
          audioSrc: "assets/music/full-flowerboy-911.mp3",
          mvSrc: "assets/videos/albums/mv-flowerboy-911.mp4",
          mvAspect: "16 / 9",
          mvOffsetSec: 0.20,
          mvMeta: "911 / MR. LONELY · OFFICIAL MV",
          mvFallbackBg: [168, 138, 146],
          mvFallbackAccent: "#C43648",
          startSec: 0,
          endSec: 0,
        },
        {
          id: "tr-boredom",
          num: "03",
          title: "Boredom",
          fullTitle: "Boredom (feat. Rex Orange County & Anna of the North)",
          feat: "feat. Rex Orange County & Anna of the North",
          duration: "05:20",
          audioSrc: "assets/music/full-flower-boy.m4a",
          startSec: 0,
          endSec: 0,
        },
      ],
      note: "Tyler, The Creator《Flower Boy》—— 收录《See You Again》《911 / Mr. Lonely》（均配官方 MV）与无损《Boredom》。",
    },
    {
      id: "al-cmiygl",
      title: "CALL ME IF YOU GET LOST: The Estate Sale",
      artist: "Tyler, The Creator",
      year: "2023",
      color: "#2B88B8",
      cover: "assets/covers/cmiygl-estate-sale.jpg",
      trackTitle: "WHARF TALK (feat. A$AP Rocky)",
      audioSrc: "assets/music/full-cmiygl-wharf-talk.mp3",
      startSec: 0,
      endSec: 0,
      tracks: [
        {
          id: "tr-wharf-talk",
          num: "01",
          title: "WHARF TALK",
          fullTitle: "WHARF TALK (feat. A$AP Rocky)",
          feat: "feat. A$AP Rocky",
          duration: "03:24",
          audioSrc: "assets/music/full-cmiygl-wharf-talk.mp3",
          mvSrc: "assets/videos/albums/mv-cmiygl-wharf-talk.mp4",
          mvAspect: "16 / 9",
          mvOffsetSec: 8.20,
          mvMeta: "WHARF TALK · OFFICIAL MV",
          mvFallbackBg: [106, 134, 78],
          mvFallbackAccent: "#2D739C",
          startSec: 0,
          endSec: 0,
        },
        {
          id: "tr-juggernaut",
          num: "02",
          title: "JUGGERNAUT",
          fullTitle: "JUGGERNAUT (feat. Lil Uzi Vert & Pharrell Williams)",
          feat: "feat. Lil Uzi Vert & Pharrell Williams",
          duration: "02:26",
          audioSrc: "assets/music/full-cmiygl-juggernaut.mp3",
          mvSrc: "assets/videos/albums/mv-cmiygl-juggernaut.mp4",
          mvAspect: "16 / 9",
          mvMeta: "JUGGERNAUT · OFFICIAL MV",
          mvFallbackBg: [148, 174, 186],
          mvFallbackAccent: "#2B6E52",
          startSec: 0,
          endSec: 0,
        },
      ],
      note: "Tyler, The Creator《CALL ME IF YOU GET LOST: The Estate Sale》—— 收录《WHARF TALK》与《JUGGERNAUT》，双曲均配 1080p 官方 MV。",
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
      mvSrc: "assets/videos/albums/mv-channelorange-lost.mp4",
      mvAspect: "16 / 9",
      mvOffsetSec: 5.10,
      mvMeta: "LOST · OFFICIAL MV",
      mvFallbackBg: [56, 42, 22],
      mvFallbackAccent: "#F5A54A",
      startSec: 0,
      endSec: 0,
      note: "Frank Ocean《channel ORANGE》—— 无损完整版《Lost》，配复古分屏胶片官方 MV。",
    },
    {
      id: "al-nostalgia",
      title: "nostalgia, ULTRA.",
      artist: "Frank Ocean",
      year: "2011",
      color: "#D95610",
      cover: "assets/covers/nostalgia-ultra.jpg",
      trackTitle: "Swim Good",
      audioSrc: "assets/music/full-nostalgia-swim-good.mp3",
      startSec: 0,
      endSec: 0,
      tracks: [
        {
          id: "tr-swimgood",
          num: "01",
          title: "Swim Good",
          fullTitle: "Swim Good",
          feat: "",
          duration: "04:17",
          audioSrc: "assets/music/full-nostalgia-swim-good.mp3",
          mvSrc: "assets/videos/albums/mv-nostalgia-swim-good.mp4",
          mvAspect: "16 / 9",
          mvOffsetSec: 23.25,
          mvMeta: "SWIM GOOD · OFFICIAL MV",
          mvFallbackBg: [34, 30, 28],
          mvFallbackAccent: "#FF8442",
          startSec: 0,
          endSec: 0,
        },
        {
          id: "tr-strawberry",
          num: "02",
          title: "Strawberry Swing",
          fullTitle: "Strawberry Swing (feat. Chris Martin)",
          feat: "feat. Chris Martin",
          duration: "03:55",
          audioSrc: "assets/music/fo-strawberry-swing.m4a",
          startSec: 0,
          endSec: 0,
        },
        {
          id: "tr-wedding",
          num: "03",
          title: "American Wedding",
          fullTitle: "American Wedding",
          feat: "",
          duration: "07:01",
          audioSrc: "assets/music/fo-american-wedding.m4a",
          startSec: 0,
          endSec: 0,
        },
      ],
      note: "Frank Ocean《nostalgia, ULTRA.》—— 收录《Swim Good》（配宽银幕官方 MV）、《Strawberry Swing》与《American Wedding》。",
    },
    {
      id: "al-lonnybreaux",
      title: "The Lonny Breaux Collection",
      artist: "Frank Ocean",
      year: "2011",
      color: "#0B8F56",
      cover: "assets/covers/lonny-breaux.jpg",
      trackTitle: "One Look [Prod. Midi Mafia]",
      audioSrc: "assets/music/fo-one-look.m4a",
      startSec: 0,
      endSec: 0,
      tracks: [
        {
          id: "tr-onelook",
          num: "01",
          title: "One Look",
          fullTitle: "One Look [Prod. Midi Mafia]",
          feat: "Prod. Midi Mafia",
          duration: "03:47",
          audioSrc: "assets/music/fo-one-look.m4a",
          startSec: 0,
          endSec: 0,
        },
        {
          id: "tr-openair",
          num: "02",
          title: "Open Air",
          fullTitle: "Open Air",
          feat: "",
          duration: "03:35",
          audioSrc: "assets/music/fo-open-air.m4a",
          startSec: 0,
          endSec: 0,
        },
        {
          id: "tr-timemach",
          num: "03",
          title: "Time Machine",
          fullTitle: "Time Machine [Prod. Midi Mafia]",
          feat: "Prod. Midi Mafia",
          duration: "03:28",
          audioSrc: "assets/music/fo-time-machine.m4a",
          startSec: 0,
          endSec: 0,
        },
      ],
      note: "Frank Ocean《The Lonny Breaux Collection》—— 收录早期经典三曲《One Look》《Open Air》《Time Machine》。",
    },
    {
      id: "al-hmhas",
      title: "HIT ME HARD AND SOFT",
      artist: "Billie Eilish",
      year: "2024",
      color: "#152D40",
      cover: "assets/covers/hmhas.jpg",
      trackTitle: "WILDFLOWER (Live)",
      audioSrc: "assets/music/full-hmhas-wildflower-live.m4a",
      startSec: 0,
      endSec: 0,
      tracks: [
        {
          id: "tr-wildflower-live",
          num: "01",
          title: "WILDFLOWER (Live)",
          fullTitle: "WILDFLOWER (Live from Amazon Music's Songline)",
          feat: "Live Performance",
          duration: "04:47",
          audioSrc: "assets/music/full-hmhas-wildflower-live.m4a",
          mvSrc: "assets/videos/albums/mv-hmhas-wildflower-live.mp4",
          mvAspect: "16 / 9",
          mvMeta: "WILDFLOWER · SONGLINE LIVE",
          mvFallbackBg: [34, 24, 20],
          mvFallbackAccent: "#E2A678",
          startSec: 0,
          endSec: 0,
        },
        {
          id: "tr-chihiro",
          num: "02",
          title: "CHIHIRO",
          fullTitle: "CHIHIRO",
          feat: "",
          duration: "05:03",
          audioSrc: "assets/music/full-hmhas-chihiro.mp3",
          mvSrc: "assets/videos/albums/mv-hmhas-chihiro.mp4",
          mvAspect: "16 / 9",
          mvMeta: "CHIHIRO · OFFICIAL MV",
          mvFallbackBg: [18, 22, 24],
          mvFallbackAccent: "#E2683A",
          startSec: 0,
          endSec: 0,
        },
      ],
      note: "Billie Eilish《HIT ME HARD AND SOFT》—— 收录 Amazon Music Songline 1080p 原声现场版《WILDFLOWER (Live)》与《CHIHIRO》（双曲均配 1080p 官方影像）。",
    },
    {
      id: "al-modusvivendi",
      title: "Modus Vivendi",
      artist: "070 Shake",
      year: "2020",
      color: "#E8561A",
      cover: "assets/covers/modus-vivendi.jpg",
      trackTitle: "Guilty Conscience",
      audioSrc: "assets/music/full-modusvivendi-guilty-conscience.mp3",
      mvSrc: "assets/videos/albums/mv-modusvivendi-guilty-conscience.mp4",
      mvAspect: "16 / 9",
      mvOffsetSec: 10.55,
      mvMeta: "GUILTY CONSCIENCE · OFFICIAL MV",
      mvFallbackBg: [16, 30, 32],
      mvFallbackAccent: "#FF864A",
      startSec: 0,
      endSec: 0,
      note: "070 Shake《Modus Vivendi》——《Guilty Conscience》，复古 80s 合成器新浪潮，配 1080p 胶片感官方 MV。",
    },
    {
      id: "al-lngshot",
      title: "S.W.I.S.H.",
      artist: "LNGSHOT",
      year: "2026",
      color: "#C42530",
      cover: "assets/covers/lngshot-swish.jpg",
      trackTitle: "Bananas",
      audioSrc: "assets/music/full-lngshot-bananas.mp3",
      mvSrc: "assets/videos/albums/mv-lngshot-bananas.mp4",
      mvAspect: "16 / 9",
      mvOffsetSec: 0.23,
      mvMeta: "BANANAS · OFFICIAL MV",
      mvFallbackBg: [176, 186, 198],
      mvFallbackAccent: "#1F9E89",
      startSec: 0,
      endSec: 0,
      note: "LNGSHOT《S.W.I.S.H.》——《Bananas》，冷银金属感高能节奏，配 1080p 官方 MV。",
    },
    {
      id: "al-delulupack",
      title: "Delulu Pack",
      artist: "KiiiKiii",
      year: "2026",
      color: "#D93B5E",
      cover: "assets/covers/kiiikiii-delulu.jpg",
      trackTitle: "Delulu",
      audioSrc: "assets/music/full-kiiikiii-delulu.mp3",
      mvSrc: "assets/videos/albums/mv-kiiikiii-delulu.mp4",
      mvAspect: "16 / 9",
      mvOffsetSec: -0.96,
      mvMeta: "DELULU · TRACK FILM",
      mvFallbackBg: [44, 24, 30],
      mvFallbackAccent: "#FF5C8A",
      startSec: 0,
      endSec: 0,
      note: "KiiiKiii《Delulu Pack》——《Delulu》，霓虹夜色与元气律动，配 1080p Track Film。",
    },
    {
      id: "al-dawnfm",
      title: "Dawn FM",
      artist: "The Weeknd",
      year: "2022",
      color: "#12212E",
      cover: "assets/covers/dawn-fm.jpg",
      trackTitle: "Out of Time",
      audioSrc: "assets/music/full-dawnfm-out-of-time.mp3",
      mvSrc: "assets/videos/albums/mv-dawnfm-out-of-time.mp4",
      mvAspect: "16 / 9",
      mvOffsetSec: 6.28,
      mvMeta: "OUT OF TIME · OFFICIAL MV",
      mvFallbackBg: [16, 36, 62],
      mvFallbackAccent: "#56B4FF",
      startSec: 0,
      endSec: 0,
      note: "The Weeknd《Dawn FM》——《Out of Time》，配东京午夜卡拉 OK 宽银幕官方 MV。",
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
      trackTitle: "Broken Clocks",
      audioSrc: "assets/music/full-ctrl-broken-clocks.mp3",
      startSec: 0,
      endSec: 0,
      tracks: [
        {
          id: "tr-broken-clocks",
          num: "01",
          title: "Broken Clocks",
          fullTitle: "Broken Clocks",
          feat: "",
          duration: "03:51",
          audioSrc: "assets/music/full-ctrl-broken-clocks.mp3",
          mvSrc: "assets/videos/albums/mv-ctrl-broken-clocks.mp4",
          mvAspect: "16 / 9",
          mvOffsetSec: 11.66,
          mvMeta: "BROKEN CLOCKS · OFFICIAL MV",
          mvFallbackBg: [108, 96, 78],
          mvFallbackAccent: "#F2D296",
          startSec: 0,
          endSec: 0,
        },
        {
          id: "tr-prom",
          num: "02",
          title: "Prom",
          fullTitle: "Prom",
          feat: "",
          duration: "03:16",
          audioSrc: "assets/music/full-ctrl.m4a",
          startSec: 0,
          endSec: 0,
        },
      ],
      note: "SZA《Ctrl》—— 收录《Broken Clocks》（配 1080p 官方 MV）与无损完整版《Prom》。",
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
      mvSrc: "assets/videos/albums/mv-sos-nobody-gets-me.mp4",
      mvAspect: "1562 / 1080",
      mvMeta: "NOBODY GETS ME · 35MM B&W MV",
      mvFallbackBg: [16, 17, 21],
      mvFallbackAccent: "#E2E8F4",
      startSec: 0,
      endSec: 0,
      note: "SZA《SOS》—— 无损完整版《Nobody Gets Me》，配纽约天台黑白 35mm 官方 MV。",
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
      mvSrc: "assets/videos/albums/mv-inrainbows-weird-fishes.mp4",
      mvAspect: "16 / 9",
      mvMeta: "WEIRD FISHES · STOP-MOTION MV",
      mvFallbackBg: [232, 238, 244],
      mvFallbackAccent: "#C45B2A",
      startSec: 0,
      endSec: 0,
      note: "Radiohead《In Rainbows》—— 无损完整版《Weird Fishes / Arpeggi》，配官方定格动画 MV。",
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
  const JP_DATA = window.JAPAN_CURATED_DATA || null;
  const JEJU_DATA = window.JEJU_CURATED_DATA || null;
  const KR_DATA = window.KOREA_CURATED_DATA || null;
  const UMQ_DATA = window.URUMQI_CURATED_DATA || null;
  const KF_LYRICS = window.KOREA_FILM_LYRICS || {};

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
      sources: [
        { src: "assets/albums/japan-fav/fuji-24.jpg", ax: 0.22, ay: 0.22, side: "left", tag: "01 · BG", label: "河口湖富士山" },
        { src: "assets/albums/japan-fav/food-life-18.jpg", ax: 0.21, ay: 0.77, side: "left", tag: "02 · DRINK", label: "琥珀冰美式" },
        { src: "assets/albums/japan-fav/kyoto-nara-24.jpg", ax: 0.51, ay: 0.45, side: "right", tag: "03 · HERO", label: "金阁寺御札" },
        { src: "assets/albums/japan-fav/kyoto-nara-31.jpg", ax: 0.80, ay: 0.76, side: "right", tag: "04 · OBJECT", label: "京都蓝贩卖机" },
      ],
      photos: [
        "assets/albums/japan-fav/fuji-24.jpg",
        "assets/albums/japan-fav/kyoto-nara-24.jpg",
        "assets/albums/japan-fav/food-life-18.jpg",
        "assets/albums/japan-fav/kyoto-nara-31.jpg",
      ],
    },
    {
      id: "lily-japan-2",
      albumId: "japan",
      subId: "osaka",
      num: "02",
      title: "JAPAN · OSAKA, KAMAKURA & TOKYO",
      meta: "2025.07 · SHINKAI TRAM · ENODEN · SHINSEKAI",
      whorl: 1,
      angle: 60,
      thumbOffset: 8,
      sources: [
        { src: "assets/albums/japan-fav/food-life-21.jpg", ax: 0.23, ay: 0.22, side: "left", tag: "01 · BOOK", label: "吉本芭娜娜《厨房》" },
        { src: "assets/albums/japan-fav/kamakura-10.jpg", ax: 0.45, ay: 0.51, side: "left", tag: "02 · HERO", label: "江之电绿色车厢" },
        { src: "assets/albums/japan-fav/osaka-09.jpg", ax: 0.76, ay: 0.20, side: "right", tag: "03 · BG", label: "大阪新海诚铁轨" },
        { src: "assets/albums/japan-fav/osaka-33.jpg", ax: 0.78, ay: 0.78, side: "right", tag: "04 · LANTERN", label: "新世界红灯笼" },
      ],
      photos: [
        "assets/albums/japan-fav/osaka-09.jpg",
        "assets/albums/japan-fav/kamakura-10.jpg",
        "assets/albums/japan-fav/food-life-21.jpg",
        "assets/albums/japan-fav/osaka-33.jpg",
      ],
    },
    {
      id: "lily-korea-live",
      albumId: "korea",
      subId: "concert",
      num: "03",
      title: "KOREA · THE WEEKND LIVE",
      meta: "2026.10.07 · GOYANG STADIUM · SORAYAMA",
      whorl: 0,
      angle: 120,
      thumbOffset: 16,
      sources: [
        { src: "assets/albums/korea/m-seoul-namsan-tower.jpg", ax: 0.20, ay: 0.33, side: "left", tag: "01 · TOWER", label: "南山塔 THE WEEKND" },
        { src: "assets/albums/korea/m-live-redcloaks.jpg", ax: 0.20, ay: 0.79, side: "left", tag: "02 · BG", label: "赤红斗篷舞台" },
        { src: "assets/albums/korea/seoul-add-05.jpg", ax: 0.77, ay: 0.17, side: "right", tag: "03 · PASS", label: "往返登机牌" },
        { src: "assets/albums/korea/m-live-statue.jpg", ax: 0.52, ay: 0.48, side: "right", tag: "04 · HERO", label: "空山基金色雕像" },
        { src: "assets/albums/korea/m-live-ticket.jpg", ax: 0.77, ay: 0.81, side: "right", tag: "05 · TICKET", label: "盆栽演唱会门票" },
      ],
      photos: [
        "assets/albums/korea/m-live-statue.jpg",
        "assets/albums/korea/m-live-redcloaks.jpg",
        "assets/albums/korea/m-seoul-namsan-tower.jpg",
        "assets/albums/korea/seoul-add-05.jpg",
        "assets/albums/korea/m-live-ticket.jpg",
      ],
    },
    {
      id: "lily-korea-city",
      albumId: "korea",
      subId: "busan",
      num: "04",
      title: "KOREA · SEOUL & BUSAN",
      meta: "2026.10 · EULJIRO · MYEONGDONG · GWANGALLI",
      whorl: 1,
      angle: 180,
      thumbOffset: 24,
      sources: [
        { src: "assets/albums/korea/seoul-add-02.jpg", ax: 0.24, ay: 0.20, side: "left", tag: "01 · TICKET", label: "首尔巴士票 456486" },
        { src: "assets/albums/korea/m-seoul-duskbus.jpg", ax: 0.36, ay: 0.48, side: "left", tag: "02 · HERO", label: "乙支路 · 崇礼门路牌" },
        { src: "assets/albums/korea/m-seoul-signs.jpg", ax: 0.22, ay: 0.78, side: "left", tag: "03 · SIGN", label: "明洞 GENTLE MONSTER 招牌" },
        { src: "assets/albums/korea/m-busan-bridge-1.jpg", ax: 0.78, ay: 0.20, side: "right", tag: "04 · BG", label: "釜山广安大桥" },
        { src: "assets/albums/korea/m-busan-cafe.jpg", ax: 0.76, ay: 0.77, side: "right", tag: "05 · DESSERT", label: "焦糖芝士冰淇淋可颂松饼" },
      ],
      photos: [
        "assets/albums/korea/m-busan-bridge-1.jpg",
        "assets/albums/korea/m-seoul-duskbus.jpg",
        "assets/albums/korea/seoul-add-02.jpg",
        "assets/albums/korea/m-seoul-signs.jpg",
        "assets/albums/korea/m-busan-cafe.jpg",
      ],
    },
    {
      id: "lily-jeju",
      albumId: "jeju",
      subId: "hyeopjae",
      num: "05",
      title: "JEJU · CCD SEA, SAKURA & RAIN",
      meta: "2026.04 · SONY CCD · HYEOPJAE · GWAKJI",
      whorl: 0,
      angle: 240,
      thumbOffset: 32,
      sources: [
        { src: "assets/albums/jeju/m-ccd-island.jpg", ax: 0.23, ay: 0.20, side: "left", tag: "01 · BG", label: "CCD 挟才果冻海" },
        { src: "assets/albums/jeju/m-rain-grandpa.jpg", ax: 0.47, ay: 0.50, side: "left", tag: "02 · HERO", label: "黄帽石头爷爷" },
        { src: "assets/albums/jeju/m-rain-umbrella.jpg", ax: 0.21, ay: 0.79, side: "left", tag: "03 · UMBRELLA", label: "济州柑橘雨伞" },
        { src: "assets/albums/jeju/m-ccd-mermaid.jpg", ax: 0.79, ay: 0.27, side: "right", tag: "04 · STATUE", label: "海女玄武岩雕像" },
        { src: "assets/albums/jeju/m-rain-noodle.jpg", ax: 0.78, ay: 0.78, side: "right", tag: "05 · FOOD", label: "太阳蛋炸酱面" },
      ],
      photos: [
        "assets/albums/jeju/m-ccd-island.jpg",
        "assets/albums/jeju/m-rain-grandpa.jpg",
        "assets/albums/jeju/m-ccd-mermaid.jpg",
        "assets/albums/jeju/m-rain-umbrella.jpg",
        "assets/albums/jeju/m-rain-noodle.jpg",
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
      sources: [
        { src: "assets/albums/film/j1-09-windmills1.jpg", ax: 0.23, ay: 0.21, side: "left", tag: "01 · BG", label: "济州 35mm 逆光风车" },
        { src: "assets/albums/film/j1-06-cafe1.jpg", ax: 0.43, ay: 0.50, side: "left", tag: "02 · HERO", label: "白桌浓缩咖啡与玻璃杯" },
        { src: "assets/albums/film/f2-04-plates.jpg", ax: 0.77, ay: 0.25, side: "right", tag: "03 · CERAMIC", label: "Fuji C200 陶瓷画盘" },
        { src: "assets/albums/jeju/film-08-sheet.jpg", ax: 0.74, ay: 0.79, side: "right", tag: "04 · FILM", label: "第一卷 35mm 胶片条" },
      ],
      photos: [
        "assets/albums/film/j1-09-windmills1.jpg",
        "assets/albums/film/j1-06-cafe1.jpg",
        "assets/albums/film/f2-04-plates.jpg",
        "assets/albums/jeju/film-08-sheet.jpg",
      ],
    },
  ];

  const LANDSCAPE_SET = new Set([
    ...(JP_DATA && Array.isArray(JP_DATA.landscapes) ? JP_DATA.landscapes : []),
    "assets/albums/japan/fuji-01.jpg","assets/albums/japan/fuji-03.jpg","assets/albums/japan/kamakura-01.jpg","assets/albums/japan/kamakura-04.jpg",
    "assets/albums/japan/osaka-02.jpg","assets/albums/japan/osaka-05.jpg","assets/albums/japan/osaka-09.jpg","assets/albums/japan/osaka-10.jpg",
    "assets/albums/japan/m-osaka-sunplaza.jpg","assets/albums/japan/m-osaka-usj.jpg","assets/albums/japan/m-osaka-moat.jpg",
    "assets/albums/japan/m-tokyo-meal.jpg","assets/albums/japan/m-tokyo-sunset.jpg","assets/albums/japan/m-tokyo-airport.jpg",
    "assets/albums/japan/fav-15.jpg","assets/albums/japan/fav-16.jpg","assets/albums/japan/fav-17.jpg","assets/albums/japan/fav-18.jpg","assets/albums/japan/fav-20.jpg","assets/albums/japan/fav-21.jpg","assets/albums/japan/fav-25.jpg","assets/albums/japan/fav-37.jpg","assets/albums/japan/fav-38.jpg","assets/albums/japan/fav-40.jpg","assets/albums/japan/fav-41.jpg","assets/albums/japan/fav-43.jpg","assets/albums/japan/fav-45.jpg","assets/albums/japan/fav-48.jpg",
    "assets/albums/korea/live-add-01.jpg","assets/albums/korea/live-add-02.jpg","assets/albums/korea/live-add-03.jpg","assets/albums/korea/live-add-04.jpg","assets/albums/korea/live-add-05.jpg","assets/albums/korea/live-add-06.jpg","assets/albums/korea/live-add-07.jpg","assets/albums/korea/live-add-11.jpg","assets/albums/korea/live-add-12.jpg","assets/albums/korea/live-add-13.jpg",
    "assets/albums/korea/seoul-add-01.jpg","assets/albums/korea/seoul-add-05.jpg","assets/albums/korea/seoul-add-08.jpg",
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
      titleCn: "日本收藏档案 · 大阪 / 奈良京都 / 富士山 / 镰仓 / 东京",
      shortLabel: "Japan '25",
      location: "OSAKA · KYOTO · FUJI · KAMAKURA · TOKYO",
      time: "2025.07",
      cover: (JP_DATA && JP_DATA.covers && JP_DATA.covers.album) || "assets/albums/japan-fav/fuji-24.jpg",
      heroVideo: "assets/videos/japan/japan-hero-loop.mp4",
      headerArt: "assets/art/japan-header.jpg",
      artMeta: {
        fig: "FIG. 01 · 35.3606° N 138.7274° E",
        sub: "MT. FUJI · SHINKANSEN · BLUEPRINT",
        accent: [30, 91, 255],
        spark: [224, 52, 72],
        glyphs: "01/\\[]::+·ΔƒN°",
      },
      autoPlayTrackId: "jp-utada-one-last-kiss",
      soundtrack: {
        id: "jp-youya-broken-heart",
        title: "Mr. \"Broken Heart\"",
        artist: "YOUYA · foolish foolish",
        shortLabel: "01 Mr. \"Broken Heart\"",
        src: "assets/music/jp-youya-broken-heart.m4a",
        coverType: "img",
        coverSrc: "assets/covers/jp-youya-broken-heart.jpg",
        accent: "#2A7FA8",
        lyricKey: "jp-youya-broken-heart",
        startSec: 0,
        endSec: 0,
      },
      soundtracks: [
        {
          id: "jp-youya-broken-heart",
          title: "Mr. \"Broken Heart\"",
          artist: "YOUYA · foolish foolish",
          shortLabel: "01 Mr. \"Broken Heart\"",
          src: "assets/music/jp-youya-broken-heart.m4a",
          coverType: "img",
          coverSrc: "assets/covers/jp-youya-broken-heart.jpg",
          accent: "#2A7FA8",
          lyricKey: "jp-youya-broken-heart",
          startSec: 0,
          endSec: 0,
        },
        {
          id: "jp-utada-one-last-kiss",
          title: "One Last Kiss",
          artist: "宇多田光 (Hikaru Utada) · One Last Kiss",
          shortLabel: "02 One Last Kiss",
          src: "assets/music/jp-utada-one-last-kiss.m4a",
          coverType: "img",
          coverSrc: "assets/covers/jp-utada-one-last-kiss.jpg",
          accent: "#3A95E5",
          lyricKey: "jp-utada-one-last-kiss",
          startSec: 0,
          endSec: 0,
        },
        {
          id: "jp-utada-automatic",
          title: "Automatic",
          artist: "宇多田ヒカル (Hikaru Utada) · First Love",
          shortLabel: "03 Automatic",
          src: "assets/music/jp-utada-automatic.mp3",
          coverType: "img",
          coverSrc: "assets/covers/jp-utada-automatic.jpg",
          accent: "#4E6E9E",
          lyricKey: "jp-utada-automatic",
          lyricArtist: "宇多田ヒカル",
          lyricTrack: "Automatic",
          startSec: 0,
          endSec: 0,
        },
        {
          id: "jp-utada-this-one",
          title: "This One (Crying Like A Child)",
          artist: "宇多田ヒカル (Hikaru Utada) · This Is The One",
          shortLabel: "04 This One",
          src: "assets/music/jp-utada-this-one.mp3",
          coverType: "img",
          coverSrc: "assets/covers/jp-utada-this-one.jpg",
          accent: "#5B6678",
          lyricKey: "jp-utada-this-one",
          lyricArtist: "宇多田ヒカル",
          lyricTrack: "This One (Crying Like A Child)",
          startSec: 0,
          endSec: 0,
        },
      ],
      stickers: JAPAN_STICKERS,
      defaultStickers: JAPAN_STARTER_STICKERS,
      defaultNote: "2025.07 · 日本盛夏手机收藏全集",
      subAlbums: [
        { id: "osaka", titleEn: "OSAKA", titleCn: "大阪 · 新海诚铁轨 / 道顿堀 / 通天阁 / 落日", cover: (JP_DATA && JP_DATA.covers && JP_DATA.covers.osaka) || "assets/albums/japan-fav/osaka-09.jpg", defaultNote: "大阪关西机场、新海诚蓝天铁轨、大阪城、道顿堀、通天阁与夏日高速视频。", photos: (JP_DATA && JP_DATA.chapters && JP_DATA.chapters.osaka) || [] },
        { id: "kyoto-nara", titleEn: "NARA & KYOTO", titleCn: "奈良 · 京都 · 金阁寺与街巷", cover: (JP_DATA && JP_DATA.covers && JP_DATA.covers["kyoto-nara"]) || "assets/albums/japan-fav/kyoto-nara-18.jpg", defaultNote: "奈良小鹿、金阁寺倒影与御札、夏日绿意和蓝色贩卖机。", photos: (JP_DATA && JP_DATA.chapters && JP_DATA.chapters["kyoto-nara"]) || [] },
        { id: "fuji", titleEn: "MT. FUJI", titleCn: "富士山 · 河口湖 · 忍野八海", cover: (JP_DATA && JP_DATA.covers && JP_DATA.covers.fuji) || "assets/albums/japan-fav/fuji-24.jpg", defaultNote: "从黄昏山路驶向晴空河口湖富士山与清泉。", photos: (JP_DATA && JP_DATA.chapters && JP_DATA.chapters.fuji) || [] },
        { id: "kamakura", titleEn: "KAMAKURA", titleCn: "镰仓 · 湘南海岸 · 江之电", cover: (JP_DATA && JP_DATA.covers && JP_DATA.covers.kamakura) || "assets/albums/japan-fav/kamakura-08.jpg", defaultNote: "湘南碧海、绿色江之电与阳光海滨街道视频。", photos: (JP_DATA && JP_DATA.chapters && JP_DATA.chapters.kamakura) || [] },
        { id: "tokyo", titleEn: "TOKYO & GINZA", titleCn: "东京 · 秋叶原 / 银座 / 彩虹大桥 / 羽田", cover: (JP_DATA && JP_DATA.covers && JP_DATA.covers.tokyo) || "assets/albums/japan-fav/tokyo-29.jpg", defaultNote: "秋叶原街角、银座建筑、东京湾暮色、高架夕阳视频与羽田归途云海。", photos: (JP_DATA && JP_DATA.chapters && JP_DATA.chapters.tokyo) || [] },
        { id: "food-life", titleEn: "FOOD & DETAILS", titleCn: "美食 · 饮品与旅途碎片", cover: (JP_DATA && JP_DATA.covers && JP_DATA.covers["food-life"]) || "assets/albums/japan-fav/food-life-21.jpg", defaultNote: "吉本芭娜娜《厨房》、拉面定食、烤团子、冰美式与便利店甜品。", photos: (JP_DATA && JP_DATA.chapters && JP_DATA.chapters["food-life"]) || [] },
      ],
    },
    {
      id: "jeju",
      titleEn: "JEJU ISLAND",
      titleCn: "济州岛 · 涯月 / 挟才果冻海 / 新昌风车日落 / 樱花 / 郭支 CCD",
      shortLabel: "Jeju '26",
      location: "AEWOL · HYEOPJAE · SINCHANG · GWAKJI",
      time: "2026.04",
      cover: (JEJU_DATA && JEJU_DATA.covers && JEJU_DATA.covers.hyeopjae) || "assets/albums/jeju-fav/hyeopjae-01.jpg",
      heroVideo: "assets/videos/jeju/jeju-hero-vertical.mp4",
      heroVideoOrientation: "vertical",
      autoPlayTrackId: "jeju-west-coast-love",
      headerArt: "assets/art/jeju-header.jpg",
      artMeta: {
        fig: "FIG. 02 · 33.4996° N 126.5312° E",
        sub: "JEJU COAST · CCD · WIND ARCHIVE",
        accent: [14, 134, 150],
        spark: [30, 91, 255],
        glyphs: "02~≈/\\::+·◦°",
      },
      soundtrack: {
        title: "West Coast Love",
        artist: "Emotional Oranges · The Juice: Vol. II",
        src: "assets/music/jeju-west-coast-love.m4a",
        coverType: "img",
        coverSrc: "assets/covers/west-coast-love.jpg",
        accent: "#E87A35",
        lyricKey: "jeju-west-coast-love",
        startSec: 0,
        endSec: 0,
      },
      soundtracks: [
        {
          id: "jeju-west-coast-love",
          title: "West Coast Love",
          artist: "Emotional Oranges · The Juice: Vol. II",
          shortLabel: "01 West Coast Love",
          src: "assets/music/jeju-west-coast-love.m4a",
          coverType: "img",
          coverSrc: "assets/covers/west-coast-love.jpg",
          accent: "#E87A35",
          lyricKey: "jeju-west-coast-love",
          startSec: 0,
          endSec: 0,
        },
        {
          id: "jeju-mercury",
          title: "Mercury",
          artist: "Steve Lacy · Gemini Rights",
          shortLabel: "02 Mercury",
          src: "assets/music/jeju-mercury.m4a",
          coverType: "img",
          coverSrc: "assets/covers/gemini-rights.jpg",
          accent: "#E03B2D",
          lyricKey: "jeju-mercury",
          startSec: 0,
          endSec: 0,
        },
        {
          id: "jeju-goodbye-henry",
          title: "Goodbye Henry.",
          artist: "RAYE (feat. Al Green) · THIS MUSIC MAY CONTAIN HOPE.",
          shortLabel: "03 Goodbye Henry",
          src: "assets/music/jeju-goodbye-henry.m4a",
          coverType: "img",
          coverSrc: "assets/covers/goodbye-henry.jpg",
          accent: "#8E1D34",
          lyricKey: "jeju-goodbye-henry",
          startSec: 0,
          endSec: 0,
        },
      ],
      defaultNote: "2026.04 · 济州岛手机收藏全集（含智能胶片拼贴与新昌日落动态视频）。",
      subAlbums: [
        {
          id: "rainy-arrival",
          titleEn: "RAINY JEJU",
          titleCn: "雨夜济州 · 霓虹 / 石头爷爷 / 街巷美食",
          cover: (JEJU_DATA && JEJU_DATA.covers && JEJU_DATA.covers["rainy-arrival"]) || "assets/albums/jeju-fav/rainy-arrival-01-diptych.jpg",
          defaultNote: "落地济州的雨夜倒影、黄色毛线帽石头爷爷、太阳蛋炸酱面、橘子雨伞与街头碎片。",
          photos: (JEJU_DATA && JEJU_DATA.chapters && JEJU_DATA.chapters["rainy-arrival"]) || [],
        },
        {
          id: "aewol",
          titleEn: "AEWOL COAST",
          titleCn: "涯月邑 · 火山礁石与碧蓝海湾",
          cover: (JEJU_DATA && JEJU_DATA.covers && JEJU_DATA.covers.aewol) || "assets/albums/jeju-fav/aewol-01.jpg",
          defaultNote: "涯月海岸黑色玄武岩礁石、翡翠与靛蓝海浪以及海景咖啡白房子。",
          photos: (JEJU_DATA && JEJU_DATA.chapters && JEJU_DATA.chapters.aewol) || [],
        },
        {
          id: "hyeopjae",
          titleEn: "HYEOPJAE & BIYANGDO",
          titleCn: "挟才海滩 · 飞扬岛 / 果冻海 / 浅滩秋千",
          cover: (JEJU_DATA && JEJU_DATA.covers && JEJU_DATA.covers.hyeopjae) || "assets/albums/jeju-fav/hyeopjae-01.jpg",
          defaultNote: "挟才海水浴场薄荷绿果冻海、飞扬岛晴空、浅滩秋千与汉拿峰柑橘摊。",
          photos: (JEJU_DATA && JEJU_DATA.chapters && JEJU_DATA.chapters.hyeopjae) || [],
        },
        {
          id: "sinchang",
          titleEn: "SINCHANG WINDMILLS",
          titleCn: "新昌风车 · 落日木栈道 / 海边咖啡 / 视频",
          cover: (JEJU_DATA && JEJU_DATA.covers && JEJU_DATA.covers.sinchang) || "assets/albums/jeju-fav/sinchang-01.jpg",
          defaultNote: "新昌风车海岸金色落日木栈道、海景咖啡厅、粉紫暮色公路与两段高清竖屏动态视频。",
          photos: (JEJU_DATA && JEJU_DATA.chapters && JEJU_DATA.chapters.sinchang) || [],
        },
        {
          id: "sakura",
          titleEn: "SAKURA AVENUE",
          titleCn: "樱花大道 · 四月花海与蓝白公交",
          cover: (JEJU_DATA && JEJU_DATA.covers && JEJU_DATA.covers.sakura) || "assets/albums/jeju-fav/sakura-01.jpg",
          defaultNote: "四月济州樱花隧道、阳光穿透粉白花瓣与索尼 CCD 蓝白公交车。",
          photos: (JEJU_DATA && JEJU_DATA.chapters && JEJU_DATA.chapters.sakura) || [],
        },
        {
          id: "ccd-gwakji",
          titleEn: "CCD · GWAKJI & SEA",
          titleCn: "索尼 CCD · 郭支海滩 / 海女雕像 / 潮池",
          cover: (JEJU_DATA && JEJU_DATA.covers && JEJU_DATA.covers["ccd-gwakji"]) || "assets/albums/jeju-fav/ccd-gwakji-01.jpg",
          defaultNote: "索尼 CCD 直出的郭支海滩招牌、海女玄武岩雕像、火山潮池与果冻海。",
          photos: (JEJU_DATA && JEJU_DATA.chapters && JEJU_DATA.chapters["ccd-gwakji"]) || [],
        },
      ],
    },
    {
      id: "korea",
      titleEn: "KOREA",
      titleCn: "韩国 · 盆栽演唱会 / 首尔 / 釜山 / 釜山 CCD",
      shortLabel: "Korea '26",
      location: "SEOUL · BUSAN · GOYANG",
      time: "2026.10",
      cover: "assets/albums/korea/m-live-statue.jpg",
      heroVideo: "assets/videos/korea/korea-less-than-zero-live.mp4",
      heroLiveMode: true,
      heroLiveTitle: "Less Than Zero (Live)",
      heroLiveAccent: "#38B6FF",
      heroLiveVideos: [
        {
          id: "live-ltz",
          num: "01",
          title: "Less Than Zero",
          sub: "Goyang Stadium Live",
          duration: "04:03",
          src: "assets/videos/korea/korea-less-than-zero-live.mp4",
          remoteSrc: "https://github.com/Kcoffeeee/Kcoffeeee.github.io/releases/download/korea-live-hd-v1/korea-less-than-zero-live.mp4",
          mobileSrc: "assets/videos/korea/mobile-less-than-zero-live.mp4",
          poster: "assets/videos/korea/mobile-less-than-zero-poster.jpg",
          fallbackAccent: "#38B6FF",
          stageCues: [
            [0, "#38B6FF"], [40, "#1E90FF"], [86, "#42D6FF"], [132, "#5B7BFF"],
            [176, "#2BB8FF"], [215, "#7CE0FF"],
          ],
        },
        {
          id: "live-blinding",
          num: "02",
          title: "Blinding Lights",
          sub: "Goyang Stadium Live",
          duration: "04:19",
          src: "assets/videos/korea/korea-blinding-lights-live.mp4",
          remoteSrc: "https://github.com/Kcoffeeee/Kcoffeeee.github.io/releases/download/korea-live-hd-v1/korea-blinding-lights-live.mp4",
          mobileSrc: "assets/videos/korea/mobile-blinding-lights-live.mp4",
          poster: "assets/videos/korea/mobile-blinding-lights-poster.jpg",
          fallbackAccent: "#FFB224",
          stageCues: [
            [0, "#FFB224"], [38, "#FF8C1A"], [78, "#FFD147"], [126, "#B45CFF"],
            [168, "#FFB224"], [212, "#FF5E3A"], [240, "#FFD659"],
          ],
        },
        {
          id: "live-moth",
          num: "03",
          title: "Moth To A Flame",
          sub: "Intro Transition → Exit",
          duration: "06:12",
          src: "assets/videos/korea/korea-moth-live-hero.mp4",
          remoteSrc: "https://github.com/Kcoffeeee/Kcoffeeee.github.io/releases/download/korea-live-hd-v1/korea-moth-live-hero.mp4",
          mobileSrc: "assets/videos/korea/mobile-moth-live-hero.mp4",
          poster: "assets/videos/korea/mobile-moth-poster.jpg",
          fallbackAccent: "#FF3B4E",
          stageCues: [
            [0, "#FF3B4E"], [24, "#FF5828"], [62, "#FF2E54"], [118, "#FF7A24"],
            [175, "#FF3344"], [240, "#FFA024"], [305, "#FF3B4E"], [345, "#FFB836"],
          ],
        },
      ],
      headerArt: "assets/art/korea-header.jpg",
      artMeta: {
        fig: "FIG. 03 · 37.5665° N 126.9780° E",
        sub: "SEOUL · BUSAN · STADIUM BEAM",
        accent: [30, 91, 255],
        spark: [218, 42, 68],
        glyphs: "03|/\\[]::+·XO",
      },
      soundtrack: {
        id: "korea-id-rather-be-alone",
        title: "I'd Rather Be Alone",
        artist: "Tinashe · Popstar",
        shortLabel: "01 I'd Rather Be Alone",
        src: "assets/music/full-popstar.m4a",
        coverType: "img",
        coverSrc: "assets/covers/popstar.jpg",
        accent: "#C94A78",
        lyricKey: "korea-id-rather-be-alone",
        startSec: 0,
        endSec: 0,
      },
      soundtracks: [
        {
          id: "korea-id-rather-be-alone",
          title: "I'd Rather Be Alone",
          artist: "Tinashe · Popstar",
          shortLabel: "01 I'd Rather Be Alone",
          src: "assets/music/full-popstar.m4a",
          coverType: "img",
          coverSrc: "assets/covers/popstar.jpg",
          accent: "#C94A78",
          lyricKey: "korea-id-rather-be-alone",
          startSec: 0,
          endSec: 0,
        },
        {
          id: "korea-moth-to-a-flame",
          title: "Moth To A Flame",
          artist: "Swedish House Mafia & The Weeknd · Dawn FM",
          shortLabel: "02 Moth To A Flame",
          src: "assets/music/korea-moth-to-a-flame-hq.m4a",
          coverType: "img",
          coverSrc: "assets/covers/moth-to-a-flame.jpg",
          accent: "#2F6E82",
          lyricKey: "korea-moth-to-a-flame",
          startSec: 0,
          endSec: 0,
        },
        {
          id: "korea-over-now",
          title: "Over Now",
          artist: "Calvin Harris & The Weeknd · Over Now",
          shortLabel: "03 Over Now",
          src: "assets/music/korea-over-now.m4a",
          coverType: "img",
          coverSrc: "assets/covers/over-now.jpg",
          accent: "#D93B8E",
          lyricKey: "korea-over-now",
          startSec: 0,
          endSec: 0,
        },
      ],
      defaultNote: "2026 年秋天的韩国之行：高阳体育场盆栽（The Weeknd）赤红与翡翠激光之夜、南山万家灯火与汉江日落，以及晴朗蔚蓝的釜山广安里海滩。",
      subAlbums: [
        {
          id: "concert",
          titleEn: "CONCERT · LIVE",
          titleCn: "盆栽演唱会 · 高阳体育场（原片 + 3段现场视频）",
          cover: "assets/albums/korea/m-live-redsilh.jpg",
          defaultNote: "「我怎么一直在天上飞……」——高阳体育场 The Weeknd 全部高清原片与 3 段可直接点开播放的现场视频。",
          photos: [
            "assets/videos/korea/weeknd-green-live.mp4",
            "assets/albums/korea/m-live-ticket.jpg",
            "assets/albums/korea/m-live-lawn.jpg",
            "assets/albums/korea/m-live-statue.jpg",
            "assets/albums/korea/live-add-08.jpg",
            "assets/albums/korea/live-add-09.jpg",
            "assets/albums/korea/live-add-01.jpg",
            "assets/albums/korea/live-add-10.jpg",
            "assets/albums/korea/m-live-redsilh.jpg",
            "assets/videos/korea/weeknd-red-stage.mp4",
            "assets/albums/korea/m-live-redcloaks.jpg",
            "assets/albums/korea/live-add-11.jpg",
            "assets/albums/korea/live-add-02.jpg",
            "assets/albums/korea/m-live-greenlaser.jpg",
            "assets/albums/korea/m-live-greenstage.jpg",
            "assets/albums/korea/live-add-03.jpg",
            "assets/albums/korea/live-add-12.jpg",
            "assets/albums/korea/live-add-04.jpg",
            "assets/albums/korea/live-add-05.jpg",
            "assets/albums/korea/m-live-blueface.jpg",
            "assets/albums/korea/m-live-pinkmist.jpg",
            "assets/albums/korea/m-live-beams.jpg",
            "assets/albums/korea/m-live-whitelaser.jpg",
            "assets/videos/korea/goyang-purple-live.mp4",
            "assets/albums/korea/m-live-purple.jpg",
            "assets/albums/korea/m-live-whiteburst.jpg",
            "assets/albums/korea/m-live-bluexo.jpg",
            "assets/albums/korea/live-add-13.jpg",
            "assets/albums/korea/live-add-06.jpg",
            "assets/albums/korea/live-add-07.jpg",
          ],
        },
        {
          id: "seoul",
          titleEn: "SEOUL",
          titleCn: "首尔 · 南山夜色 / 汉江 / 街头与碎片",
          cover: (KR_DATA && KR_DATA.covers && KR_DATA.covers.seoul) || "assets/albums/korea-fav/seoul-12.jpg",
          defaultNote: "抵韩云海、汉江日落桥梁、亮起 THE WEEKND 绿光的南山首尔塔、明洞与街巷夜色以及离境前夕的温柔日常。",
          photos: (KR_DATA && KR_DATA.chapters && KR_DATA.chapters.seoul) || [
            "assets/albums/korea/m-seoul-namsan-view.jpg","assets/albums/korea/m-seoul-namsan-tower.jpg",
          ],
        },
        {
          id: "busan",
          titleEn: "BUSAN",
          titleCn: "釜山 · 广安里海滩 / 广安大桥 / 街头与咖啡",
          cover: (KR_DATA && KR_DATA.covers && KR_DATA.covers.busan) || "assets/albums/korea-fav/busan-08.jpg",
          defaultNote: "KTX 南下釜山、绿树铁轨、草棚下的广安里海滩、蔚蓝与金色余晖中的广安大桥、芒果冰沙与华夫饼。",
          photos: (KR_DATA && KR_DATA.chapters && KR_DATA.chapters.busan) || [
            "assets/albums/korea/m-busan-tracks-1.jpg","assets/albums/korea/m-busan-bridge-1.jpg",
          ],
        },
        {
          id: "ccd-busan",
          titleEn: "CCD · BUSAN",
          titleCn: "釜山 CCD · 广安里海滩 / 广安大桥 / 暮色街巷",
          cover: (KR_DATA && KR_DATA.covers && KR_DATA.covers["ccd-busan"]) || "assets/albums/korea-fav/ccd-busan-02.jpg",
          defaultNote: "索尼 CCD 直出的广安里蔚蓝海岸、沙滩白鸽、草棚与广安大桥剪影，以及暮色中的釜山街巷。",
          photos: (KR_DATA && KR_DATA.chapters && KR_DATA.chapters["ccd-busan"]) || [],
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
      heroImage: "assets/albums/film/film-hero-bg.jpg",
      autoPlayTrackId: "film-fell-again",
      headerArt: "assets/art/film-header.jpg",
      artMeta: {
        fig: "FIG. 04 · 35MM · ISO 200 C-41",
        sub: "FUJI C200 · OPTICAL RAY DIAGRAM",
        accent: [24, 79, 168],
        spark: [27, 138, 86],
        glyphs: "04[]::+·ƒ35mm",
      },
      soundtrack: {
        id: "film-fell-again",
        title: "Fell Again",
        artist: "Cikho · Fell Again",
        shortLabel: "01 Fell Again",
        src: "assets/music/film-fell-again.m4a",
        coverType: "img",
        coverSrc: "assets/covers/fell-again.jpg",
        accent: "#0E86E5",
        lyricKey: "film-fell-again",
        startSec: 0,
        endSec: 0,
      },
      soundtracks: [
        {
          id: "film-fell-again",
          title: "Fell Again",
          artist: "Cikho · Fell Again",
          shortLabel: "01 Fell Again",
          src: "assets/music/film-fell-again.m4a",
          coverType: "img",
          coverSrc: "assets/covers/fell-again.jpg",
          accent: "#0E86E5",
          lyricKey: "film-fell-again",
          startSec: 0,
          endSec: 0,
        },
        {
          id: "film-drive",
          title: "Drive",
          artist: "The Weeknd · Hurry Up Tomorrow",
          shortLabel: "02 Drive",
          src: "assets/music/film-drive.m4a",
          coverType: "img",
          coverSrc: "assets/covers/weeknd-drive.jpg",
          accent: "#9A5B25",
          lyricKey: "film-drive",
          startSec: 0,
          endSec: 0,
        },
        {
          id: "film-slide",
          title: "Slide",
          artist: "Calvin Harris (feat. Frank Ocean & Migos) · Slide",
          shortLabel: "03 Slide",
          src: "assets/music/film-slide.m4a",
          coverType: "img",
          coverSrc: "assets/covers/calvin-slide.jpg",
          accent: "#1E7A4E",
          lyricKey: "film-slide",
          startSec: 0,
          endSec: 0,
        },
      ],
      defaultNote: "完整收录两卷未拼贴的 35mm 胶卷原片：第一卷济州海与风车落日（「第一卷大成功！」）与第二卷富士 C200 釜山首尔夜樱与演唱会（「🎞️2.0」）。",
      subAlbums: [
        {
          id: "jeju-roll",
          titleEn: "ROLL 01 · JEJU 35MM",
          titleCn: "第一卷 · 济州 35mm 原片（19张无拼贴）",
          cover: "assets/albums/film/j1-09-windmills1.jpg",
      headerArt: "assets/art/film-header.jpg",
      artMeta: {
        fig: "FIG. 04 · 35MM · ISO 200 C-41",
        sub: "FUJI C200 · OPTICAL RAY DIAGRAM",
        accent: [24, 79, 168],
        spark: [27, 138, 86],
        glyphs: "04[]::+·ƒ35mm",
      },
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
    {
      id: "urumqi",
      titleEn: "URUMQI",
      titleCn: "乌鲁木齐 · 鸟市的雪 / 教室&自习 / 校园&学校路上 / 晚霞 / 晚风与月亮 / 和朋友们",
      shortLabel: "Urumqi HS",
      location: "URUMQI · 43.8256°N 87.6168°E · ORIGIN",
      time: "HIGH SCHOOL",
      themeAccent: "#6B7F3C",
      autoPlayTrackId: "urumqi-dtmf",
      cover: (UMQ_DATA && UMQ_DATA.covers && UMQ_DATA.covers["dusk-night"]) || "assets/albums/urumqi-hs/dusk-night-05.jpg",
      heroVideo: "assets/videos/urumqi/urumqi-hero-ccd.mp4",
      heroVideoPoster: (UMQ_DATA && UMQ_DATA.covers && UMQ_DATA.covers["campus-courtyard"]) || "assets/albums/urumqi-hs/campus-courtyard-04.jpg",
      headerArt: "assets/collages/urumqi-contact-sheet.jpg",
      artMeta: {
        fig: "ORIGIN · 43.8256° N 87.6168° E",
        sub: "URUMQI HIGH SCHOOL · SONY CCD ARCHIVE",
        accent: [200, 100, 40],
        spark: [224, 152, 68],
        glyphs: "43°N/87°E::CCD",
      },
      soundtrack: {
        id: "urumqi-dtmf",
        title: "DtMF",
        artist: "Bad Bunny · DeBÍ TiRAR MáS FOToS",
        shortLabel: "01 DtMF",
        src: "assets/music/urumqi-dtmf.mp3",
        coverType: "img",
        coverSrc: "assets/covers/urumqi-dtmf.jpg",
        accent: "#6B7F3C",
        lyricKey: "urumqi-dtmf",
        startSec: 0,
        endSec: 0,
      },
      soundtracks: [
        {
          id: "urumqi-dtmf",
          title: "DtMF",
          artist: "Bad Bunny · DeBÍ TiRAR MáS FOToS",
          shortLabel: "01 DtMF",
          src: "assets/music/urumqi-dtmf.mp3",
          coverType: "img",
          coverSrc: "assets/covers/urumqi-dtmf.jpg",
          accent: "#6B7F3C",
          lyricKey: "urumqi-dtmf",
          startSec: 0,
          endSec: 0,
        },
        {
          id: "urumqi-texas",
          title: "Texas",
          artist: "keshi · Requiem",
          shortLabel: "02 Texas",
          src: "assets/music/urumqi-texas.mp3",
          coverType: "img",
          coverSrc: "assets/covers/urumqi-texas.jpg",
          accent: "#8B7E66",
          lyricKey: "urumqi-texas",
          startSec: 0,
          endSec: 0,
        },
        {
          id: "urumqi-the-greatest",
          title: "The greatest",
          artist: "Lana Del Rey · Norman Fucking Rockwell!",
          shortLabel: "03 The greatest",
          src: "assets/music/urumqi-the-greatest.mp3",
          coverType: "img",
          coverSrc: "assets/covers/urumqi-the-greatest.jpg",
          accent: "#3F88B8",
          lyricKey: "urumqi-the-greatest",
          startSec: 0,
          endSec: 0,
        },
      ],
      defaultNote: "乌鲁木齐高中三年：冬夜雪光、晚自习台灯与高考倒计时、夏日绿荫、22点的晚霞与 Sony CCD 碎片。",
      subAlbums: [
        {
          id: "snow-winter",
          titleEn: "鸟市的雪",
          titleCn: "SNOW & WINTER · 雾夜操场与清晨雪街",
          handwrittenHero: true,
          heroHandwrittenPlate: "assets/handwriting/hero-snow-winter.png?v=20261229-hw3",
          cover: (UMQ_DATA && UMQ_DATA.covers && UMQ_DATA.covers["snow-winter"]) || "assets/albums/urumqi-hs/snow-winter-11.jpg",
          defaultNote: "雪后清晨、蓝调雪径、大雾里亮着一盏灯的操场，以及粉橘色黄昏的林荫雪路。",
          photos: (UMQ_DATA && UMQ_DATA.chapters && UMQ_DATA.chapters["snow-winter"]) || [],
        },
        {
          id: "classroom-desk",
          titleEn: "教室&自习",
          titleCn: "CLASSROOM & STUDY · 晚自习台灯与黑板倒计时",
          handwrittenHero: true,
          heroHandwrittenPlate: "assets/handwriting/hero-classroom-desk.png?v=20261229-hw",
          cover: (UMQ_DATA && UMQ_DATA.covers && UMQ_DATA.covers["classroom-desk"]) || "assets/albums/urumqi-hs/classroom-desk-05.jpg",
          defaultNote: "厚德励志教室、30天到10天的黑板倒计时、暖黄台灯与世界地图、逆光放空的走廊。",
          photos: (UMQ_DATA && UMQ_DATA.chapters && UMQ_DATA.chapters["classroom-desk"]) || [],
        },
        {
          id: "campus-courtyard",
          titleEn: "校园&学校路上",
          titleCn: "CAMPUS & WALK · 树影、烈日与上下学小路",
          handwrittenHero: true,
          heroHandwrittenPlate: "assets/handwriting/hero-campus-courtyard.png?v=20261229-hw",
          cover: (UMQ_DATA && UMQ_DATA.covers && UMQ_DATA.covers["campus-courtyard"]) || "assets/albums/urumqi-hs/campus-courtyard-04.jpg",
          defaultNote: "盛夏烈日耀斑、通往红亭子的小路、雨后倒影与上下学路上的林荫道。",
          photos: (UMQ_DATA && UMQ_DATA.chapters && UMQ_DATA.chapters["campus-courtyard"]) || [],
        },
        {
          id: "sunset-dusk",
          titleEn: "晚霞",
          titleCn: "22:00 SUNSET · 属于乌鲁木齐时差的落日橘金",
          handwrittenHero: "sunset",
          heroHandwrittenPlate: "assets/handwriting/hero-sunset-dusk.png?v=20261229-hw2",
          heroHandwrittenKeepMeta: true,
          cover: (UMQ_DATA && UMQ_DATA.covers && UMQ_DATA.covers["sunset-dusk"]) || "assets/albums/urumqi-hs/dusk-night-05.jpg",
          defaultNote: "属于乌鲁木齐时差的 22 点晚霞、楼缝间的落日橘金与粉蓝余晖。",
          photos: (UMQ_DATA && UMQ_DATA.chapters && UMQ_DATA.chapters["sunset-dusk"]) || [],
        },
        {
          id: "night-moon",
          titleEn: "晚风/月亮",
          titleCn: "NIGHT BREEZE & MOON · 月色、夜风与模糊光轨",
          handwrittenHero: true,
          heroHandwrittenPlate: "assets/handwriting/hero-night-moon.png?v=20261229-hw3",
          cover: (UMQ_DATA && UMQ_DATA.covers && UMQ_DATA.covers["night-moon"]) || "assets/albums/urumqi-hs/dusk-night-03.jpg",
          defaultNote: "深蓝夜色里高悬的月亮、晚自习放学后的晚风、微晃的球场与校门光影。",
          photos: (UMQ_DATA && UMQ_DATA.chapters && UMQ_DATA.chapters["night-moon"]) || [],
        },
        {
          id: "friends",
          titleEn: "和朋友们",
          titleCn: "WITH FRIENDS · 并肩、发光与青春",
          handwrittenHero: true,
          heroHandwrittenPlate: "assets/handwriting/hero-friends.png?v=20261229-hw4",
          cover: (UMQ_DATA && UMQ_DATA.covers && UMQ_DATA.covers["friends"]) || "assets/albums/urumqi-hs/friends-01.jpg",
          defaultNote: "春游草地、黑板与老师、走廊镜面、校巴窗帘与一起发光的青春合照。",
          photos: (UMQ_DATA && UMQ_DATA.chapters && UMQ_DATA.chapters["friends"]) || [],
        },
      ],
    },
  ];

  const DEFAULT_PROFILE = {
    name: "苹果气泡美式",
    bio: "记忆储藏室",
    email: "jinrongthecreator111@gmail.com",
    githubLabel: "Kcoffeeee",
    githubUrl: "https://github.com/Kcoffeeee",
    neteaseLabel: "网易云音乐主页",
    neteaseUrl: "https://music.163.com/#/user/home?id=8044799777",
    location: "SHANGHAI · ON THE ROAD",
  };

  // Friend Links (add friends here to publish globally to all visitors, e.g. { id: "fl-1", name: "朋友站名", url: "https://...", note: "一句话简介" })
  const DEFAULT_FRIEND_LINKS = [];

  // Persistence Keys
  const PROFILE_KEY = "jr_black_profile_v11";
  const FRIEND_LINKS_KEY = "jr_friend_links_v1";
  const SHELF_ALBUMS_KEY = "jr_shelf_albums_v20";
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
    "al-gtavi":         "#C81D8C", // Justice Grand Theft Auto VI neon Vice City magenta-violet
    "al-petal":         "#262B36", // Ariana petal monochrome graphite ink
    "al-dttg":          "#D62828", // Tyler DON'T TAP THE GLASS vivid crimson
    "al-midwest":       "#C95F28", // Chappell Roan theater burnt coral-gold
    "al-melodrama":     "#1E4ED8", // Lorde Melodrama cobalt-ultramarine painting
    "al-backward":      "#234BB8", // Jordan Ward BACKWARD deep cobalt
    "al-essexhoney":    "#9E6324", // Blood Orange Essex Honey rich amber-ochre
    "al-spergy":        "#A82424", // Daniel Caesar Son Of Spergy velvet crimson
    "al-neverenough":   "#3864FF", // Daniel Caesar NEVER ENOUGH electric cobalt
    "al-flowerboy":     "#C97A00", // Tyler Flower Boy deep sunflower honey
    "al-cmiygl":        "#2B88B8", // Tyler CALL ME IF YOU GET LOST: The Estate Sale sky blue
    "al-channelorange": "#E65C00", // Frank Ocean channel ORANGE signature orange
    "al-nostalgia":     "#D95610", // Frank Ocean nostalgia, ULTRA. burnt BMW E30 orange
    "al-lonnybreaux":   "#0B8F56", // Frank Ocean The Lonny Breaux Collection signature emerald green
    "al-hmhas":         "#16689E", // Billie Eilish HIT ME HARD AND SOFT ocean abyss blue
    "al-modusvivendi":  "#E8561A", // 070 Shake Modus Vivendi cybernetic chrome-orange
    "al-lngshot":       "#C42530", // LNGSHOT S.W.I.S.H. chrome-crimson
    "al-delulupack":    "#D93B5E", // KiiiKiii Delulu Pack cherry-rose crimson
    "al-dawnfm":        "#1D64A8", // The Weeknd Dawn FM synth slate-blue
    "al-blonde":        "#1B7A54", // Frank Ocean Blonde deep sage-emerald
    "al-ctrl":          "#1E7A45", // SZA Ctrl lush forest green
    "al-sos":           "#184FA8", // SZA SOS Pacific cobalt blue
    "al-inrainbows":    "#D45514", // Radiohead In Rainbows warm vermilion
  };

  const ALBUM_CURATION_META = {
    "al-popstar":       { genre: "ALT R&B",         label: "NICE LIFE" },
    "al-gtavi":         { genre: "ELECTRO SCORE",   label: "ED BANGER" },
    "al-petal":         { genre: "DREAM POP",       label: "REPUBLIC" },
    "al-dttg":          { genre: "HIP-HOP",         label: "COLUMBIA" },
    "al-midwest":       { genre: "SYNTH POP",       label: "ISLAND / AMUSEMENT" },
    "al-melodrama":     { genre: "ART POP",         label: "UNIVERSAL" },
    "al-backward":      { genre: "ALT R&B / FUNK",  label: "INTERSCOPE" },
    "al-essexhoney":    { genre: "INDIE SOUL",      label: "DOMINO" },
    "al-spergy":        { genre: "NEO-SOUL",        label: "REPUBLIC" },
    "al-neverenough":   { genre: "ALT R&B",         label: "REPUBLIC" },
    "al-flowerboy":     { genre: "HIP-HOP / JAZZ",  label: "COLUMBIA" },
    "al-cmiygl":        { genre: "HIP-HOP",         label: "COLUMBIA" },
    "al-channelorange": { genre: "ALT R&B",         label: "DEF JAM" },
    "al-nostalgia":     { genre: "ALT R&B MIXTAPE", label: "INDEPENDENT" },
    "al-lonnybreaux":   { genre: "R&B ARCHIVE",     label: "UNRELEASED" },
    "al-hmhas":         { genre: "ALT POP",         label: "DARKROOM / INTERSCOPE" },
    "al-modusvivendi":  { genre: "SYNTH R&B",       label: "G.O.O.D. / DEF JAM" },
    "al-lngshot":       { genre: "ALT HIP-HOP",     label: "INDEPENDENT" },
    "al-delulupack":    { genre: "K-POP / DANCE",   label: "STARSHIP ENT." },
    "al-dawnfm":        { genre: "SYNTHWAVE POP",   label: "XO / REPUBLIC" },
    "al-blonde":        { genre: "AVANT-SOUL",      label: "BOYS DON'T CRY" },
    "al-ctrl":          { genre: "ALT R&B",         label: "TOP DAWG ENT." },
    "al-sos":           { genre: "R&B / POP",       label: "TOP DAWG / RCA" },
    "al-inrainbows":    { genre: "ART ROCK",        label: "XL RECORDINGS" },
  };

  // State
  let activeAlbumIdx = 0;
  let activeSubAlbumId = null;
  let activeCarouselIdx = 0;
  let activeEmojiCatId = "gblobs";
  let currentPhotosFlat = [];
  let currentLightboxIdx = 0;
  let selectedPinnedId = null;
  let viewingShelfAlbumId = null;
  let viewingShelfBookId = null;
  let activeShelfTrackId = "al-modusvivendi";
  let activeShelfTrackSubId = null;
  let shelfPlayRequest = 0;
  let pendingShelfPlay = 0;
  let shelfTrackBounds = { start: 0, end: 0 };
  let currentTrackBounds = { start: 0, end: 0 };
  let diarySaveTimer = null;
  let userMutedBgm = false;
  let bgmUnlocked = false;

  // 3D Wheel Orbit State
  let wheelRotY = -18;
  let wheelRotX = -9.5;
  let targetRotY = -18;
  let targetRotX = -9.5;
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
  if (USE_COS_MEDIA) {
    [bgmAudio, shelfAudio, albumAudio].forEach((el) => { if (el) el.crossOrigin = "anonymous"; });
    if (bgmAudio) {
      bgmAudio.src = cosUrl("assets/bgm-broken-heart-inst.mp3");
      bgmAudio.addEventListener("error", () => {
        if (bgmAudio.dataset.cosFb) return;
        bgmAudio.dataset.cosFb = "1";
        bgmAudio.src = "assets/bgm-broken-heart-inst.mp3";
      });
    }
  }
  const audioToggleBtn = document.getElementById("audioToggleBtn");
  const audioLabel = document.getElementById("audioLabel");
  const bgmConsole = document.getElementById("bgmConsole");
  const bgmNowTrack = document.getElementById("bgmNowTrack");
  const bgmSourceTag = document.getElementById("bgmSourceTag");
  const bgmBackTimelessBtn = document.getElementById("bgmBackTimelessBtn");
  const bgmMuteBtn = document.getElementById("bgmMuteBtn");
  const bgmVolumeSlider = document.getElementById("bgmVolumeSlider");
  const bgmVolumeVal = document.getElementById("bgmVolumeVal");
  const detailAudioBtn = document.getElementById("detailAudioBtn");
  const detailAudioLabel = document.getElementById("detailAudioLabel");
  const detailBackTimelessBtn = document.getElementById("detailBackTimelessBtn");

  const homeView = document.getElementById("homeView");
  const detailView = document.getElementById("detailView");
  const wheelViewport = document.getElementById("wheelViewport");
  const wheelScene = document.getElementById("wheelScene");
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
  const spDur = document.getElementById("spDur");
  const spPlayBtn = document.getElementById("spPlayBtn");
  const spPlayIcon = document.getElementById("spPlayIcon");
  const spNoteBtn = document.getElementById("spNoteBtn");
  const spTrackSwitcher = document.getElementById("spTrackSwitcher");

  // Left-Side Listening Room Dynamic MV Stage DOM
  const listeningSide = document.getElementById("listeningSide");
  const listeningMvStage = document.getElementById("listeningMvStage");
  const listeningMvFrame = document.getElementById("listeningMvFrame");
  const listeningMvVideo = document.getElementById("listeningMvVideo");
  const listeningMvTag = document.getElementById("listeningMvTag");
  const listeningMvFsBtn = document.getElementById("listeningMvFsBtn");
  const soundSigLeft = document.getElementById("soundSigLeft");
  const soundSigRight = document.getElementById("soundSigRight");
  const soundMvToggleBtn = document.getElementById("soundMvToggleBtn");
  let userPrefer3dInSoundRoom = false;
  let mvSampleCanvas = null;
  let mvSampleCtx = null;
  let mvSampleTimer = null;
  let mvBgRgb = [255, 255, 255];
  let mvAccentRgb = [30, 91, 255];
  let mvIsDarkMode = false;

  // Multi-Line Rolling Synced Lyrics Beside Albums & LRC Editor Modal DOM
  const lyricFloatDock = document.getElementById("lyricFloatDock");
  const lyricPrev2 = document.getElementById("lyricPrev2");
  const lyricPrev1 = document.getElementById("lyricPrev1");
  const lyricCurrentLine = document.getElementById("lyricCurrentLine");
  const lyricNextLine = document.getElementById("lyricNext1");
  const lyricNext2 = document.getElementById("lyricNext2");
  const openLrcModalBtn = document.getElementById("openLrcModalBtn");
  const lrcModal = document.getElementById("lrcModal");
  const lrcModalTrackLabel = document.getElementById("lrcModalTrackLabel");
  const lrcFileInput = document.getElementById("lrcFileInput");
  const lrcTextarea = document.getElementById("lrcTextarea");
  const lrcForm = document.getElementById("lrcForm");
  const resetLrcBtn = document.getElementById("resetLrcBtn");

  const bookRack = document.getElementById("bookRack");
  const bookGlideThumb = document.getElementById("bookGlideThumb");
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
  const camera3dCanvas = document.getElementById("camera3dCanvas");
  const camFxToggleBtn = document.getElementById("camFxToggleBtn");
  const camEnterLilyBtn = document.getElementById("camEnterLilyBtn");
  const irisPortal = document.getElementById("irisPortal");
  const flowerView = document.getElementById("flowerView");
  const exhibitionStage = document.getElementById("exhibitionStage");
  const exhibitionLeaderSvg = document.getElementById("exhibitionLeaderSvg");
  const exhibitionWall = document.getElementById("exhibitionWall");
  const filmBagStage = document.getElementById("filmBagStage");
  const filmBagCanvas = document.getElementById("filmBagCanvas");
  const flowerBackHomeBtn = document.getElementById("flowerBackHomeBtn");
  const flowerAudioBtn = document.getElementById("flowerAudioBtn");
  const flowerAudioLabel = document.getElementById("flowerAudioLabel");
  const flowerBackTimelessBtn = document.getElementById("flowerBackTimelessBtn");
  const brAudioBtn = document.getElementById("brAudioBtn");
  const brAudioLabel = document.getElementById("brAudioLabel");
  const brBackTimelessBtn = document.getElementById("brBackTimelessBtn");
  const wrMusicToggleBtn = document.getElementById("wrMusicToggleBtn");
  const wrMusicIco = document.getElementById("wrMusicIco");
  const wrMusicLbl = document.getElementById("wrMusicLbl");

  // Flower Editorial Index Spread DOM
  const flowerSpotlight = document.getElementById("flowerSpotlight");
  const spotlightCounter = document.getElementById("spotlightCounter");
  const spotlightOpenAlbumBtn = document.getElementById("spotlightOpenAlbumBtn");
  const spotlightBackBtn = document.getElementById("spotlightBackBtn");
  const spotlightPrevBtn = document.getElementById("spotlightPrevBtn");
  const spotlightNextBtn = document.getElementById("spotlightNextBtn");
  const spotlightMainImg = document.getElementById("spotlightMainImg");
  const spotlightKicker = document.getElementById("spotlightKicker");
  const spotlightTitle = document.getElementById("spotlightTitle");
  const spotlightMetaLine = document.getElementById("spotlightMetaLine");
  const spotlightMetaSub = document.getElementById("spotlightMetaSub");
  const spotlightIndexStage = document.getElementById("spotlightIndexStage");
  const spotlightLeaderSvg = document.getElementById("spotlightLeaderSvg");
  const spotlightLeftCol = document.getElementById("spotlightLeftCol");
  const spotlightRightCol = document.getElementById("spotlightRightCol");
  const spotlightPlateWrap = document.getElementById("spotlightPlateWrap");
  const spotlightAnchors = document.getElementById("spotlightAnchors");

  // Detail View DOM
  const backGalleryBtn = document.getElementById("backGalleryBtn");
  const closeProjectBtn = document.getElementById("closeProjectBtn");
  const detailPrevBtn = document.getElementById("detailPrevBtn");
  const detailNextBtn = document.getElementById("detailNextBtn");
  const detailTopCounter = document.getElementById("detailTopCounter");

  const albumHeroBanner = document.querySelector(".album-hero-banner");
  const heroBgVideo = document.getElementById("heroBgVideo");
  const heroBgImg = document.getElementById("heroBgImg");
  const heroLiveControls = document.getElementById("heroLiveControls");
  const heroLiveSwitcher = document.getElementById("heroLiveSwitcher");
  const hlcPlayBtn = document.getElementById("hlcPlayBtn");
  const hlcBadge = document.getElementById("hlcBadge");
  const hlcSeekBar = document.getElementById("hlcSeekBar");
  const hlcTime = document.getElementById("hlcTime");
  const hlcMuteBtn = document.getElementById("hlcMuteBtn");
  const hlcFullBtn = document.getElementById("hlcFullBtn");
  const detailKicker = document.getElementById("detailKicker");
  const detailTitleEn = document.getElementById("detailTitleEn");
  const detailTitleCn = document.getElementById("detailTitleCn");
  const detailLocation = document.getElementById("detailLocation");
  const detailTime = document.getElementById("detailTime");
  const detailArchiveMeta = document.getElementById("detailArchiveMeta");
  const heroArtCol = document.getElementById("heroArtCol");
  const heroArtStage = document.getElementById("heroArtStage");
  const heroArtImg = document.getElementById("heroArtImg");
  const heroArtCanvas = document.getElementById("heroArtCanvas");
  const heroArtFig = document.getElementById("heroArtFig");
  const heroArtFxBtn = document.getElementById("heroArtFxBtn");
  const heroArtMetaLeft = document.getElementById("heroArtMetaLeft");
  const heroArtMetaRight = document.getElementById("heroArtMetaRight");

  const albumPlayerCard = document.getElementById("albumPlayerCard");
  const playerStatusDot = document.getElementById("playerStatusDot");
  const albumCoverVideo = document.getElementById("albumCoverVideo");
  const albumCoverImg = document.getElementById("albumCoverImg");
  const albumTrackTitle = document.getElementById("albumTrackTitle");
  const albumTrackArtist = document.getElementById("albumTrackArtist");
  const albumTrackSwitcher = document.getElementById("albumTrackSwitcher");
  const albumLyricsFloat = document.getElementById("albumLyricsFloat");
  const albumLyricCurr = document.getElementById("albumLyricCurr");
  const albumLyricNext = document.getElementById("albumLyricNext");
  const albumPlayBtn = document.getElementById("albumPlayBtn");
  const albumPlayIcon = document.getElementById("albumPlayIcon");
  const albumSeekBar = document.getElementById("albumSeekBar");
  const albumCurrentTime = document.getElementById("albumCurrentTime");
  const albumDurationTime = document.getElementById("albumDurationTime");

  const subalbumsSection = document.getElementById("subalbumsSection");
  const subalbumsGrid = document.getElementById("subalbumsGrid");
  const subalbumAllBtn = document.getElementById("subalbumAllBtn");
  const subalbumHintBadge = document.getElementById("subalbumHintBadge");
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
  const viewAlbumTracks = document.getElementById("viewAlbumTracks");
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

  const friendsModal = document.getElementById("friendsModal");
  const openFriendsModalBtn = document.getElementById("openFriendsModalBtn");
  const friendsCountLabel = document.getElementById("friendsCountLabel");
  const sidebarFriendsList = document.getElementById("sidebarFriendsList");
  const friendsModalList = document.getElementById("friendsModalList");
  const friendsModalEmpty = document.getElementById("friendsModalEmpty");
  const addFriendForm = document.getElementById("addFriendForm");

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
  [addAlbumModal, viewAlbumModal, addBookModal, viewBookModal, profileModal, friendsModal, lrcModal].forEach((m) => {
    if (m) m.addEventListener("click", (e) => { if (e.target === m) m.hidden = true; });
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
      if (def.mvSrc && (next.mvSrc !== def.mvSrc || !next.mvFallbackBg)) {
        next.mvSrc = def.mvSrc;
        next.mvAspect = def.mvAspect || "16 / 9";
        next.mvMeta = def.mvMeta || "";
        next.mvFallbackBg = def.mvFallbackBg || null;
        next.mvFallbackAccent = def.mvFallbackAccent || null;
        changed = true;
      }
      return next;
    });
    if (changed) saveStore(SHELF_ALBUMS_KEY, merged);
    return merged;
  }

  let wheelZPush = -195;

  function computeWheelGeometry(count) {
    const availW = Math.max(280, (wheelViewport && wheelViewport.clientWidth) || 680);
    const baseCard = count >= 14 ? 86 : (count >= 8 ? 98 : 122);
    const baseGap = count >= 14 ? 13 : 15;
    const baseRadius = count >= 8
      ? Math.round((count * (baseCard + baseGap)) / (2 * Math.PI))
      : clamp(128 + Math.max(0, count - 4) * 20, 128, 210);
    // Guarantee 100% of the 360-degree circular ring stays completely exposed inside availW
    const targetHalfSpan = availW * 0.43;
    const estHalfSpan = baseRadius * 0.88 + baseCard * 0.54;
    const scale = Math.min(1.6, targetHalfSpan / Math.max(1, estHalfSpan));
    const cardSize = Math.round(clamp(baseCard * scale, 40, 148));
    const radius = Math.round(baseRadius * scale);
    const perspective = Math.round(clamp(availW * 1.65, 760, 1280));
    const zPush = -Math.round(radius * 0.72);
    return { cardSize, radius, perspective, zPush };
  }

  function applyWheelResponsiveLayout() {
    const cards = wheelPivot.querySelectorAll(".wheel-card");
    const count = cards.length || wheelItemCount || 17;
    const { cardSize, radius, perspective, zPush } = computeWheelGeometry(count);
    wheelZPush = zPush;
    wheelPivot.style.setProperty("--card-sz", `${cardSize}px`);
    if (wheelScene) wheelScene.style.perspective = `${perspective}px`;
    cards.forEach((card, idx) => {
      const angle = (360 / count) * idx;
      card.style.transform = `rotateY(${angle}deg) translateZ(${radius}px)`;
    });
  }

  // Small derivatives are only used for thumbnail strips and the album wheel.
  function previewSrc(src) {
    const out = /^assets\/(covers|albums)\/.+\.jpg$/i.test(src)
      ? src.replace("assets/", "assets/preview/").replace(/\.jpg$/i, ".webp") : src;
    return cosUrl(out);
  }

  function renderAlbumWheel() {
    const list = getShelfAlbums();
    wheelPivot.innerHTML = "";
    const count = list.length;
    wheelItemCount = count;
    const { cardSize, radius, perspective, zPush } = computeWheelGeometry(count);
    wheelZPush = zPush;
    wheelPivot.style.setProperty("--card-sz", `${cardSize}px`);
    if (wheelScene) wheelScene.style.perspective = `${perspective}px`;
    const albumCountBadge = document.getElementById("albumCountBadge");
    if (albumCountBadge) albumCountBadge.textContent = `${String(count).padStart(2, "0")} ALBUMS · DRAG OR SCROLL · CLICK COVER TO PLAY`;
    document.getElementById("albumTotal").textContent=count+" ALBUMS";

    list.forEach((al, idx) => {
      const angle = (360 / count) * idx;
      const card = document.createElement("button");
      card.type = "button";
      card.className = "wheel-card";
      card.dataset.albumId = al.id;
      card.style.transform = `rotateY(${angle}deg) translateZ(${radius}px)`;
      card.title = `${al.title} — ${al.artist}（点击播放 ${al.trackTitle || "歌曲"}）`;

      const coverHtml = al.cover
        ? `<img src="${previewSrc(al.cover)}" decoding="async" fetchpriority="low" alt="${escapeHtml(al.title)}" draggable="false" />`
        : `<span class="wheel-card-typo" style="--cover-color:${al.color || "#222"}">${escapeHtml(al.title)}</span>`;

      const hasMulti = Array.isArray(al.tracks) && al.tracks.length > 1;
      card.innerHTML = `
        ${coverHtml}
        ${hasMulti ? `<span class="wheel-track-badge" aria-hidden="true">${al.tracks.length}<span class="wtb-word"> TRACKS</span></span>` : ""}
        <span class="wheel-playing-dot" aria-hidden="true">${al.id === activeShelfTrackId && !shelfAudio.paused ? "❚❚" : "▶"}</span>
        <span class="wheel-card-overlay">
          <strong>${escapeHtml(al.title)}</strong>
          <span>${escapeHtml(hasMulti ? `${al.tracks.length} 首可选 · ${al.tracks[0].title}` : (al.trackTitle || al.artist))}</span>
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

  if (typeof ResizeObserver !== "undefined" && wheelViewport) {
    new ResizeObserver(() => applyWheelResponsiveLayout()).observe(wheelViewport);
  }
  window.addEventListener("resize", applyWheelResponsiveLayout);

  // Smooth 3D Wheel Animation Loop (Zero idle burn when offscreen or hidden)
  let lastWheelFrame=0;
  function animateWheel(ts) {
    requestAnimationFrame(animateWheel);
    if(document.hidden||currentRoom!==soundRoom||!detailView.hidden||lilyOpenState||readerOpenState){lastWheelFrame=0;return;}
    const dt=lastWheelFrame?Math.min(.05,(ts-lastWheelFrame)*.001):1/60;
    lastWheelFrame=ts;
    if(!wheelDragging&&!wheelHovering&&!reducedMotion.matches)targetRotY-=7.8*dt;
    const ease=1-Math.exp(-5.33*dt);
    wheelRotY+=(targetRotY-wheelRotY)*ease;
    wheelRotX+=(targetRotX-wheelRotX)*ease;
    wheelPivot.style.transform=`translateZ(${wheelZPush}px) rotateX(${wheelRotX.toFixed(2)}deg) rotateY(${wheelRotY.toFixed(2)}deg)`;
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
  window.addEventListener("pointercancel",()=>{wheelDragging=false;});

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
    targetRotX = -9.5;
  });

  // Shelf Album Audio Engine + Cover-Tinted Floating Synced Lyrics Engine
  shelfAudio.volume = 0.72;
  shelfAudio.addEventListener("error", () => {
    if (!USE_COS_MEDIA || shelfAudio.dataset.cosFb || !shelfAudio.dataset.rawSrc) return;
    const fb = resolveFallbackAlbumMediaUrl(shelfAudio.dataset.rawSrc);
    if (fb && fb !== shelfAudio.getAttribute("src")) {
      shelfAudio.dataset.cosFb = "1";
      shelfAudio.src = fb;
      shelfAudio.load();
    }
  });
  if (listeningMvVideo) {
    listeningMvVideo.addEventListener("error", () => {
      if (!USE_COS_MEDIA || listeningMvVideo.dataset.cosFb || !listeningMvVideo.dataset.rawSrc) return;
      const fb = resolveFallbackAlbumMediaUrl(listeningMvVideo.dataset.rawSrc);
      if (fb && fb !== listeningMvVideo.getAttribute("src")) {
        listeningMvVideo.dataset.cosFb = "1";
        listeningMvVideo.src = fb;
        listeningMvVideo.load();
      }
    });
  }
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

  function getAlbumTracks(al) {
    if (!al) return [];
    if (Array.isArray(al.tracks) && al.tracks.length) return al.tracks;
    return [
      {
        id: "tr-default",
        num: "01",
        title: al.trackTitle || al.title,
        fullTitle: al.trackTitle || al.title,
        feat: "",
        duration: "",
        audioSrc: al.audioSrc || "",
        startSec: al.startSec || 0,
        endSec: al.endSec || 0,
      },
    ];
  }

  function resolveActiveTrack(al, preferredSubId = null) {
    const tracks = getAlbumTracks(al);
    if (!tracks.length) return null;
    const subId = preferredSubId || activeShelfTrackSubId;
    return tracks.find((t) => t.id === subId) || tracks.find((t) => Boolean(t.mvSrc)) || tracks[0];
  }

  function applyLyricAccentColor(hex) {
    const color = hex || "#1A1A1F";
    const glow = hexToRgba(color, 0.22);
    lyricFloatDock.style.setProperty("--lyric-accent", color);
    lyricFloatDock.style.setProperty("--lyric-glow", glow);
    shelfPlayerBar.style.setProperty("--lyric-accent", color);
    if (spTrackSwitcher) spTrackSwitcher.style.setProperty("--lyric-accent", color);
    const sr = document.getElementById("soundRoom");
    if (sr) sr.style.setProperty("--room-lyric-accent", color);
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
      img.src = previewSrc(al.cover);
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

  function setLyricDisplay(curText, nextText, animate = false, ctx = null) {
    if (lyricPrev2) lyricPrev2.textContent = (ctx && ctx.p2) || "";
    if (lyricPrev1) lyricPrev1.textContent = (ctx && ctx.p1) || "";
    if (lyricCurrentLine) lyricCurrentLine.textContent = curText || "";
    if (lyricNextLine) lyricNextLine.textContent = (ctx && ctx.n1 !== undefined) ? ctx.n1 : (nextText || "");
    if (lyricNext2) lyricNext2.textContent = (ctx && ctx.n2) || "";
    if (animate && lyricCurrentLine && !soundRoom.classList.contains("lcd-ready")) {
      lyricCurrentLine.classList.remove("is-swap");
      void lyricCurrentLine.offsetWidth;
      lyricCurrentLine.classList.add("is-swap");
    }
  }

  function syncLyricToTime(sec) {
    const al = getShelfAlbums().find((x) => x.id === activeShelfTrackId);
    const tr = resolveActiveTrack(al);
    const displayTrack = (tr && (tr.fullTitle || tr.title)) || (al && (al.trackTitle || al.title)) || "♪";
    if (activeLyricLines.length) {
      let idx = -1;
      for (let i = 0; i < activeLyricLines.length; i++) {
        if (activeLyricLines[i].t <= sec + 0.18) idx = i;
        else break;
      }
      if (idx === lastRenderedLyricIdx) return;
      lastRenderedLyricIdx = idx;
      const lineAt = (k) => (k >= 0 && k < activeLyricLines.length) ? activeLyricLines[k].text : "";
      if (idx < 0) {
        // Preview opening 3 lines right beside "Albums" during intro or standby!
        setLyricDisplay(
          al ? `${displayTrack} — ${al.artist}` : "♪",
          lineAt(0),
          true,
          { p2: "", p1: "", n1: lineAt(0), n2: lineAt(1) }
        );
      } else {
        setLyricDisplay(
          lineAt(idx),
          lineAt(idx + 1) || "✦",
          true,
          {
            p2: lineAt(idx - 2),
            p1: lineAt(idx - 1),
            n1: lineAt(idx + 1) || "✦",
            n2: lineAt(idx + 2),
          }
        );
      }
    } else if (activeLyricPlain.length) {
      const ratio = (shelfAudio.duration > 1) ? clamp(sec / shelfAudio.duration, 0, 0.999) : 0;
      const idx = Math.floor(ratio * activeLyricPlain.length);
      if (idx === lastRenderedLyricIdx) return;
      lastRenderedLyricIdx = idx;
      const plainAt = (k) => (k >= 0 && k < activeLyricPlain.length) ? activeLyricPlain[k] : "";
      setLyricDisplay(
        plainAt(idx),
        plainAt(idx + 1) || "✦",
        true,
        {
          p2: plainAt(idx - 2),
          p1: plainAt(idx - 1),
          n1: plainAt(idx + 1) || "✦",
          n2: plainAt(idx + 2),
        }
      );
    }
  }

  function getLyricStoreKey(al, tr) {
    if (!al) return "";
    return tr && tr.id && tr.id !== "tr-default" ? `${al.id}:${tr.id}` : al.id;
  }

  async function loadLyricsForAlbum(al, tr = null) {
    if (!al) return;
    const trackObj = tr || resolveActiveTrack(al);
    const storeKey = getLyricStoreKey(al, trackObj);
    const trackLabel = (trackObj && (trackObj.fullTitle || trackObj.title)) || al.trackTitle || al.title;
    const seq = ++lyricFetchSeq;
    activeLyricLines = [];
    activeLyricPlain = [];
    lastRenderedLyricIdx = -2;

    // 1. Check user's custom LRC override first
    const customMap = loadStore(LRC_CUSTOM_KEY);
    if (customMap[storeKey]) {
      activeLyricLines = parseLrcText(customMap[storeKey]);
      if (!activeLyricLines.length) activeLyricPlain = customMap[storeKey].split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
      syncLyricToTime(shelfAudio.currentTime || 0);
      return;
    }

    // 1.5. Check bundled LRC directly embedded for Frank Ocean mixtape tracks
    if (window.FRANK_BUNDLED_LRCS && window.FRANK_BUNDLED_LRCS[storeKey]) {
      activeLyricLines = parseLrcText(window.FRANK_BUNDLED_LRCS[storeKey]);
      if (!activeLyricLines.length) activeLyricPlain = window.FRANK_BUNDLED_LRCS[storeKey].split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
      syncLyricToTime(shelfAudio.currentTime || 0);
      return;
    }

    // 2. Check cached LRCLIB result
    const cacheMap = loadStore(LRC_CACHE_KEY);
    const cached = cacheMap[storeKey];
    if (cached && (cached.synced || cached.plain)) {
      if (cached.synced) activeLyricLines = parseLrcText(cached.synced);
      else if (cached.plain) activeLyricPlain = cached.plain.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
      syncLyricToTime(shelfAudio.currentTime || 0);
      return;
    }

    // 3. Live fetch synced LRC from LRCLIB (CORS-enabled free API)
    setLyricDisplay(`${trackLabel} · ${al.artist}`, "正在匹配实时同步歌词...", false);
    const cleanTrack = String((trackObj && trackObj.title) || trackLabel)
      .replace(/\s*\(feat\.[^)]*\)/gi, "")
      .replace(/\s*\(live[^)]*\)/gi, "")
      .trim();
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
        nextCache[storeKey] = { synced: hit.syncedLyrics || "", plain: hit.plainLyrics || "" };
        saveStore(LRC_CACHE_KEY, nextCache);
        if (hit.syncedLyrics) activeLyricLines = parseLrcText(hit.syncedLyrics);
        else if (hit.plainLyrics) activeLyricPlain = hit.plainLyrics.split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
        syncLyricToTime(shelfAudio.currentTime || 0);
      } else {
        setLyricDisplay(`${trackLabel} — ${al.artist}`, isOwnerMode ? "暂无歌词 · 点 LRC 可导入" : al.title, false);
      }
    } catch {
      if (seq !== lyricFetchSeq) return;
      setLyricDisplay(`${trackLabel} — ${al.artist}`, isOwnerMode ? "离线模式 · 点 LRC 可导入本地歌词" : al.title, false);
    }
  }

  function renderTrackSwitcher(al) {
    if (!spTrackSwitcher) return;
    const tracks = getAlbumTracks(al);
    if (!al || tracks.length <= 1) {
      spTrackSwitcher.hidden = true;
      spTrackSwitcher.innerHTML = "";
      return;
    }
    const activeTr = resolveActiveTrack(al);
    const playing = !shelfAudio.paused;
    spTrackSwitcher.innerHTML = "";
    tracks.forEach((tr, idx) => {
      const isCurrent = activeTr && tr.id === activeTr.id;
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "sp-track-chip" + (isCurrent ? " is-active" : "") + (isCurrent && playing ? " is-playing" : "");
      chip.dataset.trackId = tr.id;
      chip.title = `${tr.fullTitle || tr.title}${tr.duration ? " · " + tr.duration : ""}`;
      chip.innerHTML = `
        <span class="sp-track-num">${escapeHtml(tr.num || String(idx + 1).padStart(2, "0"))}</span>
        <span class="sp-track-eq" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="sp-track-name">${escapeHtml(tr.title)}</span>
        ${tr.duration ? `<span class="sp-track-dur">${escapeHtml(tr.duration)}</span>` : ""}
      `;
      chip.addEventListener("click", () => {
        playShelfAlbum(al, tr.id);
      });
      spTrackSwitcher.appendChild(chip);
    });
    spTrackSwitcher.hidden = false;
  }

  function applyListeningMvThemeRgb(bgRgb, accRgb) {
    const sr = document.getElementById("soundRoom");
    if (!sr) return;
    const br = Math.round(clamp(bgRgb[0], 4, 252));
    const bg = Math.round(clamp(bgRgb[1], 4, 252));
    const bb = Math.round(clamp(bgRgb[2], 4, 252));
    const lum = (0.299 * br + 0.587 * bg + 0.114 * bb) / 255;
    if (!mvIsDarkMode && lum < 0.44) mvIsDarkMode = true;
    else if (mvIsDarkMode && lum > 0.52) mvIsDarkMode = false;

    let ar = accRgb[0], ag = accRgb[1], ab = accRgb[2];
    const aPeak = Math.max(ar, ag, ab, 1);
    const aMin = Math.min(ar, ag, ab);
    const aSat = (aPeak - aMin) / aPeak;

    if (mvIsDarkMode) {
      if (aSat < 0.14) {
        ar = 236; ag = 240; ab = 248;
      } else {
        const boost = 245 / aPeak;
        ar = clamp(ar * boost, 115, 255);
        ag = clamp(ag * boost, 115, 255);
        ab = clamp(ab * boost, 115, 255);
      }
    } else {
      const aLum = (0.299 * ar + 0.587 * ag + 0.114 * ab) / 255;
      if (aSat < 0.12) {
        ar = 24; ag = 28; ab = 38;
      } else if (aLum > 0.48) {
        const s = 0.42 / aLum;
        ar = clamp(ar * s, 14, 210);
        ag = clamp(ag * s, 14, 210);
        ab = clamp(ab * s, 14, 210);
      }
    }

    const bgHex = `rgb(${br}, ${bg}, ${bb})`;
    const glowRgba = `rgba(${clamp(br + (mvIsDarkMode ? 24 : 16), 0, 255)}, ${clamp(bg + (mvIsDarkMode ? 24 : 16), 0, 255)}, ${clamp(bb + (mvIsDarkMode ? 28 : 18), 0, 255)}, ${mvIsDarkMode ? 0.55 : 0.42})`;
    const accHex = `rgb(${Math.round(ar)}, ${Math.round(ag)}, ${Math.round(ab)})`;
    const accGlow = `rgba(${Math.round(ar)}, ${Math.round(ag)}, ${Math.round(ab)}, 0.28)`;

    sr.classList.add("has-mv-ambient");
    sr.classList.toggle("is-mv-dark", mvIsDarkMode);
    sr.style.setProperty("--mv-bg", bgHex);
    sr.style.setProperty("--mv-bg-glow", glowRgba);
    sr.style.setProperty("--mv-accent", accHex);
    if (lyricFloatDock) {
      lyricFloatDock.style.setProperty("--lyric-accent", accHex);
      lyricFloatDock.style.setProperty("--lyric-glow", accGlow);
    }
    if (shelfPlayerBar) shelfPlayerBar.style.setProperty("--lyric-accent", accHex);
    if (spTrackSwitcher) spTrackSwitcher.style.setProperty("--lyric-accent", accHex);
  }

  const soundCoverBackdrop = document.getElementById("soundCoverBackdrop");
  const soundCoverBlur = document.getElementById("soundCoverBlur");

  function brightenAccentForDarkBackdrop(hex) {
    const clean = String(hex || "").replace("#", "");
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return "#F5F6FA";
    let r = parseInt(clean.slice(0, 2), 16);
    let g = parseInt(clean.slice(2, 4), 16);
    let b = parseInt(clean.slice(4, 6), 16);
    const mx = Math.max(r, g, b, 1);
    const mn = Math.min(r, g, b);
    const sat = (mx - mn) / mx;
    if (sat < 0.14) return "#ECEFF6";
    const boost = 246 / mx;
    r = Math.round(clamp(r * boost + 24, 118, 255));
    g = Math.round(clamp(g * boost + 24, 118, 255));
    b = Math.round(clamp(b * boost + 24, 118, 255));
    return `rgb(${r}, ${g}, ${b})`;
  }

  function applyCoverBlurBackdrop(al) {
    const sr = document.getElementById("soundRoom");
    if (!sr) return;
    clearListeningMvTheme();
    const hasCover = Boolean(al && al.cover);
    if (!hasCover) {
      sr.classList.remove("has-cover-backdrop");
      return;
    }
    if (soundCoverBlur) {
      const targetBg = `url("${cosUrl(al.cover)}")`;
      if (soundCoverBlur.style.backgroundImage !== targetBg) {
        soundCoverBlur.style.backgroundImage = targetBg;
      }
    }
    const baseHex = resolveAlbumAccentColor(al) || "#1E5BFF";
    const vivid = brightenAccentForDarkBackdrop(baseHex);
    sr.classList.add("has-cover-backdrop");
    sr.style.setProperty("--mv-accent", vivid);
    sr.style.setProperty("--room-lyric-accent", vivid);
    if (lyricFloatDock) {
      lyricFloatDock.style.setProperty("--lyric-accent", vivid);
      lyricFloatDock.style.setProperty("--lyric-glow", hexToRgba(baseHex, 0.36));
    }
    if (shelfPlayerBar) shelfPlayerBar.style.setProperty("--lyric-accent", vivid);
    if (spTrackSwitcher) spTrackSwitcher.style.setProperty("--lyric-accent", vivid);
  }

  function clearCoverBlurBackdrop() {
    const sr = document.getElementById("soundRoom");
    if (sr) sr.classList.remove("has-cover-backdrop");
  }

  function clearListeningMvTheme() {
    if (mvSampleTimer) {
      clearInterval(mvSampleTimer);
      mvSampleTimer = null;
    }
    const sr = document.getElementById("soundRoom");
    if (sr) {
      sr.classList.remove("has-mv-ambient", "is-mv-dark");
      sr.style.removeProperty("--mv-bg");
      sr.style.removeProperty("--mv-bg-glow");
      sr.style.removeProperty("--mv-accent");
    }
    mvIsDarkMode = false;
    const al = getShelfAlbums().find((x) => x.id === activeShelfTrackId);
    if (al) applyLyricAccentColor(resolveAlbumAccentColor(al));
  }

  function sampleListeningMvAmbience() {
    if (!listeningMvVideo || !listeningSide || !listeningSide.classList.contains("has-mv-active")) return;
    if (listeningMvVideo.readyState < 2) return;
    if (!mvSampleCanvas) {
      mvSampleCanvas = document.createElement("canvas");
      mvSampleCanvas.width = 24;
      mvSampleCanvas.height = 16;
      mvSampleCtx = mvSampleCanvas.getContext("2d", { willReadFrequently: true });
    }
    try {
      const W = 24, H = 16;
      mvSampleCtx.drawImage(listeningMvVideo, 0, 0, W, H);
      const d = mvSampleCtx.getImageData(0, 0, W, H).data;

      let er = 0, eg = 0, eb = 0, eW = 0;
      let vr = 0, vg = 0, vb = 0, vW = 0;

      for (let y = 0; y < H; y++) {
        for (let x = 0; x < W; x++) {
          const i = (y * W + x) * 4;
          const r = d[i], g = d[i + 1], b = d[i + 2];
          const isBorder = (x <= 2 || x >= W - 3 || y <= 2 || y >= H - 3);
          const bw = isBorder ? 3.2 : 0.45;
          er += r * bw; eg += g * bw; eb += b * bw; eW += bw;

          const mx = Math.max(r, g, b), mn = Math.min(r, g, b);
          const sat = mx > 10 ? (mx - mn) / mx : 0;
          const lum = mx / 255;
          const sw = Math.pow(sat, 1.45) * (0.25 + lum * 0.75) + 0.015;
          vr += r * sw; vg += g * sw; vb += b * sw; vW += sw;
        }
      }

      if (eW > 0) {
        const tr = er / eW, tg = eg / eW, tb = eb / eW;
        const ar = vW > 0 ? vr / vW : tr;
        const ag = vW > 0 ? vg / vW : tg;
        const ab = vW > 0 ? vb / vW : tb;
        mvBgRgb[0] += (tr - mvBgRgb[0]) * 0.18;
        mvBgRgb[1] += (tg - mvBgRgb[1]) * 0.18;
        mvBgRgb[2] += (tb - mvBgRgb[2]) * 0.18;
        mvAccentRgb[0] += (ar - mvAccentRgb[0]) * 0.20;
        mvAccentRgb[1] += (ag - mvAccentRgb[1]) * 0.20;
        mvAccentRgb[2] += (ab - mvAccentRgb[2]) * 0.20;
        applyListeningMvThemeRgb(mvBgRgb, mvAccentRgb);
      }
    } catch {}
  }

  // Same-origin GitHub Pages media shards (direct mainland China access without VPN + 100% original uncompressed HD MVs!)
  const ALBUM_MEDIA_SHARD_MAP = {
    "full-midwest-casual.flac": "mv-bank-1",
    "full-midwest-naked.flac": "mv-bank-3",
    "mv-backward-juicy.mp4": "mv-bank-3",
    "mv-backward-themselves.mp4": "mv-bank-2",
    "mv-channelorange-lost.mp4": "mv-bank-2",
    "mv-cmiygl-juggernaut.mp4": "mv-bank-1",
    "mv-cmiygl-wharf-talk.mp4": "mv-bank-2",
    "mv-ctrl-broken-clocks.mp4": "mv-bank-2",
    "mv-dawnfm-out-of-time.mp4": "mv-bank-2",
    "mv-essexhoney-mind-loaded.mp4": "mv-bank-3",
    "mv-essexhoney-the-field.mp4": "mv-bank-3",
    "mv-flowerboy-911.mp4": "mv-bank-3",
    "mv-flowerboy-see-you-again.mp4": "mv-bank-1",
    "mv-gtavi-my-only-vice.mp4": "mv-bank-3",
    "mv-hmhas-chihiro.mp4": "mv-bank-2",
    "mv-hmhas-wildflower-live.mp4": "mv-bank-2",
    "mv-inrainbows-weird-fishes.mp4": "mv-bank-1",
    "mv-kiiikiii-delulu.mp4": "mv-bank-1",
    "mv-lngshot-bananas.mp4": "mv-bank-3",
    "mv-melodrama-perfect-places.mp4": "mv-bank-2",
    "mv-midwest-casual.mp4": "mv-bank-1",
    "mv-midwest-naked.mp4": "mv-bank-1",
    "mv-modusvivendi-guilty-conscience.mp4": "mv-bank-1",
    "mv-neverenough-toronto-2014.mp4": "mv-bank-2",
    "mv-nostalgia-swim-good.mp4": "mv-bank-1",
    "mv-petal-stay.mp4": "mv-bank-1",
    "mv-sos-nobody-gets-me.mp4": "mv-bank-3",
    "mv-spergy-who-knows.mp4": "mv-bank-3",
  };

  function resolveFallbackAlbumMediaUrl(localSrc) {
    if (!localSrc) return "";
    if (/^https?:\/\//i.test(localSrc) || /^data:/i.test(localSrc) || /^blob:/i.test(localSrc)) return localSrc;
    const clean = localSrc.split("?")[0];
    const base = clean.split("/").pop();
    const shard = ALBUM_MEDIA_SHARD_MAP[base];
    if (shard) return `/${shard}/${encodeURIComponent(base)}`;
    return localSrc;
  }

  function resolveAlbumMediaUrl(localSrc) {
    if (!localSrc) return "";
    if (/^https?:\/\//i.test(localSrc) || /^data:/i.test(localSrc) || /^blob:/i.test(localSrc)) return localSrc;
    if (!USE_COS_MEDIA) return localSrc;
    return cosUrl(localSrc);
  }

  function resolveTrackMv(al, tr = null) {
    if (!al) return null;
    const track = tr || resolveActiveTrack(al);
    if (track && track.mvSrc) {
      return {
        mvSrc: track.mvSrc,
        mvAspect: track.mvAspect || al.mvAspect || "16 / 9",
        mvOffsetSec: Number(track.mvOffsetSec ?? al.mvOffsetSec ?? 0) || 0,
        mvMeta: track.mvMeta || al.mvMeta || "OFFICIAL MV",
        mvFallbackBg: track.mvFallbackBg || al.mvFallbackBg || null,
        mvFallbackAccent: track.mvFallbackAccent || al.mvFallbackAccent || null,
      };
    }
    if (al.mvSrc) {
      return {
        mvSrc: al.mvSrc,
        mvAspect: al.mvAspect || "16 / 9",
        mvOffsetSec: Number(al.mvOffsetSec ?? 0) || 0,
        mvMeta: al.mvMeta || "OFFICIAL MV",
        mvFallbackBg: al.mvFallbackBg || null,
        mvFallbackAccent: al.mvFallbackAccent || null,
      };
    }
    return null;
  }

  function computeMvTargetTime(mvInfo, duration) {
    const offset = (mvInfo && Number(mvInfo.mvOffsetSec)) || 0;
    const raw = Math.max(0, (shelfAudio.currentTime || 0) + offset);
    return duration > 1 ? (raw % duration) : raw;
  }

  let lastMvSyncCheckMs = 0;
  function keepListeningMvInSync() {
    if (!listeningMvVideo || !listeningSide || !listeningSide.classList.contains("has-mv-active")) return;
    if (shelfAudio.paused || !soundRoom || soundRoom.hidden) return;
    if (listeningMvVideo.seeking || listeningMvVideo.readyState < 3 || !(listeningMvVideo.duration > 1)) return;
    const now = performance.now();
    if (now - lastMvSyncCheckMs < 450) return;
    lastMvSyncCheckMs = now;
    const al = getShelfAlbums().find((x) => x.id === activeShelfTrackId);
    const mvInfo = resolveTrackMv(al, resolveActiveTrack(al));
    if (!mvInfo) return;
    const targetT = computeMvTargetTime(mvInfo, listeningMvVideo.duration);
    const drift=targetT-listeningMvVideo.currentTime;
    // Avoid flushing the decoder on every timeupdate when the connection stalls.
    if (Math.abs(drift)>1.25 && now-lastMvSeekMs>3000) {
      lastMvSeekMs=now;
      listeningMvVideo.playbackRate=1;
      try { listeningMvVideo.currentTime = targetT; } catch {}
    } else {
      const rate=Math.abs(drift)<.10?1:clamp(1+drift*.16,.94,1.06);
      if(listeningMvVideo.playbackRate!==rate) listeningMvVideo.playbackRate=rate;
    }
    if (listeningMvVideo.paused) listeningMvVideo.play().catch(() => {});
  }

  function startListeningMvSampler(al, mvInfo = null) {
    const info = mvInfo || resolveTrackMv(al);
    if (info && Array.isArray(info.mvFallbackBg) && info.mvFallbackBg.length === 3) {
      mvBgRgb = [...info.mvFallbackBg];
    }
    const hex = (info && info.mvFallbackAccent) || resolveAlbumAccentColor(al) || "#1E5BFF";
    if (/^#[0-9a-fA-F]{6}$/.test(hex)) {
      mvAccentRgb = [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];
    }
    applyListeningMvThemeRgb(mvBgRgb, mvAccentRgb);
    if (!mvSampleTimer) {
      mvSampleTimer = setInterval(() => {
        if(!document.hidden && !listeningMvVideo.paused && listeningMvVideo.readyState>=2) sampleListeningMvAmbience();
      }, 320);
    }
    sampleListeningMvAmbience();
  }

  let lastMvSeekMs=0, mvOriginal=false, mvKey="";
  function releaseVideo(video){
    if(!video?.hasAttribute("src"))return;
    video.pause();
    video.removeAttribute("src");
    video.load();
  }
  function syncListeningMvStage(forceSeek = false) {
    if (!listeningSide || !listeningMvVideo) return;
    const al = getShelfAlbums().find((x) => x.id === activeShelfTrackId);
    const activeTr = resolveActiveTrack(al);
    const mvInfo = resolveTrackMv(al, activeTr);
    const hasMv = Boolean(mvInfo && mvInfo.mvSrc);
    const inSoundRoom = Boolean(soundRoom && !soundRoom.hidden);
    const playing = !shelfAudio.paused || pendingShelfPlay !== 0;

    if (soundMvToggleBtn) {
      soundMvToggleBtn.hidden = !hasMv;
      if (hasMv) {
        soundMvToggleBtn.textContent = userPrefer3dInSoundRoom ? "WATCH MV ▶" : "3D MODEL ↺";
      }
    }

    const showMv = inSoundRoom && hasMv && !userPrefer3dInSoundRoom && (playing || al.id === activeShelfTrackId);
    soundRoom.classList.toggle("use-player-lcd", inSoundRoom && !!al && !hasMv);
    if (inSoundRoom && al && !hasMv) preparePlayer();
    listeningSide.classList.toggle("has-mv-active", showMv);
    if (listeningMvStage) listeningMvStage.setAttribute("aria-hidden", String(!showMv));

    if (showMv) {
      clearCoverBlurBackdrop();
      if (listeningMvFrame) listeningMvFrame.style.setProperty("--mv-ar", mvInfo.mvAspect || "16 / 9");
      if (listeningMvTag) listeningMvTag.textContent = `● ${mvInfo.mvMeta || "OFFICIAL MV"}`;
      if (soundSigLeft) soundSigLeft.textContent = mvInfo.mvMeta || "OFFICIAL MUSIC VIDEO";
      if (soundSigRight) soundSigRight.hidden = true;

      if(mvKey!==mvInfo.mvSrc){mvKey=mvInfo.mvSrc;}
      const resolvedMvSrc = resolveAlbumMediaUrl(mvInfo.mvSrc);
      const srcChanged = listeningMvVideo.getAttribute("src") !== resolvedMvSrc;
      if (srcChanged) {
        listeningSide.classList.remove("is-mv-ready");
        listeningMvVideo.playbackRate=1;
        lastMvSeekMs=0;
        if (USE_COS_MEDIA) listeningMvVideo.crossOrigin = "anonymous";
        listeningMvVideo.dataset.rawSrc = mvInfo.mvSrc;
        listeningMvVideo.dataset.cosFb = "";
        listeningMvVideo.src = resolvedMvSrc;
      }
      listeningMvVideo.muted = true;
      const mvReadyNow = !srcChanged && listeningMvVideo.readyState >= 2;
      listeningSide.classList.toggle("is-mv-ready", mvReadyNow);
      if (srcChanged || !mvSampleTimer) startListeningMvSampler(al, mvInfo);

      if (!shelfAudio.paused) {
        if (listeningMvVideo.readyState >= 1 && listeningMvVideo.duration > 1) {
          const targetT = computeMvTargetTime(mvInfo, listeningMvVideo.duration);
          if (!listeningMvVideo.seeking && Math.abs(listeningMvVideo.currentTime - targetT) > (forceSeek ? .08 : 1.25)) {
            try { listeningMvVideo.currentTime = targetT; } catch {}
          }
        }
        listeningMvVideo.play().catch(() => {});
      } else {
        if (!listeningMvVideo.paused) listeningMvVideo.pause();
        if (forceSeek && listeningMvVideo.readyState >= 1 && listeningMvVideo.duration > 1) {
          try { listeningMvVideo.currentTime = computeMvTargetTime(mvInfo, listeningMvVideo.duration); } catch {}
        }
      }
    } else {
      listeningSide.classList.remove("is-mv-ready");
      releaseVideo(listeningMvVideo);
      mvKey="";
      if(mvSampleTimer){clearInterval(mvSampleTimer);mvSampleTimer=null;}
      if (inSoundRoom && al && al.cover) {
        applyCoverBlurBackdrop(al);
      } else {
        clearListeningMvTheme();
        clearCoverBlurBackdrop();
      }
      if (soundSigLeft) soundSigLeft.textContent = "PHILIPS MP3　/　AKG 3.5 MM";
      if (soundSigRight) soundSigRight.hidden = false;
    }
  }

  if (soundMvToggleBtn) {
    soundMvToggleBtn.addEventListener("click", () => {
      userPrefer3dInSoundRoom = !userPrefer3dInSoundRoom;
      syncListeningMvStage(true);
    });
  }
  if (listeningMvFsBtn && listeningMvVideo) {
    listeningMvFsBtn.addEventListener("click", () => {
      if (listeningMvVideo.requestFullscreen) listeningMvVideo.requestFullscreen().catch(() => {});
      else if (listeningMvVideo.webkitEnterFullscreen) listeningMvVideo.webkitEnterFullscreen();
    });
    const revealMvReady = () => {
      if (!listeningSide || !listeningSide.classList.contains("has-mv-active")) return;
      if (listeningMvVideo.readyState < 2) return;
      listeningSide.classList.add("is-mv-ready");
      sampleListeningMvAmbience();
    };
    listeningMvVideo.addEventListener("error",()=>{
      if(!mvKey || soundRoom.hidden || !listeningMvVideo.hasAttribute("src"))return;
      userPrefer3dInSoundRoom=true;
      syncListeningMvStage(true);
    });
    listeningMvVideo.addEventListener("loadeddata", revealMvReady);
    listeningMvVideo.addEventListener("canplay", revealMvReady);
    listeningMvVideo.addEventListener("playing", revealMvReady);
    listeningMvVideo.addEventListener("loadedmetadata", () => {
      if (listeningMvVideo.duration > 1) {
        const al = getShelfAlbums().find((x) => x.id === activeShelfTrackId);
        const mvInfo = resolveTrackMv(al, resolveActiveTrack(al));
        const target=computeMvTargetTime(mvInfo, listeningMvVideo.duration);
        if(target>.12)try { listeningMvVideo.currentTime=target; } catch {}
        if (!shelfAudio.paused && soundRoom && !soundRoom.hidden) {
          listeningMvVideo.play().catch(() => {});
        }
      }
    });
  }

  function loadShelfPlayerDisplay(al, preferredSubId = null) {
    if (!al) return;
    const switchedAlbum = activeShelfTrackId !== al.id;
    const tracks = getAlbumTracks(al);
    const defaultPreferred = tracks.find((t) => Boolean(t.mvSrc)) || tracks[0];
    const trackObj = preferredSubId
      ? (tracks.find((t) => t.id === preferredSubId) || defaultPreferred)
      : (activeShelfTrackId === al.id ? resolveActiveTrack(al) : defaultPreferred);
    const switchedTrack = (trackObj ? trackObj.id : null) !== activeShelfTrackSubId;

    activeShelfTrackId = al.id;
    activeShelfTrackSubId = trackObj ? trackObj.id : null;
    if (switchedAlbum || switchedTrack) userPrefer3dInSoundRoom = false;
    shelfTrackBounds = { start: (trackObj && trackObj.startSec) || 0, end: (trackObj && trackObj.endSec) || 0 };
    spTrackTitle.textContent = (trackObj && (trackObj.fullTitle || trackObj.title)) || al.trackTitle || al.title;
    spArtist.textContent = `${al.artist} · ${al.title}`;
    spThumb.innerHTML = al.cover
      ? `<img src="${previewSrc(al.cover)}" alt="${escapeHtml(al.title)}" />`
      : `<span>${escapeHtml(al.title.slice(0, 4))}</span>`;
    applyLyricAccentColor(resolveAlbumAccentColor(al));
    updateAlbumEditorialStrip(al, trackObj);
    renderTrackSwitcher(al);
    loadLyricsForAlbum(al, trackObj);
    syncListeningMvStage(true);
  }

  function updateAlbumEditorialStrip(al, trackObj = null) {
    const strip = document.getElementById("albumEditorialStrip");
    if (!strip || !al) return;
    const all = getShelfAlbums();
    const idx = Math.max(0, all.findIndex((x) => x.id === al.id));
    const meta = ALBUM_CURATION_META[al.id] || { genre: "PERSONAL ARCHIVE", label: "EDITION 33⅓" };
    const tracks = getAlbumTracks(al);
    const tIdx = trackObj ? Math.max(0, tracks.findIndex((t) => t.id === trackObj.id)) : 0;
    const catEl = document.getElementById("aesCatNo");
    const yearEl = document.getElementById("aesYear");
    const genreEl = document.getElementById("aesGenre");
    const titleEl = document.getElementById("aesAlbumTitle");
    const artistEl = document.getElementById("aesArtistName");
    const labelEl = document.getElementById("aesLabelLine");
    if (catEl) catEl.textContent = `NO. ${String(idx + 1).padStart(2, "0")}`;
    if (yearEl) yearEl.textContent = al.year || "ARCHIVE";
    if (genreEl) genreEl.textContent = meta.genre;
    if (titleEl) titleEl.textContent = al.title || "";
    if (artistEl) artistEl.textContent = al.artist ? `— ${al.artist}` : "";
    if (labelEl) {
      const sideStr = `TRACK ${String(tIdx + 1).padStart(2, "0")} / ${String(Math.max(1, tracks.length)).padStart(2, "0")}`;
      labelEl.textContent = `${meta.label} · ${sideStr}`;
    }
    kickAlbumMicroScope();
  }

  // Real-Time Hi-Fi Micro Oscilloscope beside "Albums" (Web Audio Analyser on HTTP/S + Smooth Harmonic Fallback)
  let scopeAudioCtx = null;
  let scopeAnalyser = null;
  let scopeData = null;
  let scopeAudioWired = false;
  let scopeRafId = 0;
  let scopeSmoothAmp = 0;

  function ensureShelfScopeAnalyser() {
    if (scopeAudioWired || location.protocol === "file:") return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx || !shelfAudio) return;
    try {
      scopeAudioCtx = new AudioCtx();
      const srcNode = scopeAudioCtx.createMediaElementSource(shelfAudio);
      scopeAnalyser = scopeAudioCtx.createAnalyser();
      scopeAnalyser.fftSize = 256;
      scopeAnalyser.smoothingTimeConstant = 0.82;
      srcNode.connect(scopeAnalyser);
      scopeAnalyser.connect(scopeAudioCtx.destination);
      scopeData = new Uint8Array(scopeAnalyser.frequencyBinCount);
      scopeAudioWired = true;
    } catch {
      scopeAudioCtx = null;
      scopeAnalyser = null;
    }
  }

  function renderAlbumMicroScope(ts) {
    scopeRafId = 0;
    const sr = document.getElementById("soundRoom");
    const canvas = document.getElementById("albumScopeCanvas");
    if (!sr || !canvas || sr.hidden) return;
    const isVisible = sr.classList.contains("use-player-lcd") && sr.classList.contains("lcd-ready") && window.innerWidth > 768;
    if (!isVisible) return;

    const playing = !shelfAudio.paused;
    const tagEl = document.getElementById("aesScopeTag");
    if (tagEl) tagEl.textContent = playing ? "LIVE SIGNAL" : "STANDBY";

    const ctx = canvas.getContext("2d");
    const w = canvas.width;
    const h = canvas.height;
    const midY = h * 0.5;
    ctx.clearRect(0, 0, w, h);

    const pal = resolveMp3OledPalette();
    // Subtle zero-axis hairline
    ctx.beginPath();
    ctx.moveTo(6, midY);
    ctx.lineTo(w - 6, midY);
    ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
    ctx.lineWidth = 1;
    ctx.stroke();

    const targetAmp = playing ? 1 : 0;
    scopeSmoothAmp += (targetAmp - scopeSmoothAmp) * (playing ? 0.14 : 0.10);

    let hasLiveSamples = false;
    if (playing && scopeAnalyser && scopeData) {
      if (scopeAudioCtx && scopeAudioCtx.state === "suspended") {
        scopeAudioCtx.resume().catch(() => {});
      }
      scopeAnalyser.getByteTimeDomainData(scopeData);
      let peak = 0;
      for (let i = 0; i < scopeData.length; i++) {
        const d = Math.abs(scopeData[i] - 128);
        if (d > peak) peak = d;
      }
      if (peak > 1.5) hasLiveSamples = true;
    }

    const pts = 72;
    const tSec = (ts || performance.now()) * 0.001;
    const buildPath = () => {
      ctx.beginPath();
      for (let i = 0; i <= pts; i++) {
        const u = i / pts;
        const x = 6 + u * (w - 12);
        // Smooth Hann-like envelope so both ends taper organically into thin air
        const win = Math.pow(Math.sin(Math.PI * u), 1.45);
        let sample = 0;
        if (hasLiveSamples) {
          const idx = Math.min(scopeData.length - 1, Math.floor(u * scopeData.length));
          const v = (scopeData[idx] - 128) / 128;
          sample = clamp(v * 2.1, -1, 1);
        } else {
          // Musical organic harmonic wave fallback (e.g. file:// or silent intro)
          const w1 = Math.sin(u * 14.5 - tSec * 5.2) * 0.44;
          const w2 = Math.sin(u * 27.0 + tSec * 7.8) * 0.28;
          const w3 = Math.cos(u * 9.0 - tSec * 2.9) * 0.22;
          const pulse = 0.65 + 0.35 * Math.sin(tSec * 3.4);
          sample = (w1 + w2 + w3) * pulse;
        }
        const y = midY + sample * (h * 0.37) * win * scopeSmoothAmp;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
    };

    // Pass 1: Soft Luminous Album-Colored Phosphor Halo
    ctx.save();
    buildPath();
    ctx.strokeStyle = pal.glow;
    ctx.shadowColor = pal.glow;
    ctx.shadowBlur = playing ? 12 : 4;
    ctx.lineWidth = 2.4;
    ctx.globalAlpha = playing ? 0.56 : 0.24;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();
    ctx.restore();

    // Pass 2: Razor-Sharp Luminous Silk Core
    ctx.save();
    buildPath();
    ctx.strokeStyle = pal.core;
    ctx.shadowColor = pal.core;
    ctx.shadowBlur = playing ? 5 : 0;
    ctx.lineWidth = 1.45;
    ctx.globalAlpha = playing ? 0.96 : 0.52;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();
    ctx.restore();

    if (playing || scopeSmoothAmp > 0.015) {
      scopeRafId = requestAnimationFrame(renderAlbumMicroScope);
    }
  }

  function kickAlbumMicroScope() {
    if (!shelfAudio.paused) ensureShelfScopeAnalyser();
    if (!scopeRafId) scopeRafId = requestAnimationFrame(renderAlbumMicroScope);
  }

  function syncShelfPlayerUI() {
    const playing = !shelfAudio.paused;
    const ms = document.getElementById("musicStatus");
    if (ms) ms.textContent = playing ? "NOW PLAYING" : "STANDBY";
    const sr = document.getElementById("soundRoom");
    if (sr) {
      // The selected cover already supplied the accent in loadShelfPlayerDisplay.
      sr.classList.toggle("playing", playing || pendingShelfPlay !== 0);
    }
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

    if (spTrackSwitcher && !spTrackSwitcher.hidden) {
      spTrackSwitcher.querySelectorAll(".sp-track-chip").forEach((chip) => {
        const isCurrent = chip.dataset.trackId === activeShelfTrackSubId;
        chip.classList.toggle("is-active", isCurrent);
        chip.classList.toggle("is-playing", isCurrent && playing);
      });
    }
    syncListeningMvStage(false);
    kickAlbumMicroScope();
  }

  // Custom LRC Editor Modal Handlers
  openLrcModalBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!isOwnerMode) return;
    const al = getShelfAlbums().find((x) => x.id === activeShelfTrackId);
    if (!al) return;
    const tr = resolveActiveTrack(al);
    const storeKey = getLyricStoreKey(al, tr);
    lrcModalTrackLabel.textContent = `${(tr && (tr.fullTitle || tr.title)) || al.trackTitle || al.title} — ${al.artist}`;
    const customMap = loadStore(LRC_CUSTOM_KEY);
    const cacheMap = loadStore(LRC_CACHE_KEY);
    lrcTextarea.value = customMap[storeKey] || (cacheMap[storeKey] && (cacheMap[storeKey].synced || cacheMap[storeKey].plain)) || "";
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
    const tr = resolveActiveTrack(al);
    const storeKey = getLyricStoreKey(al, tr);
    const text = lrcTextarea.value.trim();
    const customMap = loadStore(LRC_CUSTOM_KEY);
    if (text) customMap[storeKey] = text;
    else delete customMap[storeKey];
    saveStore(LRC_CUSTOM_KEY, customMap);
    lrcModal.hidden = true;
    loadLyricsForAlbum(al, tr);
    showToast("歌词已保存并同步");
  });

  resetLrcBtn.addEventListener("click", () => {
    const al = getShelfAlbums().find((x) => x.id === activeShelfTrackId);
    if (!al) return;
    const tr = resolveActiveTrack(al);
    const storeKey = getLyricStoreKey(al, tr);
    const customMap = loadStore(LRC_CUSTOM_KEY);
    const cacheMap = loadStore(LRC_CACHE_KEY);
    delete customMap[storeKey];
    delete cacheMap[storeKey];
    saveStore(LRC_CUSTOM_KEY, customMap);
    saveStore(LRC_CACHE_KEY, cacheMap);
    lrcModal.hidden = true;
    loadLyricsForAlbum(al, tr);
    showToast("正在重新匹配在线同步歌词...");
  });

  function pauseShelfTrack(autoResumeBgm = false) {
    pendingShelfPlay = 0;
    shelfAudio.pause();
    syncShelfPlayerUI();
    if (autoResumeBgm) resumeTimelessIfAllowed();
  }

  async function playShelfAlbum(al, preferredSubId = null) {
    if (!al) return;
    const tracks = getAlbumTracks(al);
    const defaultPreferred = tracks.find((t) => Boolean(t.mvSrc)) || tracks[0];
    const targetTrack = preferredSubId
      ? (tracks.find((t) => t.id === preferredSubId) || defaultPreferred)
      : (activeShelfTrackId === al.id ? resolveActiveTrack(al) : defaultPreferred);

    const isSameAlbum = activeShelfTrackId === al.id;
    const isSameTrack = isSameAlbum && (!targetTrack || activeShelfTrackSubId === targetTrack.id);
    if (isSameTrack && !shelfAudio.paused) {
      pauseShelfTrack(true);
      return;
    }

    loadShelfPlayerDisplay(al, targetTrack ? targetTrack.id : null);
    const rawSrc = (targetTrack && targetTrack.audioSrc) || al.audioSrc;
    const src = resolveAlbumMediaUrl(rawSrc);
    if (!src) {
      syncShelfPlayerUI();
      showToast(`《${al.title}》尚未绑定音频，可点击添加时上传歌曲`);
      return;
    }

    if (!bgmAudio.paused) bgmAudio.pause();
    if (!albumAudio.paused) pauseAlbumTrack(false);

    const request = ++shelfPlayRequest;
    pendingShelfPlay = request;
    if (shelfAudio.getAttribute("src") !== src) {
      shelfAudio.dataset.rawSrc = rawSrc;
      shelfAudio.dataset.cosFb = "";
      shelfAudio.src = src;
      shelfAudio.load();
      spSeekBar.value = "0";
      spSeekBar.style.setProperty("--seek-pct", "0%");
      spTime.textContent = "00:00";
    }
    const { start, end } = shelfTrackBounds;
    if (shelfAudio.currentTime < start || (end > 0 && shelfAudio.currentTime >= end - 0.5)) {
      try { shelfAudio.currentTime = start; } catch {}
    }
    try {
      await shelfAudio.play();
      if (pendingShelfPlay !== request) return;
      pendingShelfPlay = 0;
      syncShelfPlayerUI();
      showToast(`正在播放：${(targetTrack && (targetTrack.fullTitle || targetTrack.title)) || al.trackTitle || al.title}`);
    } catch {
      if (pendingShelfPlay !== request) return;
      pendingShelfPlay = 0;
      syncShelfPlayerUI();
      showToast("音频加载中，请再点一次播放");
    }
  }

  spPlayBtn.addEventListener("click", () => {
    const list = getShelfAlbums();
    const cur = list.find((x) => x.id === activeShelfTrackId) || list[0];
    playShelfAlbum(cur, activeShelfTrackSubId);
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
    const pct = Math.min(100, (elapsed / total) * 100);
    spTime.textContent = formatTime(elapsed);
    if (spDur) spDur.textContent = formatTime(total);
    spSeekBar.value = String(pct);
    spSeekBar.style.setProperty("--seek-pct", `${pct.toFixed(2)}%`);
    syncLyricToTime(shelfAudio.currentTime);
    keepListeningMvInSync();
  });

  shelfAudio.addEventListener("loadedmetadata", () => {
    const start = shelfTrackBounds.start || 0;
    const end = shelfTrackBounds.end > 0 ? shelfTrackBounds.end : (shelfAudio.duration || 0);
    if (spDur && end > start) spDur.textContent = formatTime(end - start);
  });

  shelfAudio.addEventListener("ended", () => {
    spSeekBar.value = "0";
    spSeekBar.style.setProperty("--seek-pct", "0%");
    spTime.textContent = "00:00";
    const al = getShelfAlbums().find((x) => x.id === activeShelfTrackId);
    const tracks = getAlbumTracks(al);
    if (al && tracks.length > 1) {
      const curIdx = tracks.findIndex((t) => t.id === activeShelfTrackSubId);
      if (curIdx >= 0 && curIdx < tracks.length - 1) {
        playShelfAlbum(al, tracks[curIdx + 1].id);
        return;
      }
    }
    syncShelfPlayerUI();
    resumeTimelessIfAllowed();
  });

  shelfAudio.addEventListener("play", syncShelfPlayerUI);
  shelfAudio.addEventListener("pause", syncShelfPlayerUI);

  spSeekBar.addEventListener("input", () => {
    const start = shelfTrackBounds.start || 0;
    const end = shelfTrackBounds.end > 0 ? shelfTrackBounds.end : (shelfAudio.duration || 1);
    const pct = Number(spSeekBar.value) || 0;
    spSeekBar.style.setProperty("--seek-pct", `${pct.toFixed(2)}%`);
    shelfAudio.currentTime = start + (pct / 100) * Math.max(1, end - start);
    syncLyricToTime(shelfAudio.currentTime);
    syncListeningMvStage(true);
  });

  function openShelfAlbumModal(al) {
    if (!al) return;
    viewingShelfAlbumId = al.id;
    const tracks = getAlbumTracks(al);
    viewAlbumTitle.textContent = al.title;
    viewAlbumArtist.textContent = `${al.artist}${al.year ? " · " + al.year : ""}`;
    viewAlbumTrack.textContent = tracks.length > 1
      ? `TRACKLIST · ${tracks.length} SONGS`
      : (al.trackTitle ? `TRACK · ${al.trackTitle}` : "");
    if (viewAlbumTracks) {
      if (tracks.length > 1) {
        viewAlbumTracks.innerHTML = "";
        tracks.forEach((tr, idx) => {
          const row = document.createElement("button");
          row.type = "button";
          const isCur = activeShelfTrackId === al.id && activeShelfTrackSubId === tr.id;
          row.className = "vm-track-row" + (isCur ? " is-active" : "");
          row.innerHTML = `
            <span class="vm-track-num">${escapeHtml(tr.num || String(idx + 1).padStart(2, "0"))}</span>
            <span class="vm-track-title">${escapeHtml(tr.fullTitle || tr.title)}</span>
            <span class="vm-track-dur">${escapeHtml(tr.duration || "")}</span>
          `;
          row.addEventListener("click", () => {
            viewAlbumModal.hidden = true;
            playShelfAlbum(al, tr.id);
          });
          viewAlbumTracks.appendChild(row);
        });
        viewAlbumTracks.hidden = false;
      } else {
        viewAlbumTracks.hidden = true;
        viewAlbumTracks.innerHTML = "";
      }
    }
    viewAlbumNote.textContent = al.note || "暂无乐评。";
    viewAlbumArt.style.background = al.color || "#181818";
    viewAlbumArt.innerHTML = al.cover ? `<img src="${cosUrl(al.cover)}" alt="${escapeHtml(al.title)}" />` : `<span>${escapeHtml(al.title)}</span>`;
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
      const localSrc = `assets/books/texts/${encodeURIComponent(slug)}.js`;
      const remoteSrc = cosUrl(localSrc);
      const sc = document.createElement("script");
      sc.src = remoteSrc;
      sc.onload = () => resolve((window.__BOOK_TEXTS && window.__BOOK_TEXTS[slug]) || null);
      sc.onerror = () => {
        if (remoteSrc !== localSrc) {
          const fb = document.createElement("script");
          fb.src = localSrc;
          fb.onload = () => resolve((window.__BOOK_TEXTS && window.__BOOK_TEXTS[slug]) || null);
          fb.onerror = () => resolve(null);
          document.body.appendChild(fb);
          return;
        }
        resolve(null);
      };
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

  // ------------------------------------------------------------------------
  // Cover-Harmonized Archival Paper Theme for Bookshelf & E-Book Reader
  // (Extracts dominant pigment from actual book cover -> whisper-soft eye-safe paper wash + calm neutral prose)
  // ------------------------------------------------------------------------
  const bookCoverHslCache = new Map();

  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
        case g: h = ((b - r) / d + 2) / 6; break;
        case b: h = ((r - g) / d + 4) / 6; break;
      }
    }
    return [h * 360, s * 100, l * 100];
  }

  function hexToHslFallback(hex) {
    const clean = String(hex || "").replace("#", "");
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return [36, 16, 48];
    return rgbToHsl(
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16)
    );
  }

  function writeBookThemeVars(targetEl, hsl) {
    if (!targetEl) return;
    let [h, s] = hsl || [36, 14];
    // Monochrome / B&W book covers gently resolve to warm archival stone-ivory paper
    if (s < 9) { h = 38; s = 14; }
    const H = Math.round(((h % 360) + 360) % 360);
    const paperS = Math.round(clamp(s * 0.24, 5, 14));
    const centerS = Math.round(clamp(s * 0.30, 7, 18));
    const outerS = Math.round(clamp(s * 0.44, 10, 25));
    const edgeS = Math.round(clamp(s * 0.50, 12, 29));
    const inkS = Math.round(clamp(s * 0.56, 16, 40));
    const rimS = Math.round(clamp(s * 0.36, 12, 28));

    const ink = `hsl(${H}, ${inkS}%, 30%)`;
    const inkDark = `hsl(${H}, ${inkS}%, 22%)`;
    const inkMid = `hsl(${H}, ${inkS}%, 38%)`;
    const rim = `hsl(${H}, ${rimS}%, 68%)`;

    targetEl.style.setProperty("--steel-ink", ink);
    targetEl.style.setProperty("--steel-rim", rim);
    targetEl.style.setProperty("--steel-rule", `linear-gradient(102deg, ${ink} 0%, hsl(${H}, ${rimS}%, 62%) 50%, ${ink} 100%)`);
    targetEl.style.setProperty("--steel-polish", `linear-gradient(112deg, ${inkDark} 0%, ${inkMid} 52%, ${inkDark} 100%)`);
    targetEl.style.setProperty("--blue-pen", ink);

    targetEl.style.setProperty("--lib-bg-1", `hsl(${H}, ${centerS}%, 98.4%)`);
    targetEl.style.setProperty("--lib-bg-2", `hsl(${H}, ${outerS}%, 94.6%)`);
    targetEl.style.setProperty("--lib-bg-3", `hsl(${H}, ${edgeS}%, 90.2%)`);

    targetEl.style.setProperty("--br-paper", `hsl(${H}, ${paperS}%, 98.5%)`);
    targetEl.style.setProperty("--br-bg-center", `hsl(${H}, ${centerS}%, 97.6%)`);
    targetEl.style.setProperty("--br-bg-outer", `hsl(${H}, ${outerS}%, 93.8%)`);
    targetEl.style.setProperty("--br-bg-edge", `hsl(${H}, ${edgeS}%, 89.0%)`);
    targetEl.style.setProperty("--br-topbar-bg", `hsla(${H}, ${Math.round(outerS * 0.85)}%, 96.4%, 0.92)`);
    targetEl.style.setProperty("--br-surface", `hsla(${H}, ${paperS}%, 99.2%, 0.88)`);
    targetEl.style.setProperty("--br-border", `hsla(${H}, ${inkS}%, 24%, 0.09)`);
    targetEl.style.setProperty("--br-border-strong", `hsla(${H}, ${inkS}%, 24%, 0.16)`);
    targetEl.style.setProperty("--br-accent-soft", `hsla(${H}, ${inkS}%, 36%, 0.10)`);
    targetEl.style.setProperty("--br-selection", `hsl(${H}, ${Math.round(clamp(s * 0.45, 14, 34))}%, 85%)`);
  }

  function applyBookCoverTheme(bk, targets) {
    if (!bk) return;
    const list = (Array.isArray(targets) ? targets : [targets]).filter(Boolean);
    if (!list.length) return;
    const cacheKey = bk.cover || bk.id;
    if (bookCoverHslCache.has(cacheKey)) {
      const cached = bookCoverHslCache.get(cacheKey);
      list.forEach((el) => writeBookThemeVars(el, cached));
      return;
    }
    // Instant fallback from bk.color so there is zero flash while cover image samples
    const fb = hexToHslFallback(bk.color);
    list.forEach((el) => writeBookThemeVars(el, fb));

    if (!bk.cover) return;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      try {
        const c = document.createElement("canvas");
        c.width = 24; c.height = 36;
        const ctx = c.getContext("2d", { willReadFrequently: true });
        ctx.drawImage(img, 0, 0, 24, 36);
        const d = ctx.getImageData(0, 0, 24, 36).data;
        // Circular weighted mean of hue & saturation (ignoring stark white margins & pitch black text)
        let sinSum = 0, cosSum = 0, satSum = 0, lumSum = 0, wSum = 0;
        for (let i = 0; i < d.length; i += 4) {
          if (d[i + 3] < 200) continue;
          const [hh, ss, ll] = rgbToHsl(d[i], d[i + 1], d[i + 2]);
          if (ll < 8 || ll > 94) continue;
          const midLightWeight = Math.max(0.12, 1 - Math.abs(ll - 50) / 55);
          const satWeight = Math.pow(ss / 100, 1.18) + 0.04;
          const w = satWeight * midLightWeight;
          const rad = (hh * Math.PI) / 180;
          sinSum += Math.sin(rad) * w;
          cosSum += Math.cos(rad) * w;
          satSum += ss * w;
          lumSum += ll * w;
          wSum += w;
        }
        const sampled = wSum > 0.1
          ? [((Math.atan2(sinSum, cosSum) * 180) / Math.PI + 360) % 360, satSum / wSum, lumSum / wSum]
          : fb;
        bookCoverHslCache.set(cacheKey, sampled);
        // Only apply if this book is still the active one on the target element
        list.forEach((el) => {
          if (el === bookReaderOverlay && activeReaderBook && activeReaderBook.id === bk.id) {
            writeBookThemeVars(el, sampled);
          } else if (el === libraryRoom && shelfBooks[selectedBook] && shelfBooks[selectedBook].id === bk.id) {
            writeBookThemeVars(el, sampled);
          }
        });
      } catch {}
    };
    img.src = cosUrl(bk.cover);
  }

  async function openBook3dExperience(bk, bookIndex, totalCount) {
    if (bookPortalBusy || roomBusy) return;
    bookPortalBusy = true;
    clearTimeout(coverAutoDockTimer);
    activeReaderBook = bk;
    viewingShelfBookId = bk.id;
    applyBookCoverTheme(bk, [bookReaderOverlay, libraryRoom]);

    // Populate Cover Spotlight & Docked Top-Left Mini Cover immediately
    const numStr = String(bookIndex + 1).padStart(2, "0");
    const totStr = String(totalCount).padStart(2, "0");
    brBadge.textContent = `${numStr} / ${totStr}`;
    if (b3dCoverIndex) b3dCoverIndex.textContent = `READING ARCHIVE · ${numStr} OF ${totStr}`;
    brTopTitle.textContent = bk.title;
    if (brTopChapter) brTopChapter.textContent = "加载章节中...";
    book3dCoverImg.src = cosUrl(bk.cover) || "";
    book3dCoverImg.alt = bk.title;
    if (wrMiniCoverImg) { wrMiniCoverImg.src = cosUrl(bk.cover) || ""; wrMiniCoverImg.alt = bk.title; }
    if (wrDockedTitle) wrDockedTitle.textContent = bk.title;
    if (wrDockedAuthor) wrDockedAuthor.textContent = bk.author;
    b3dBackTitle.textContent = bk.title;
    b3dBackAuthor.textContent = `${bk.author}${bk.year ? ` · ${bk.year}` : ""}`;
    b3dBackQuote.textContent = bk.quote || bk.note || "翻开书页，进入一段安静的阅读时光。";
    book3dObj.style.transform = "rotateX(0deg) rotateY(0deg)";
    bookReaderOverlay.style.setProperty("--br-font-size", `${readerFontSize}px`);
    if (wrFontSizeLbl) wrFontSizeLbl.textContent = `${Math.round(readerFontSize)}px`;

    const loadPromise = prepareChaptersForBook(bk);
    readerOpenState = true;
    libraryRoom.inert=true;
    bookReaderOverlay.setAttribute("aria-hidden", "false");
    bookReaderOverlay.classList.add("is-open");
    setReaderMode("3d");
    silverReveal(bookReaderOverlay,true,true).finally(()=>{bookPortalBusy=false;});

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
    libraryRoom.inert=false;
    displayedBook=-1;
    scheduleFloatingBooks();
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

  // Measured in book centres so the first and last volumes can be selected too.
  let selectedBook=2, shelfBooks=[], displayedBook=-1;
  let bookDragMoved=0, bookDrag=null, bookFloatRaf=0, settleTimer;
  const folio=n=>String(n).padStart(2,"0");
  function positionBook(index,animate=true){
    const el=bookRack.children[clamp(index,0,bookRack.children.length-1)];
    if(!el||(libraryRoom.hidden&&!libraryRoom.classList.contains("preparing")))return;

    bookRack.scrollTo({left:el.offsetLeft+(el.offsetWidth-bookRack.clientWidth)*.5,
      behavior:animate&&!reducedMotion.matches?"smooth":"instant"});
    scheduleFloatingBooks();
  }

  function updateFloatingBooks(){
    bookFloatRaf=0;
    const w=bookRack.clientWidth;
    if(!w)return;
    const center=bookRack.scrollLeft+w*.5;
    let shortest=Infinity;
    // Read the uniform card spacing once before writing any transforms.
    const cards=bookRack.children;
    if(!cards.length)return;
    const width=cards[0].offsetWidth;
    const step=width+parseFloat(getComputedStyle(bookRack).columnGap);
    const first=cards[0].offsetLeft+width*.5;
    const maxScroll=Math.max(1,bookRack.scrollWidth-w);
    for(let i=0;i<cards.length;i++){
      const el=cards[i];
      const d=first+i*step-center;
      if(Math.abs(d)<shortest){selectedBook=i;shortest=Math.abs(d);}
      const n=clamp(d/(width*1.15),-3,3);
      if(el._bookPosition===n)continue;
      el._bookPosition=n;
      const weight=Math.min(1,Math.abs(n));
      el.style.setProperty("--lift",(-24+weight*32+Math.abs(n)*6)+"px");
      el.style.setProperty("--turn",(-Math.sign(n)*weight*19)+"deg");
      el.style.setProperty("--size",1.055-.18*weight-.045*Math.abs(n));
      el.style.opacity=1-Math.abs(n)*.135;
    }
    const bk=shelfBooks[selectedBook];
    if(bk&&displayedBook!==selectedBook){
      displayedBook=selectedBook;
      document.getElementById("selectionNumber").textContent="Nº "+folio(selectedBook+1);
      document.getElementById("selectionTitle").textContent=bk.title;
      document.getElementById("selectionAuthor").textContent=[bk.author,bk.year].filter(Boolean).join("　·　");
      document.getElementById("selectionOpen").textContent=loadStore(BOOK_PROGRESS_KEY,{})[bk.id]!=null?"继续阅读 ↗":"开始阅读 ↗";
      document.getElementById("shelfPosition").textContent=folio(selectedBook+1)+" / "+folio(shelfBooks.length);
      bookScrollPrevBtn.disabled=selectedBook===0;
      bookScrollNextBtn.disabled=selectedBook===shelfBooks.length-1;
      applyBookCoverTheme(bk, libraryRoom);
    }
    const thumb=100/Math.max(1,shelfBooks.length);
    bookGlideThumb.style.width=thumb+"%";
    bookGlideThumb.style.left=(100-thumb)*bookRack.scrollLeft/maxScroll+"%";
  }
  function scheduleFloatingBooks(){
    if(!bookFloatRaf)bookFloatRaf=requestAnimationFrame(updateFloatingBooks);
  }
  function settleBooks(){
    clearTimeout(settleTimer);
    settleTimer=setTimeout(()=>{
      if(bookDrag||readerOpenState||libraryRoom.hidden)return;
      updateFloatingBooks();
      positionBook(selectedBook);
    },145);
  }
  bookRack.addEventListener("scroll",scheduleFloatingBooks,{passive:true});
  bookRack.addEventListener("wheel",e=>{
    e.preventDefault();
    const delta=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
    bookRack.scrollLeft+=delta*(e.deltaMode===1?18:1.4);
    settleBooks();
  },{passive:false});
  bookRack.addEventListener("pointerdown",e=>{
    if(!e.isPrimary||e.button!==0)return;
    clearTimeout(settleTimer);
    bookDragMoved=0;
    bookDrag={id:e.pointerId,x:e.clientX,start:bookRack.scrollLeft,last:e.clientX,velocity:0,time:e.timeStamp};
    bookRack.classList.add("is-dragging");
  });
  window.addEventListener("pointermove",e=>{
    if(!bookDrag||e.pointerId!==bookDrag.id)return;
    const dx=e.clientX-bookDrag.x;
    bookDragMoved=Math.max(bookDragMoved,Math.abs(dx));
    if(bookDragMoved>7&&!bookRack.hasPointerCapture(e.pointerId))bookRack.setPointerCapture(e.pointerId);
    bookDrag.velocity=(bookDrag.last-e.clientX)/Math.max(6,e.timeStamp-bookDrag.time);
    bookDrag.last=e.clientX;bookDrag.time=e.timeStamp;
    bookRack.scrollLeft=bookDrag.start-dx;
  });
  function releaseShelf(e){
    if(!bookDrag||e.pointerId!==bookDrag.id)return;
    const speed=e.timeStamp-bookDrag.time<90?bookDrag.velocity:0;
    bookDrag=null;
    bookRack.classList.remove("is-dragging");
    if(bookDragMoved<=7)return;
    updateFloatingBooks();
    positionBook(selectedBook+Math.round(clamp(speed*1.4,-3,3)));
  }
  window.addEventListener("pointerup",releaseShelf);
  window.addEventListener("pointercancel",releaseShelf);
  new ResizeObserver(()=>positionBook(selectedBook,false)).observe(bookRack);
  document.getElementById("selectionOpen").addEventListener("click",()=>{
    if(shelfBooks[selectedBook])openBook3dExperience(shelfBooks[selectedBook],selectedBook,shelfBooks.length);
  });
  // Bookshelf Rack Rendering & Scroll Buttons
  function renderBookRack() {
    const list = getShelfBooks();
    shelfBooks=list;
    selectedBook=clamp(selectedBook,0,Math.max(0,list.length-1));
    displayedBook=-1;
    document.getElementById("bookTotal").textContent=list.length+" BOOKS";
    bookRack.innerHTML = "";
    if (bookCountBadge) {
      const fullCnt = list.filter((x) => x.hasFullBook).length;
      bookCountBadge.textContent = `${list.length} BOOKS · ${fullCnt} FULL E-BOOKS · DRAG OR SCROLL`;
    }

    list.forEach((bk, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";

      if (bk.cover) {
        btn.className = "book-cover-card";
        btn.style.setProperty("--book-color", bk.color || "#2c2420");
        btn.title = `${bk.title} — ${bk.author}${bk.hasFullBook ? "（完整可读）" : ""}`;
        const isNear = Math.abs(idx - selectedBook) <= 6;
        const resolvedCover = cosUrl(bk.cover);
        btn.innerHTML = `
          ${bk.hasFullBook ? `<span class="book-pd-dot">${bk.isPublicDomain ? "公版" : "全本"}</span>` : ""}
          <img src="${resolvedCover}" alt="${escapeHtml(bk.title)}" loading="eager" fetchpriority="${isNear ? "high" : "low"}" decoding="async" draggable="false" />
          <span class="book-card-caption">${escapeHtml(bk.title)}</span>
        `;
        const coverImg = btn.querySelector("img");
        if (coverImg) {
          coverImg.classList.add("is-loading");
          const markLoaded = () => coverImg.classList.remove("is-loading");
          if (coverImg.complete && coverImg.naturalWidth > 0) {
            markLoaded();
          } else {
            coverImg.addEventListener("load", markLoaded, { once: true });
            coverImg.addEventListener("error", () => {
              if (resolvedCover !== bk.cover && !coverImg.dataset.cosFb) {
                coverImg.dataset.cosFb = "1";
                coverImg.src = bk.cover;
              } else {
                markLoaded();
              }
            });
          }
        }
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

      btn.addEventListener("click", (e) => {
        if (e.detail && bookDragMoved > 7) { e.preventDefault(); return; }
        positionBook(idx,false);
        openBook3dExperience(bk, idx, list.length);
      });
      bookRack.appendChild(btn);
      if(Math.abs(idx-selectedBook)<=6){
        btn.querySelector("img")?.decode?.().catch(()=>{});
      }
    });

    positionBook(selectedBook,false);
  }

  let bookCoversWarmedCount = 0;
  function warmBookCovers(limit = 10) {
    const list = getShelfBooks();
    const targetCount = Math.min(list.length, Math.max(limit, bookCoversWarmedCount));
    if (targetCount <= bookCoversWarmedCount) return;
    for (let i = bookCoversWarmedCount; i < targetCount; i++) {
      const bk = list[i];
      if (!bk || !bk.cover) continue;
      const im = new Image();
      im.decoding = "async";
      im.src = cosUrl(bk.cover);
    }
    bookCoversWarmedCount = targetCount;
  }

  let atlasWarmed = false;
  function warmAtlasAssets() {
    if (atlasWarmed) return;
    atlasWarmed = true;
    const bj = getBeijingTimeParts();
    const phase = resolveBeijingPhase(bj.hour);
    const mapBg = (phase === "night" || phase === "dusk")
      ? "assets/atlas/east-asia-night.jpg?v=20261229h"
      : "assets/atlas/east-asia-day.jpg?v=20261229h";
    const urls = [
      mapBg,
      "assets/atlas/riso-korea.jpg?v=20261229h",
      "assets/atlas/riso-jeju.jpg?v=20261229h",
      "assets/atlas/riso-japan.jpg?v=20261229h",
      "assets/collages/film-bag-front.jpg?c41-v2",
      "assets/collages/film-bag-back.jpg?c41-v2",
      "assets/sculptures/t9-orbit.webp?v=3",
    ];
    urls.forEach((u) => {
      const im = new Image();
      im.decoding = "async";
      im.src = cosUrl(u);
    });
  }

  if (bookScrollPrevBtn) {
    bookScrollPrevBtn.addEventListener("click",()=>positionBook(selectedBook-1));
  }
  if (bookScrollNextBtn) {
    bookScrollNextBtn.addEventListener("click",()=>positionBook(selectedBook+1));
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
  // Blender exports two absolute shapes, with normals and UVs for each vertex.
  // Both renderers reuse the same indexed layout and a single draw per frame.
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const modelVertex = `
    precision highp float;
    attribute vec3 position, normal, bud, budNormal, tag;
    uniform mat4 mvp, rotation;
    uniform float scale, bloom;
    varying vec3 P, N, T, R;
    void main() {
      float t = smoothstep(0.,1., bloom * 1.12 - mod(tag.z,2.)*.12);
      P = mix(bud,position,t) / scale;
      N = mat3(rotation) * mix(budNormal,normal,t);
      R = mat3(rotation) * P;
      T = vec3(tag.xy/32767.,tag.z);
      gl_Position = mvp * vec4(P,1.);
    }`;
  let sharedAsciiAtlas = null;
  function makeAsciiAtlas() {
    if (sharedAsciiAtlas) return sharedAsciiAtlas;
    const rows = [
      " .,:;-=+*rcnxkd@",
      " .':-~+=iovuwh$%",
      " .,;~:+*xszpqmB#",
      " .:_/-+=jtfaek8W",
    ];
    const cell = 64;
    const c = document.createElement("canvas");
    c.width = 16 * cell;
    c.height = 4 * cell;
    const ctx = c.getContext("2d");
    ctx.clearRect(0, 0, c.width, c.height);
    ctx.fillStyle = "#ffffff";
    ctx.font = "700 46px Consolas, 'SFMono-Regular', ui-monospace, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (let r = 0; r < 4; r++) {
      for (let col = 0; col < 16; col++) {
        const ch = rows[r][col];
        if (ch && ch !== " ") {
          ctx.fillText(ch, col * cell + cell * 0.5, r * cell + cell * 0.53);
        }
      }
    }
    sharedAsciiAtlas = c;
    return c;
  }

  function bindVerticalCodeMorph(el, stateObj, isDraggingFn, onStateChange) {
    if (!el) return;
    let lastY = null;
    let strokeY = 0;
    const applyTarget = (next) => {
      if (stateObj.codeTarget === next) return;
      stateObj.codeTarget = next;
      if (typeof onStateChange === "function") onStateChange(next);
    };
    el.addEventListener("wheel", (e) => {
      if (Math.abs(e.deltaY) < 3) return;
      e.preventDefault();
      applyTarget(e.deltaY < 0 ? 1 : 0);
    }, { passive: false });
    el.addEventListener("pointerenter", (e) => {
      lastY = e.clientY;
      strokeY = 0;
    });
    el.addEventListener("pointerleave", () => {
      lastY = null;
      strokeY = 0;
    });
    el.addEventListener("pointerdown", () => {
      lastY = null;
      strokeY = 0;
    });
    el.addEventListener("pointermove", (e) => {
      if (!e.isPrimary || e.buttons !== 0 || (isDraggingFn && isDraggingFn())) {
        lastY = null;
        strokeY = 0;
        return;
      }
      if (lastY === null) {
        lastY = e.clientY;
        return;
      }
      const dy = e.clientY - lastY;
      lastY = e.clientY;
      if (Math.abs(dy) < 0.8) return;
      if ((dy < 0 && strokeY > 0) || (dy > 0 && strokeY < 0)) strokeY = 0;
      strokeY += dy;
      if (strokeY <= -24) {
        applyTarget(1);
        strokeY = 0;
      } else if (strokeY >= 24) {
        applyTarget(0);
        strokeY = 0;
      }
    });
  }

  const studio = `
    precision highp float;
    varying vec3 P,N,T,R;
    uniform sampler2D sheet;
    uniform sampler2D asciiTex;
    uniform vec3 eye;
    uniform vec4 fx;
    uniform vec4 codeFx;
    float sq(float x){return x*x;}
    float softbox(vec3 r, vec3 dir, float power){
      return pow(max(.0,dot(r,normalize(dir))),power);
    }
    vec3 light(vec3 r){
      float a=softbox(r,vec3(-.64,.88,.43),8.);
      float b=softbox(r,vec3(.87,.5,-.3),16.);
      float c=softbox(r,vec3(.55,-.94,.04),15.);
      float strip=exp(-sq((r.y-.68+r.x*.26)*16.));
      return vec3(.88,.94,1.)*(a+b*.86+strip*.52)+vec3(1.,.84,.69)*c*.66;
    }
    vec4 applyAsciiCode(vec3 col, float surfaceShade){
      if(codeFx.x<=0.002) return vec4(col,1.);
      float ny=gl_FragCoord.y/max(1.,codeFx.w);
      float ripple=0.036*sin(gl_FragCoord.x*0.017+codeFx.y*3.4)+0.018*cos(gl_FragCoord.x*0.039-codeFx.y*2.3);
      float front=codeFx.x*1.26-0.13+ripple;
      float mask=1.-smoothstep(front-0.055,front+0.055,ny);
      float sweeping=smoothstep(0.,0.08,codeFx.x)*smoothstep(1.,0.92,codeFx.x);
      float edgeGlow=exp(-sq((ny-front)/0.044))*sweeping;
      if(mask<=0.002 && edgeGlow<=0.01) return vec4(col,1.);

      vec2 cell=gl_FragCoord.xy/max(4.,codeFx.z);
      vec2 g=floor(cell);
      vec2 f=fract(cell);
      float lum=dot(col,vec3(.299,.587,.114));
      float tone=clamp(mix(lum,surfaceShade,.38),0.,1.);
      float density=clamp(1.06-smoothstep(.06,.78,tone)*.92,.14,.99);
      float hash=fract(sin(dot(g,vec2(127.1,311.7)))*43758.5453);
      float tick=floor(codeFx.y*(1.6+8.5*edgeGlow)+hash*23.);
      float scramble=step(.72-.55*edgeGlow,fract(hash*9.7+tick*.13));
      float rowIdx=mod(floor(hash*4.+tick*scramble),4.);
      float colIdx=clamp(floor(density*14.99)+1.,1.,15.);
      vec2 uv=vec2((colIdx+clamp(f.x,.03,.97))/16.,(rowIdx+(1.-clamp(f.y,.03,.97)))/4.);
      float glyph=texture2D(asciiTex,uv).a;

      float blueMix=smoothstep(.42,.94,hash)*.50+(1.-density)*.28+edgeGlow*.95;
      vec3 inkCol=mix(vec3(.05,.08,.15),vec3(.118,.357,1.),clamp(blueMix,0.,1.));
      float gAlpha=clamp(glyph*1.25,0.,1.);
      vec4 codePx=vec4(inkCol*gAlpha,gAlpha);
      vec4 solidPx=vec4(col,1.);
      vec4 outPx=mix(solidPx,codePx,mask);
      float spark=edgeGlow*(.32+.68*glyph);
      outPx.rgb=mix(outPx.rgb,vec3(.118,.357,1.)*max(outPx.a,spark),spark*.85);
      outPx.a=max(outPx.a,spark*.85);
      return outPx;
    }
  `;
  const cameraFragment = studio + `
    float fleck(vec3 p){
      p=fract(p*vec3(.1031,.1030,.0973));
      p+=dot(p,p.yxz+33.33);
      return fract((p.x+p.y)*p.z);
    }
    // Studio sources reflected in the curved ABS, smoked glass and flash cover.
    vec3 lamps(vec3 r, float width){
      float a=r.y+.23*r.x;
      float strip=exp(-sq((a-.46)/width))*(.25+.75*smoothstep(-.45,.54,-r.x));
      float box=exp(-sq((r.x-.64-r.y*.12)/(width*1.3)))*(1.-smoothstep(.22,.52,abs(r.y-.12)));
      float kicker=exp(-sq((r.x+.83)/(width*.66)))*smoothstep(-.6,.4,r.y);
      float low=exp(-sq((a+.59)/(width*1.16)));
      return vec3(.76,.87,1.)*(strip*.66+box*.56+kicker*.7)+vec3(1.,.86,.74)*low*.2;
    }
    void main(){
      vec3 v=normalize(eye-R), n=normalize(N);
      if(dot(n,v)<0.) n=-n;
      vec3 r=reflect(-v,n);
      int id=int(T.z+.5);
      float key=dot(n,normalize(vec3(-.53,.84,.64)));
      float edge=pow(1.-clamp(dot(n,v),0.,1.),3.);
      vec3 broad=light(r)*.57+lamps(r,.235)*.62;
      vec3 glint=lamps(r,.066)+light(r)*.23;
      float grain=fleck(floor(P*11.5))-.5;
      float mottled=fleck(floor(P*2.85))-.5;
      vec2 q=P.xy-vec2(5.4,-3.4);
      float radius=length(q);
      vec3 col=vec3(.07,.08,.097)*(.94+.34*key+.13*n.y)+broad*.124+glint*.06+.014*grain+.011*mottled;
      col+=vec3(.24,.29,.34)*edge;
      if(id==0 || id==9 || id==22 || id==18 || id==23){
        float grip=exp(-sq((P.x+40.+P.y*.16)*.116));
        float used=grip*.42+.22*exp(-sq((P.x-43.)*.128));
        col+=.038*used*(.72+mottled)+.019*grain;
        float sweep=r.y-.31*r.x+.009*P.x-.18;
        col+=vec3(.09,.108,.129)*exp(-sq(sweep*4.2))*(.7+.32*key);
        if(id==0){
          col+=vec3(.078,.099,.123)*exp(-sq((r.y+.24*r.x+P.y*.014-.34)*3.2));
          col+=vec3(.078,.094,.127)*grip*exp(-sq(3.7*(r.x+.2*r.y-.06)));
          col+=.046*exp(-sq((P.y-14.)*4.))*smoothstep(-15.,-10.,P.x)*(1.-smoothstep(48.,52.,P.x));
          col*=.58+.42*smoothstep(15.,17.5,length(q-vec2(.5,-.55)));
        }
        if(id==9){
          vec2 p=P.xy+vec2(10.,2.);
          float wear=exp(-sq(p.x*.33))*(.6*exp(-sq((p.y-5.)*.69))+.45*exp(-sq((p.y+2.)*.48))+.52*exp(-sq((p.y+9.)*.48)));
          col*=1.-wear*(.36+.6*mottled+.36*grain);
          col+=.052*exp(-sq((r.x-.51+r.y*.73+P.x*.012)*4.3));
        }
        if(id==22) col+=.072*broad+.02*grain+.12*exp(-sq((r.x+.19+r.z*.32+P.x*.009)*5.));
      }else if(id==1 || id==21){
        col=vec3(.023,.026,.036)+.038*broad+.085*edge;
        if(id==21)col+=.025+.042*key+.052*glint;
      }else if(id==2 || id==3 || id==11){
        col=vec3(.148,.166,.187)*(.75+.38*key+.32*n.y)+broad*.28+glint*.19+.22*edge+.02*grain;
        if(id==11){
          col=vec3(.108,.126,.145)+broad*.14+glint*.11+.015*grain+.007*cos(radius*26.);
          col*=.67+.33*smoothstep(10.95,11.7,radius);
        }
        if(id==3)col=vec3(.57,.64,.71)*(.58+.32*r.y+.2*r.x)+glint*.63+broad*.34;
      }else if(id==4 || id==19){
        col=vec3(.018,.023,.039)+broad*.061+glint*.35+edge*.24+grain*.015;
        float streak=exp(-sq((r.y+.22*r.x+.012*P.x-.11)*11.));
        col+=vec3(.14,.19,.245)*streak*(.54+mottled*.16);
        if(id==19) col+=vec3(.056,.079,.115)*exp(-sq((P.y-15.)/3.8))+.11*exp(-sq((r.x+.56+P.x*.028)*7.));
      }else if(id==5 || id==16){
        col=vec3(.08,.107,.135)+.19*broad+.33*glint+.15*edge;
        vec2 p=(P.xy-vec2(2.2,P.z<0.?23.54:22.36))*(P.z<0.?.54:1.);
        if(id==5){
          if(P.y<18.)p=P.xy-vec2(2.2,16.36);
          vec2 d=abs(p+r.xy*.5);
          col+=vec3(.59,.64,.69)*(P.y<18.?.53:1.)*(1.-smoothstep(.51,.89,P.y<18.?length(d):max(d.x,d.y*1.32)));
          col+=.21*exp(-sq((d.y-1.45)*6.));
        }
      }else if(id==6 || id==13 || id==20){
        vec2 p=P.xy-vec2(33.65,22.26);
        float facets=sin(4.1*p.y+.21*cos(p.x*.8))*.108+cos(p.x*10.2)*.014;
        float ribs=exp(-sq((abs(p.x)-4.15)*.78))+.6*exp(-sq((abs(p.x)-9.2)*1.65));
        float lamp=smoothstep(.75,1.35,-p.y)*(1.-smoothstep(3.66,4.81,-p.y))*(1.-smoothstep(6.6,9.3,abs(p.x)));
        col=vec3(.62,.697,.76)*(.56+facets+.44*ribs+.78*lamp+.105*key)+glint*.47+broad*.135;
        col+=.22*exp(-sq((p.y-3.86)*5.))+.17*exp(-sq((p.y+.67)*6.));
        if(id==13)col=vec3(.167,.226,.278)+glint*.43+.13*edge+.045*grain;
        if(id==20){
          vec2 l=P.xy-vec2(50.34,21.58);
          col=vec3(.55,.61,.66)*(.72+.12*cos(l.x*4.)+.11*sin(l.y*6.)+.19*key)+glint*.69+broad*.23;
          col+=vec3(.19,-.076,-.084)*exp(-dot(l,l)*.72);
        }
      }else if(id==7){
        col=vec3(.84,.55,.45)*(.79+.28*key)+broad*.21+.08*edge;
      }else if(id==8){
        col=vec3(.24,.39,.16)*(.72+.28*key)+.22*glint+.068*edge;
      }else if(id==10){
        col=vec3(.139,.156,.178)*(.72+.36*key)+.096*broad+.029*grain+.105*edge;
      }else if(id==12){
        // The front coating and the recessed pupil reflect different parts of the room.
        vec2 p=q/6.63, u=p+r.xy*.134;
        float d=length(u), ring=length(p-r.xy*.21);
        col=vec3(.05,.066,.104)+vec3(.12,.14,.161)*smoothstep(.58,.66,d);
        col+=vec3(.032,.15,.32)*exp(-sq((ring-.815)*18.))*smoothstep(.1,.82,-p.y);
        col+=vec3(.077,.093,.137)*exp(-sq((d-.565)*17.));
        col+=vec3(.076,.094,.124)*exp(-sq((p.y+.32*p.x-.18)*2.18));
        vec2 gleam=u-vec2(.2,.33);
        gleam.y-=gleam.x*.16;
        col+=vec3(.28,.25,.88)*exp(-sq(gleam.x*6.)-sq(gleam.y*20.));
        col+=vec3(.195,.53,.92)*exp(-sq(gleam.x*8.)-sq((gleam.y+.155)*26.));
        col+=vec3(.12,.35,.67)*exp(-sq((p.y+.32*p.x+.64)*24.))*exp(-sq((p.x+.32)*4.1));
        col+=vec3(.24,.36,.66)*exp(-sq((ring-.835)*39.))*exp(-sq((p.x+.27)*4.7))*step(p.y,0.);
        col+=vec3(.28,.31,.54)*exp(-sq((gleam.x-.032)*37.)-sq(gleam.y*52.));
        col+=.21*glint+.05*broad;
        col*=1.-.74*exp(-sq((d-.716)*19.));
        col*=1.-.76*smoothstep(.77,1.,length(p));
      }else if(id==14){
        col=vec3(.94,.66,.14)*(.85+.15*key)+glint*.15;
        col*=.67+.33*smoothstep(0.,.85,2.3-abs(P.x+29.));
        col+=.17*exp(-sq((P.x+29.8+r.x)*4.));
      }else if(id==15){
        float u=T.x*320., a=T.y*6.283185;
        float plait=mix(sin(u*4.7+4.*a),sin(u*4.7-4.*a),smoothstep(-.12,.12,sin(a*4.)));
        col=vec3(.098,.112,.139)*(.77+.45*key+.38*plait)+.076*broad+.047*grain+.072*edge;
      }
      if(id==0 || id==4 || id==11 || id==14 || id==16 || id==18 || id==22 || id==23){
        vec4 ink=texture2D(sheet,T.xy);
        col=mix(col,ink.rgb*(.86+.17*key+.038*grain)+.038*glint,ink.a);
      }
      gl_FragColor=applyAsciiCode(col,clamp(.22+.54*key+.31*edge,0.,1.));
    }`;

  // Registration on a 128 mm square atlas matches the Blender UVs.
  function makePrintSheet() {
    const sheet = document.createElement("canvas");
    sheet.width = sheet.height = 2048;
    const c = sheet.getContext("2d");
    c.scale(16,16);
    const silver="#d6d4cb", grey="#a4a8ae";
    function text(s,x,y,size,width,color=silver,angle=0,font="Arial",weight=400){
      c.save();c.translate(x,y);c.rotate(angle);c.fillStyle=color;
      c.textAlign="center";c.textBaseline="middle";c.font=weight+" "+size+"px "+font;
      c.scale(width/c.measureText(s).width,1);c.fillText(s,0,0);c.restore();
    }
    function stroke(path,w,col){
      c.strokeStyle=col;c.lineWidth=w;c.stroke(new Path2D(path));
    }
    // Draw the wedge terminals and counterforms of the badges as pad print.
    c.save();c.translate(20.9,6.9);c.scale(.244,.249);
    c.fillStyle="#eae6d9";
    c.fill(new Path2D("M21 3L15.5 9C15.3 3 12 1 8.8 4C4 9 7 19 15 18C18 18 20 16 21 14C20 20 15.6 23 10.6 23C-4 23 -3 0 11.5 0C16 0 19 1.5 21 3Z"));
    c.fill(new Path2D("M22 11L25 6Q38 3 38 12L38 22H32V20Q25 26 21.6 20Q17 11 32 11Q32 6 22 11ZM32 13C25 12 26 21 32 18Z"),"evenodd");
    for(const x of [39.5,72.5]){
      c.save();c.translate(x,0);
      c.fill(new Path2D("M0 6H6V8Q16 1 16 11V22H10V11Q10 8 6 11V22H0Z"));c.restore();
    }
    c.beginPath();c.ellipse(64.1,14.1,8.25,8.4,0,0,2*Math.PI);c.ellipse(64.1,14.1,2.48,6.62,-.32,0,2*Math.PI);c.fill("evenodd");c.restore();
    text("PRIMA",92.5,23.55,3.9,10.35);
    text("M I N I",99.35,28.08,5.06,12.62);
    text("RED EYE REDUCTION",82.8,55.8,2.03,27.3,"#b0afad");
    text("AiAF",102.3,55.6,3.22,7.7,"#e44930",0,"Arial",600);
    for(const [s,sign] of [["CANON LENS",1],["32mm  1:3.5",-1]]){
      [...s].forEach((ch,i)=>{
        const a=sign*(i-(s.length-1)/2)*.166;
        text(ch,69.4+sign*12.95*Math.sin(a),35.4-sign*12.95*Math.cos(a),2.36,1.53,grey,a,"Arial",600);
      });
    }
    // Shallow scuffs concentrated to the right of the objective and on the grip.
    let seed=108;
    const rnd=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    for(let i=0;i<114;i++){
      const x=(i<55?84:i<88?21:33)+rnd()*8, y=(i<55?35:i<88?17:11)+rnd()*13;
      const w=.38+rnd()**3*5.3;
      c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+w*.45,y+rnd()*.64,x+w,y-.5+rnd()*1.68);
      c.lineWidth=.038+.103*rnd();c.strokeStyle="rgba(192,199,218,"+(.045+.2*rnd())+")";c.stroke();
    }
    text("PRIMA",49.9,80.2,3.52,9.7);text("M I N I",62.4,80.2,4.16,12.4);
    text("ON / OFF",84.2,87.26,1.98,12.1);
    stroke("M78.2 74.25 A1.56 1.56 0 1 0 80 74.25 M79.1 73.6V75.54",.29,silver);
    text("8",39,81,3.8,2.29,"#e8ebdf");
    text("OPEN ›",116,90.6,2.15,7,"#767e8a",Math.PI/2);
    stroke("M114 101L112.7 102.5H114L113 104.2 M116.8 101L115 104.2 M117.5 101.2H120V104H117.5Z",.42,silver);
    c.fillStyle=silver;c.fillRect(118.25,102.18,.92,.92);
    text("400 • 36",11,109.25,2.25,11.7,"#54371e",Math.PI/2);
    stroke("M9.4 102V117",.34,"#b04e19");
    text("CANON INC.    MADE IN JAPAN",62,113.4,1.88,23.29,"#6f747a");
    text("PRIMA MINI   3V",82,110.2,1.82,14.68,grey,0,"Consolas",600);
    return sheet;
  }

  // Each band has one or two photographs. The same limits drive picking.
  const bands = [[.095,.265,.60,1],[.268,.445,.88,2],[.448,.625,.91,2],
                 [.628,.798,.86,2],[.801,.935,.53,1]];
  const lilyFragment = studio + `
    float windowSdf(vec2 p){
      vec2 d=abs(p-.5)-vec2(.409,.407);
      return length(max(d,0.))+min(max(d.x,d.y),0.)-.046;
    }
    void main(){
      vec3 v=normalize(eye-R),n=normalize(N);
      if(dot(n,v)<0.)n=-n;
      vec3 r=reflect(-v,n);
      float key=max(.0,dot(n,normalize(vec3(-.58,.94,.57))));
      float rim=pow(1.-max(0.,dot(n,v)),2.);
      vec3 env=light(r);
      vec3 metal=vec3(.09,.12,.17)+vec3(.34,.41,.49)*(.5+.5*r.y)+env*.85;
      metal+=.35*exp(-sq((r.x+.24)*20.));
      vec3 color=metal;
      if(T.z<19.){
        if(T.z<14.5)color*=.41;
        if(abs(T.z-16.)<.2) color=vec3(.62,.35,.12)+vec3(.54,.48,.29)*key+env*.41;
      }else{
        float u=T.x,w=T.y,idx=T.z-20.;
        float groove=exp(-abs(w)*62.);
        float edge=smoothstep(.88,1.,abs(w));
        float veins=sin((w-.05*sin(9.*u+w))*95.+u*7.);
        float shadow=.68+.32*smoothstep(.0,.38,u);
        vec3 pearl=vec3(.89,.925,.99)*(.74+.26*key+.09*n.y);
        pearl+=.27*env+vec3(.10,.12,.15)*rim+.013*veins-.095*groove;
        pearl+=vec3(.04,.024,-.012)*cos(8.*rim+4.*u);
        pearl=mix(pearl,metal,.72*edge+.22*groove);
        pearl+=.38*exp(-sq((abs(w)-.97)*70.));
        color=pearl*shadow;
        // Map full petal surface to its bespoke art-zine collage in the 3x2 WebGL atlas (idx 0..5)
        vec2 pLocal=vec2(.5-.5*w/.88, 1.-(u-.05)/.88);
        if(idx<.5||idx>4.5||abs(idx-1.)<.5) pLocal=1.-pLocal;
        float colIdx=mod(floor(idx+.5), 3.);
        float rowIdx=floor(floor(idx+.5)/3.);
        vec2 uv=vec2((colIdx+clamp(pLocal.x,.012,.988))/3., (rowIdx+clamp(pLocal.y,.012,.988))/2.);
        vec3 art=texture2D(sheet,uv).rgb;
        float hover=1.-step(.4,abs(idx-fx.x));
        float artMask=smoothstep(.04,.12,u)*(1.-smoothstep(.88,.96,u))*(1.-smoothstep(.76,.91,abs(w)));
        art=art*(.94+.15*hover)*shadow + .055*env + .08*rim*vec3(.88,.93,1.);
        color=mix(color,art,artMask*.94);
        if(hover>.5) color+=vec3(.10,.15,.26)*smoothstep(.70,.92,abs(w));
        if(fx.y>=0. && abs(idx-fx.y)>.3 && abs(idx-fx.z)>.3) color=mix(color,vec3(.07,.08,.11),.58);
      }
      gl_FragColor=vec4(color,1.);
    }`;

  function mountMesh(canvas, data, fragment) {
    const gl=canvas.getContext("webgl",{alpha:true,antialias:true});
    if(!gl || !data) return null;
    const program=compileGLProgram(gl,modelVertex,fragment);
    if(!program) return null;
    gl.useProgram(program);
    const uniform=name=>gl.getUniformLocation(program,name);
    const loc=Object.fromEntries(["mvp","rotation","bloom","eye","fx","codeFx"].map(k=>[k,uniform(k)]));
    const decode=s=>Uint8Array.fromBase64?Uint8Array.fromBase64(s):Uint8Array.from(atob(s),c=>c.charCodeAt(0));
    const vertices=new Int16Array(decode(data[0]).buffer);
    let indices=new Uint16Array(decode(data[1]).buffer);
    function upload(target,buffer){
      gl.bindBuffer(target,gl.createBuffer());
      gl.bufferData(target,buffer,gl.STATIC_DRAW);
    }
    upload(gl.ARRAY_BUFFER,vertices);
    upload(gl.ELEMENT_ARRAY_BUFFER,indices);
    // Both Philips poses use the same quantization, vertex layout and materials.
    // Keep the original buffers bound to the attributes, replacing only their data.
    const originalIndices=indices;
    let alternate;
    function playerPose(pose){
      if(pose && !alternate){
        alternate={vertices:new Int16Array(decode(pose[0]).buffer),indices:new Uint16Array(decode(pose[1]).buffer)};
      }
      indices=pose?alternate.indices:originalIndices;
      gl.bufferData(gl.ARRAY_BUFFER,pose?alternate.vertices:vertices,gl.STATIC_DRAW);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW);
    }
    ["position","normal","bud","budNormal","tag"].forEach((name,i)=>{
      const a=gl.getAttribLocation(program,name);
      if(a<0)return;
      gl.enableVertexAttribArray(a);
      // The camera carries print UVs. Static meshes alias the two shape inputs.
      if(data[4]===18)gl.vertexAttribPointer(a,3,gl.SHORT,false,18,[0,6,0,6,12][i]);
      else if(data.length===4)gl.vertexAttribPointer(a,3,gl.SHORT,false,14,[0,6,0,6,8][i]);
      else gl.vertexAttribPointer(a,3,gl.SHORT,false,30,i*6);
    });
    gl.uniform1f(uniform("scale"),data[2]);
    gl.enable(gl.DEPTH_TEST);
    const sheetLoc=uniform("sheet");
    if(sheetLoc)gl.uniform1i(sheetLoc,0);
    const asciiLoc=uniform("asciiTex");
    if(asciiLoc){
      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,makeAsciiAtlas());
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      gl.uniform1i(asciiLoc,1);
    }
    gl.activeTexture(gl.TEXTURE0);
    const mainTex=gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D,mainTex);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([215,222,241,255]));
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    function texture(img){
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D,mainTex);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
      const ext=gl.getExtension("EXT_texture_filter_anisotropic");
      if(ext)gl.texParameterf(gl.TEXTURE_2D,ext.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(4,gl.getParameter(ext.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
    }
    function draw(rot,eye,fov,bloom,fx,codeFx=[0,0,12,600]){
      // Static product shots use a long camera distance. Keep the millimetre
      // clearances between the foil, baffle and shell in the depth buffer.
      const near = data[4] === 18 || fragment === objectFragment || fragment === cameraFragment ? 100 : .055;
      const proj=mat4Perspective(fov,canvas.width/canvas.height,near,600);
      const mvp=mat4Mul(proj,mat4Mul(mat4Translate(...eye.map(x=>-x)),rot));
      gl.viewport(0,0,canvas.width,canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
      gl.uniformMatrix4fv(loc.mvp,false,mvp);
      gl.uniformMatrix4fv(loc.rotation,false,rot);
      gl.uniform3fv(loc.eye,eye);
      gl.uniform4fv(loc.fx,fx);
      if(loc.codeFx)gl.uniform4fv(loc.codeFx,codeFx);
      gl.uniform1f(loc.bloom,bloom);
      const solid=indices===originalIndices ? (data[3]??indices.length) : indices.length;
      gl.drawElements(gl.TRIANGLES,solid,gl.UNSIGNED_SHORT,0);
      if(solid<indices.length){
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
        gl.depthMask(false);
        gl.drawElements(gl.TRIANGLES,indices.length-solid,gl.UNSIGNED_SHORT,solid*2);
        gl.depthMask(true);
        gl.disable(gl.BLEND);
      }
      return mvp;
    }
    // The T9 and the Philips update their displays independently of the case.
    const lcdLoc=uniform("lcd");
    let playback;
    if(lcdLoc){
      const screen=gl.createTexture();
      gl.uniform1i(lcdLoc,2);
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D,screen);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,640,480,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
      gl.activeTexture(gl.TEXTURE0);
      playback=source=>{
        gl.activeTexture(gl.TEXTURE2);
        try {
          gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,source);
        } finally {
          gl.activeTexture(gl.TEXTURE0);
        }
      };
    }
    return {texture,playback,playerPose,draw,vertices,scale:data[2]};
  }

  // ========================================================================
  // 7A. CURATED 4-WORK ARCHIVE EXHIBITION + PRECISION SVG HAIRLINE LEADER LINES
  //     + INTERACTIVE 3D WEBGL KRAFT PAPER FILM LAB ENVELOPE (360° ORBIT!)
  // ========================================================================
  let exhLeaderRaf = 0;
  let exhActiveIdx = -1;
  let filmBagRenderer = null;

  function setExhibitionActive(idx) {
    exhActiveIdx = idx;
    if (!exhibitionStage) return;
    exhibitionStage.classList.toggle("has-active-exh", idx >= 0);
    exhibitionStage.querySelectorAll(".exh-slot").forEach((slot) => {
      slot.classList.toggle("is-active", Number(slot.dataset.exhIdx) === idx);
    });
    if (exhibitionLeaderSvg) {
      exhibitionLeaderSvg.querySelectorAll(".exh-leader-group").forEach((g) => {
        g.classList.toggle("is-active", Number(g.dataset.exhIdx) === idx);
      });
    }
  }

  function drawExhibitionLeaderLines() {
    if (!exhibitionStage || !exhibitionLeaderSvg || !lilyOpenState) return;
    if (window.innerWidth <= 1120) {
      exhibitionLeaderSvg.innerHTML = "";
      return;
    }
    const stageRect = exhibitionStage.getBoundingClientRect();
    if (stageRect.width < 100 || stageRect.height < 100) return;

    const ns = "http://www.w3.org/2000/svg";
    exhibitionLeaderSvg.setAttribute("viewBox", `0 0 ${stageRect.width.toFixed(1)} ${stageRect.height.toFixed(1)}`);
    exhibitionLeaderSvg.innerHTML = "";

    const specs = [
      // idx 0: JAPAN (label TOP -> plate BOTTOM)
      { idx: 0, labelPos: "top", anchorFracX: 0.14, anchorFracY: 0.06, elbowDx: -16 },
      // idx 1: JEJU (plate TOP -> label BOTTOM)
      { idx: 1, labelPos: "bottom", anchorFracX: 0.15, anchorFracY: 0.94, elbowDx: -16 },
      // idx 2: KOREA (label TOP -> plate BOTTOM)
      { idx: 2, labelPos: "top", anchorFracX: 0.16, anchorFracY: 0.06, elbowDx: -16 },
      // idx 3: FILM 35MM 3D Kraft Bag (3D bag TOP -> label BOTTOM)
      { idx: 3, labelPos: "bottom", anchorFracX: 0.22, anchorFracY: 0.84, elbowDx: -22 },
    ];

    specs.forEach((sp) => {
      const slot = exhibitionStage.querySelector(`.exh-slot[data-exh-idx="${sp.idx}"]`);
      if (!slot) return;
      const artEl = slot.querySelector(".exh-plate, .exh-bag-stage");
      const labelEl = slot.querySelector(".exh-label");
      if (!artEl || !labelEl) return;

      const aRect = artEl.getBoundingClientRect();
      const lRect = labelEl.getBoundingClientRect();
      if (aRect.width < 10 || lRect.width < 10) return;

      const ax = (aRect.left - stageRect.left) + aRect.width * sp.anchorFracX;
      const ay = (aRect.top - stageRect.top) + aRect.height * sp.anchorFracY;

      // Connect cleanly into the left architectural tick of the major category label
      const tx = (lRect.left - stageRect.left) + 2;
      const ty = sp.labelPos === "top"
        ? (lRect.top - stageRect.top) + lRect.height * 0.62
        : (lRect.top - stageRect.top) + lRect.height * 0.28;

      const stemX = Math.min(ax, tx) + sp.elbowDx;
      const dy = ty - ay;
      const sgnY = dy >= 0 ? 1 : -1;
      const ch = Math.min(10, Math.abs(dy) * 0.28, Math.abs(ax - stemX) * 0.45, Math.abs(tx - stemX) * 0.45);

      const d = [
        `M ${ax.toFixed(1)} ${ay.toFixed(1)}`,
        `L ${(stemX + ch).toFixed(1)} ${ay.toFixed(1)}`,
        `L ${stemX.toFixed(1)} ${(ay + sgnY * ch).toFixed(1)}`,
        `L ${stemX.toFixed(1)} ${(ty - sgnY * ch).toFixed(1)}`,
        `L ${(stemX + ch).toFixed(1)} ${ty.toFixed(1)}`,
        `L ${tx.toFixed(1)} ${ty.toFixed(1)}`,
      ].join(" ");

      const g = document.createElementNS(ns, "g");
      g.setAttribute("class", "exh-leader-group" + (exhActiveIdx === sp.idx ? " is-active" : ""));
      g.dataset.exhIdx = String(sp.idx);

      const halo = document.createElementNS(ns, "path");
      halo.setAttribute("class", "exh-leader-halo");
      halo.setAttribute("d", d);

      const path = document.createElementNS(ns, "path");
      path.setAttribute("class", "exh-leader-path");
      path.setAttribute("d", d);

      const ring = document.createElementNS(ns, "circle");
      ring.setAttribute("class", "exh-leader-ring");
      ring.setAttribute("cx", ax.toFixed(1));
      ring.setAttribute("cy", ay.toFixed(1));
      ring.setAttribute("r", "5.5");

      const core = document.createElementNS(ns, "circle");
      core.setAttribute("class", "exh-leader-core");
      core.setAttribute("cx", ax.toFixed(1));
      core.setAttribute("cy", ay.toFixed(1));
      core.setAttribute("r", "2.3");

      const endDot = document.createElementNS(ns, "circle");
      endDot.setAttribute("class", "exh-leader-end");
      endDot.setAttribute("cx", tx.toFixed(1));
      endDot.setAttribute("cy", ty.toFixed(1));
      endDot.setAttribute("r", "2.4");

      g.appendChild(halo);
      g.appendChild(path);
      g.appendChild(ring);
      g.appendChild(core);
      g.appendChild(endDot);
      exhibitionLeaderSvg.appendChild(g);
    });
  }

  function scheduleExhibitionLines() {
    cancelAnimationFrame(exhLeaderRaf);
    exhLeaderRaf = requestAnimationFrame(() => drawExhibitionLeaderLines());
  }

  function openFilmAlbumDirect() {
    const filmIdx = ALBUMS.findIndex((a) => a.id === "film");
    if (filmIdx >= 0) {
      flowerSpotlight.hidden = true;
      openAlbumDetail(filmIdx, null);
    }
  }

  // Folded C-41 sleeve. Keep the sanitised print clickable without WebGL.
  function initFilmBag3D() {
    if (!filmBagCanvas || !filmBagStage) return null;
    const mesh = window.filmSleeve;
    const gl = mesh && (
      filmBagCanvas.getContext("webgl", { alpha: true, antialias: true })
      || filmBagCanvas.getContext("experimental-webgl", { alpha: true, antialias: true })
    );
    const posterOnly = () => {
      filmBagStage.querySelector(".exh-bag-hint").textContent = "CLICK TO OPEN";
      filmBagStage.addEventListener("click", openFilmAlbumDirect);
      filmBagStage.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openFilmAlbumDirect();
        }
      });
      return null;
    };
    if (!gl) return posterOnly();

    const vsSrc = `
      precision highp float;
      attribute vec3 aPos;
      attribute vec3 aNorm;
      attribute vec2 aUv;
      attribute float aFace;
      uniform mat4 uMvp;
      uniform mat4 uModel;
      varying vec3 vWorldPos;
      varying vec3 vNorm;
      varying vec2 vUv;
      varying float vFace;
      void main() {
        vec4 local = vec4(aPos / 30000.0, 1.0);
        vec4 wp = uModel * local;
        vWorldPos = wp.xyz;
        vNorm = normalize(mat3(uModel) * aNorm);
        vUv = aUv / 30000.0;
        vFace = aFace;
        gl_Position = uMvp * local;
      }
    `;

    const fsSrc = `
      precision highp float;
      uniform sampler2D uFrontTex;
      uniform sampler2D uBackTex;
      uniform vec3 uEye;
      varying vec3 vWorldPos;
      varying vec3 vNorm;
      varying vec2 vUv;
      varying float vFace;

      void main() {
        vec3 n = normalize(vNorm);
        vec3 viewDir = normalize(uEye - vWorldPos);
        vec3 paper = vFace < 0.5 ? texture2D(uFrontTex, vUv).rgb :
                     vFace < 1.5 ? texture2D(uBackTex, vUv).rgb :
                     mix(vec3(.51,.36,.22),vec3(.78,.64,.47),sin(vUv.y*3.14159));
        vec3 key = normalize(vec3(-.68,.78,.75));
        float mainLight = max(0.0, dot(n,key));
        float fill = max(0.0, dot(n,normalize(vec3(.75,-.12,.54))));
        float grazing = pow(1.0-clamp(dot(n,viewDir),0.0,1.0),3.0);
        float sheen = pow(max(0.0,dot(n,normalize(key+viewDir))),9.0);
        vec3 diffuse = vec3(.61,.61,.62) + .06*n.y +
          vec3(.44,.42,.40)*mainLight + vec3(.16,.17,.19)*fill;
        gl_FragColor = vec4(paper * diffuse + .023*sheen + .072*grazing, 1.0);
      }
    `;

    const prog = compileGLProgram(gl, vsSrc, fsSrc);
    if (!prog) return posterOnly();

    // Signed shorts: XYZ, normal, UV (all scaled by 30000), material index.
    const decode = s => Uint8Array.fromBase64 ? Uint8Array.fromBase64(s) : Uint8Array.from(atob(s), c => c.charCodeAt(0));
    const verts = new Int16Array(decode(mesh[0]).buffer);
    const indices = new Uint16Array(decode(mesh[1]).buffer);
    const vbo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
    gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW);

    const ibo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW);

    const aniso = gl.getExtension("EXT_texture_filter_anisotropic");
    let loaded = 0;
    let loadFailed = false;
    function uploadKraftImage(tex, img) {
      try {
        gl.bindTexture(gl.TEXTURE_2D, tex);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        try {
          gl.generateMipmap(gl.TEXTURE_2D);
          gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
          if (aniso) {
            gl.texParameterf(
              gl.TEXTURE_2D,
              aniso.TEXTURE_MAX_ANISOTROPY_EXT,
              Math.min(4, gl.getParameter(aniso.MAX_TEXTURE_MAX_ANISOTROPY_EXT))
            );
          }
        } catch {}
        loaded++;
        if (loaded === 2) {
          const hintEl = filmBagStage.querySelector(".exh-bag-hint");
          if (hintEl) hintEl.textContent = "DRAG 360° · CLICK TO OPEN";
          requestAnimationFrame(() => {
            resizeBag();
            draw(performance.now(), 0.016);
          });
        }
      } catch {
        if (!loadFailed) {
          loadFailed = true;
          const hintEl = filmBagStage.querySelector(".exh-bag-hint");
          if (hintEl) hintEl.textContent = "CLICK TO OPEN";
        }
      }
    }
    function createKraftTexture(src) {
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const img = new Image();
      img.decoding = "async";
      const resolvedSrc = cosUrl(src);
      if (/^https?:\/\//i.test(resolvedSrc)) img.crossOrigin = "anonymous";
      img.onload = () => uploadKraftImage(tex, img);
      img.onerror = () => {
        if (resolvedSrc !== src && !img.dataset.cosFb) {
          img.dataset.cosFb = "1";
          img.crossOrigin = "";
          img.src = src;
          return;
        }
        if (!loadFailed) {
          loadFailed = true;
          const hintEl = filmBagStage.querySelector(".exh-bag-hint");
          if (hintEl) hintEl.textContent = "CLICK TO OPEN";
        }
      };
      img.src = resolvedSrc;
      if (img.complete && img.naturalWidth > 0) {
        img.onload = null;
        uploadKraftImage(tex, img);
      }
      return tex;
    }

    let frontTex, backTex;
    function loadStock(frontSrc, backSrc) {
      frontTex = createKraftTexture(frontSrc);
      backTex = createKraftTexture(backSrc);
    }
    if (location.protocol === "file:") {
      // Chrome blocks local JPG uploads to WebGL. Only local previews need inline stock.
      const stock = document.createElement("script");
      stock.src = "assets/sculptures/film-sleeve-local.js";
      stock.onload = () => {
        loadStock(window.filmStockLocal[0], window.filmStockLocal[1]);
      };
      stock.onerror = () => {
        filmBagStage.querySelector(".exh-bag-hint").textContent = "CLICK TO OPEN";
      };
      document.head.appendChild(stock);
    } else {
      loadStock("assets/collages/film-bag-front.jpg?c41-v2", "assets/collages/film-bag-back.jpg?c41-v2");
    }

    const aPos = gl.getAttribLocation(prog, "aPos");
    const aNorm = gl.getAttribLocation(prog, "aNorm");
    const aUv = gl.getAttribLocation(prog, "aUv");
    const aFace = gl.getAttribLocation(prog, "aFace");
    const uMvp = gl.getUniformLocation(prog, "uMvp");
    const uModel = gl.getUniformLocation(prog, "uModel");
    const uEye = gl.getUniformLocation(prog, "uEye");
    const uFrontTex = gl.getUniformLocation(prog, "uFrontTex");
    const uBackTex = gl.getUniformLocation(prog, "uBackTex");

    const state = {
      yaw: -0.32,
      pitch: 0.105,
      targetYaw: -0.32,
      targetPitch: 0.105,
      dragging: false,
      hovering: false,
      firstFrame: true,
      lastDragAt: 0,
      drag: null,
    };

    function resizeBag() {
      const rect = filmBagStage.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth <= 768 ? 1.5 : 2);
      const w = Math.max(2, Math.round(rect.width * dpr));
      const h = Math.max(2, Math.round(rect.height * dpr));
      if (filmBagCanvas.width !== w || filmBagCanvas.height !== h) {
        filmBagCanvas.width = w;
        filmBagCanvas.height = h;
      }
    }

    filmBagStage.addEventListener("pointerenter", () => {
      state.hovering = true;
      setExhibitionActive(3);
    });
    filmBagStage.addEventListener("pointerleave", () => {
      state.hovering = false;
      if (!state.dragging) setExhibitionActive(-1);
    });
    filmBagStage.addEventListener("pointerdown", (e) => {
      if (!e.isPrimary || e.button !== 0) return;
      e.stopPropagation();
      state.dragging = true;
      state.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, total: 0 };
      try { filmBagStage.setPointerCapture(e.pointerId); } catch {}
      filmBagStage.classList.add("is-dragging");
    });
    filmBagStage.addEventListener("pointermove", (e) => {
      if (!state.dragging || !state.drag || e.pointerId !== state.drag.id) return;
      const dx = e.clientX - state.drag.x;
      const dy = e.clientY - state.drag.y;
      state.drag.total += Math.abs(dx) + Math.abs(dy);
      state.drag.x = e.clientX;
      state.drag.y = e.clientY;
      state.targetYaw += dx * 0.0135;
      state.targetPitch = clamp(state.targetPitch + dy * 0.0085, -0.78, 0.78);
    });
    const endBagDrag = (e, isCancel = false) => {
      if (!state.drag || (e && e.pointerId !== state.drag.id)) return;
      const wasTap = !isCancel && state.drag.total < 7;
      state.dragging = false;
      state.drag = null;
      state.lastDragAt = performance.now();
      filmBagStage.classList.remove("is-dragging");
      if (wasTap) openFilmAlbumDirect();
    };
    filmBagStage.addEventListener("pointerup", (e) => endBagDrag(e, false));
    filmBagStage.addEventListener("lostpointercapture", () => endBagDrag(null, true));
    filmBagStage.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openFilmAlbumDirect();
      } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        state.lastDragAt = performance.now();
        state.targetYaw += e.key === "ArrowRight" ? 0.55 : -0.55;
      }
    });

    function draw(ts, dt) {
      if (loaded !== 2) return;
      if (state.firstFrame) {
        resizeBag();
        state.firstFrame = false;
        state.lastDragAt = ts;
        filmBagStage.classList.add("is-ready");
      }
      const w = filmBagCanvas.width;
      const h = filmBagCanvas.height;
      const t = ts * 0.001;
      if (!state.dragging && !state.hovering && !reducedMotion.matches && ts - state.lastDragAt > 3600) {
        state.targetYaw += dt * 0.32;
      }
      const ease = 1 - Math.exp(-dt * (state.dragging ? 20 : 8.5));
      state.yaw += (state.targetYaw - state.yaw) * ease;
      state.pitch += (state.targetPitch - state.pitch) * ease;

      const floatY = reducedMotion.matches ? 0 : Math.sin(t * 1.45) * 0.042;
      const rollZ = -0.055 + (reducedMotion.matches ? 0 : Math.cos(t * 1.1) * 0.014);

      const mRotY = mat4RotY(state.yaw);
      const mRotX = mat4RotX(state.pitch);
      const mRotZ = mat4RotZ(rollZ);
      const mTrans = mat4Translate(0, floatY, 0);
      const model = mat4Mul(mTrans, mat4Mul(mRotZ, mat4Mul(mRotX, mRotY)));

      const aspect = w / h;
      const clearance = .24 * Math.sin(state.yaw) ** 2 + .31 * Math.abs(state.pitch);
      const camZ = Math.max(3.55 + clearance, 2.43 / aspect);
      const proj = mat4Perspective(0.68, aspect, 0.1, 30.0);
      const view = mat4Translate(0, 0, -camZ);
      const mvp = mat4Mul(proj, mat4Mul(view, model));

      gl.viewport(0, 0, w, h);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST);
      gl.enable(gl.CULL_FACE);
      gl.cullFace(gl.BACK);

      gl.useProgram(prog);
      gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);

      const stride = 9 * 2;
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 3, gl.SHORT, false, stride, 0);
      gl.enableVertexAttribArray(aNorm);
      gl.vertexAttribPointer(aNorm, 3, gl.SHORT, false, stride, 3 * 2);
      gl.enableVertexAttribArray(aUv);
      gl.vertexAttribPointer(aUv, 2, gl.SHORT, false, stride, 6 * 2);
      gl.enableVertexAttribArray(aFace);
      gl.vertexAttribPointer(aFace, 1, gl.SHORT, false, stride, 8 * 2);

      gl.uniformMatrix4fv(uMvp, false, mvp);
      gl.uniformMatrix4fv(uModel, false, model);
      gl.uniform3f(uEye, 0, 0, camZ);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, frontTex);
      gl.uniform1i(uFrontTex, 0);

      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, backTex);
      gl.uniform1i(uBackTex, 1);

      gl.drawElements(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0);
    }

    return { draw, resize: resizeBag };
  }

  const ATLAS_VB_W = 1920;
  const ATLAS_VB_H = 1080;
  const ATLAS_CITY_ANCHORS = {
    urumqi: { x: 644.2,  y: 454.0, side: "top-right",    cardX: 255,  cardY: 605 },
    korea:  { x: 1225.5, y: 572.0, side: "bottom-right", cardX: 1055, cardY: 162 },
    jeju:   { x: 1218.9, y: 643.4, side: "top-left",     cardX: 1325, cardY: 695 },
    japan:  { x: 1412.7, y: 605.6, side: "bottom-left",  cardX: 1540, cardY: 220 },
  };
  const ATLAS_FILM_ANCHOR = { x: 855, y: 745 };

  let activeAtlasKey = "";
  let flowerArchiveMode = "map";
  let atlasBjtOverridePhase = null; // null = live Beijing Time (UTC+8)
  let atlasLeaderRaf = 0;

  function getAtlasSliceTransform(rect) {
    const scale = Math.max(rect.width / ATLAS_VB_W, rect.height / ATLAS_VB_H);
    const ox = (rect.width - ATLAS_VB_W * scale) * 0.5;
    const oy = (rect.height - ATLAS_VB_H * scale) * 0.5;
    return { scale, ox, oy };
  }

  function getBeijingTimeParts() {
    try {
      const fmt = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Shanghai",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      const parts = fmt.formatToParts(new Date());
      const hh = Number(parts.find((p) => p.type === "hour")?.value || 12);
      const mm = parts.find((p) => p.type === "minute")?.value || "00";
      return { hour: hh, text: `${String(hh).padStart(2, "0")}:${mm}` };
    } catch {
      const now = new Date();
      const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
      const bj = new Date(utcMs + 8 * 3600000);
      const hh = bj.getHours();
      const mm = String(bj.getMinutes()).padStart(2, "0");
      return { hour: hh, text: `${String(hh).padStart(2, "0")}:${mm}` };
    }
  }

  function resolveBeijingPhase(hour) {
    if (hour >= 5 && hour < 9) return "dawn";
    if (hour >= 9 && hour < 17) return "day";
    if (hour >= 17 && hour < 20) return "dusk";
    return "night";
  }

  function applyBeijingAtlasTheme() {
    if (!flowerView) return;
    const bj = getBeijingTimeParts();
    const phase = atlasBjtOverridePhase || resolveBeijingPhase(bj.hour);
    flowerView.dataset.bjtPhase = phase;
    const rasterEl = document.getElementById("atlasRasterBg");
    if (rasterEl) {
      const targetHref = cosUrl((phase === "night" || phase === "dusk")
        ? "assets/atlas/east-asia-night.jpg?v=20261229h"
        : "assets/atlas/east-asia-day.jpg?v=20261229h");
      if (rasterEl.getAttribute("href") !== targetHref) rasterEl.setAttribute("href", targetHref);
    }
    const labelMap = {
      dawn: "DAWN MIST",
      day: "DAYLIGHT",
      dusk: "GOLDEN DUSK",
      night: "NOCTURNAL",
    };
    const labelEl = document.getElementById("atlasBjtLabel");
    if (labelEl) {
      const suffix = atlasBjtOverridePhase ? " · PREVIEW" : "";
      labelEl.textContent = `BEIJING ${bj.text} · ${labelMap[phase] || "DAYLIGHT"}${suffix}`;
    }
  }

  function renderNaturalEarthAtlas() {
    const data = window.EAST_ASIA_ATLAS;
    if (!data) return;
    const SVG_NS = "http://www.w3.org/2000/svg";
    const mk = (tag, attrs) => {
      const el = document.createElementNS(SVG_NS, tag);
      for (const [k, v] of Object.entries(attrs || {})) el.setAttribute(k, String(v));
      return el;
    };

    const gridG = document.getElementById("atlasGridGroup");
    const ticksG = document.getElementById("atlasTicksGroup");
    const neighG = document.getElementById("atlasNeighborsGroup");
    const focusG = document.getElementById("atlasFocusGroup");
    if (!gridG || !focusG) return;

    gridG.innerHTML = "";
    if (ticksG) ticksG.innerHTML = "";
    if (neighG) neighG.innerHTML = "";
    focusG.innerHTML = "";

    (data.lonLines || []).forEach(([lon, x]) => {
      gridG.appendChild(mk("line", { x1: x, y1: 0, x2: x, y2: ATLAS_VB_H }));
      if (ticksG) {
        const t = mk("text", { x, y: 92 });
        t.textContent = `${lon}°E`;
        ticksG.appendChild(t);
      }
    });
    (data.latLines || []).forEach(([lat, y]) => {
      gridG.appendChild(mk("line", { x1: 0, y1: y, x2: ATLAS_VB_W, y2: y }));
      if (ticksG) {
        const t = mk("text", { x: 46, y: y + 3, "text-anchor": "end" });
        t.textContent = `${lat}°N`;
        ticksG.appendChild(t);
      }
    });

    if (neighG) {
      (data.neighbors || []).forEach((item) => {
        neighG.appendChild(mk("path", { d: item.d, "data-country": item.name || item.id }));
      });
    }
    (data.focus || []).forEach((item) => {
      focusG.appendChild(mk("path", { d: item.d, "data-country": item.name || item.id }));
    });

    // Detailed Regional Telemetry Rings, Azimuth Ticks & Sub-Location Markers Around Urumqi / Korea / Jeju / Japan!
    const radarG = document.getElementById("atlasRadarDetailGroup");
    if (radarG) {
      radarG.innerHTML = "";
      const c = data.cities || {};
      const s = data.subs || {};
      const ux = (c.urumqi && c.urumqi.x) || 644.2;
      const uy = (c.urumqi && c.urumqi.y) || 454.0;
      const kx = (c.korea  && c.korea.x)  || 1225.5;
      const ky = (c.korea  && c.korea.y)  || 572.0;
      const jx = (c.jeju   && c.jeju.x)   || 1218.9;
      const jy = (c.jeju   && c.jeju.y)   || 643.4;
      const px = (c.japan  && c.japan.x)  || 1412.7;
      const py = (c.japan  && c.japan.y)  || 605.6;

      // 1) URUMQI — Reference-Style Multi-Ring Concentric Azimuth Dial + Tianshan Telemetry
      [30, 64, 106, 154, 208].forEach((r, idx) => {
        radarG.appendChild(mk("circle", {
          cx: ux, cy: uy, r,
          class: idx % 2 === 1 ? "ard-ring ard-ring--red" : "ard-ring",
          "stroke-dasharray": idx === 4 ? "3 5" : (idx === 2 ? "6 4" : "none"),
        }));
      });
      for (let deg = 0; deg < 360; deg += 15) {
        const rad = (deg * Math.PI) / 180;
        const rIn = deg % 45 === 0 ? 142 : 149;
        const rOut = 158;
        radarG.appendChild(mk("line", {
          class: deg % 90 === 0 ? "ard-tick ard-tick--red" : "ard-tick",
          x1: (ux + Math.cos(rad) * rIn).toFixed(1),
          y1: (uy + Math.sin(rad) * rIn).toFixed(1),
          x2: (ux + Math.cos(rad) * rOut).toFixed(1),
          y2: (uy + Math.sin(rad) * rOut).toFixed(1),
        }));
      }
      radarG.appendChild(mk("line", {
        class: "ard-bearing",
        x1: ux, y1: uy, x2: (ux - 134).toFixed(1), y2: (uy - 146).toFixed(1),
      }));

      // 2) Detailed Regional Reticles & Sub-City Pips Around Korea, Jeju & Japan!
      const localHubs = [
        { x: (s.bogda && s.bogda.x) || 654.7,       y: (s.bogda && s.bogda.y) || 454.5,       label: "BOGDA 5445M", red: false, dy: 14 },
        { x: (s.tianshan && s.tianshan.x) || 602.6, y: (s.tianshan && s.tianshan.y) || 468.3, label: "TIANSHAN",    red: false, dy: 12 },
        { x: (s.goyang && s.goyang.x) || 1223.3,    y: (s.goyang && s.goyang.y) || 570.3,     label: "GOYANG LIVE", red: true,  dy: -10 },
        { x: (s.busan && s.busan.x) || 1256.4,      y: (s.busan && s.busan.y) || 614.3,       label: "BUSAN",       red: true,  dy: 4 },
        { x: jx,                                    y: jy,                                    label: "HALLASAN 1947M", red: false, dy: 20 },
        { x: (s.osaka && s.osaka.x) || 1351.4,      y: (s.osaka && s.osaka.y) || 622.9,       label: "OSAKA",       red: true,  dy: 14 },
        { x: (s.kyoto && s.kyoto.x) || 1355.4,      y: (s.kyoto && s.kyoto.y) || 617.3,       label: "KYOTO",       red: false, dy: -9 },
        { x: (s.fuji && s.fuji.x) || 1399.1,        y: (s.fuji && s.fuji.y) || 611.2,         label: "FUJI 3776M",  red: true,  dy: 15 },
        { x: (s.kamakura && s.kamakura.x) || 1411.2,y: (s.kamakura && s.kamakura.y) || 611.9, label: "KAMAKURA",    red: false, dy: 27 },
      ];

      [
        { x: kx, y: ky, rings: [20, 44, 72] },
        { x: jx, y: jy, rings: [16, 36] },
        { x: px, y: py, rings: [22, 50, 82] },
      ].forEach((hub) => {
        hub.rings.forEach((r, idx) => {
          radarG.appendChild(mk("circle", {
            cx: hub.x, cy: hub.y, r,
            class: idx === 1 ? "ard-ring ard-ring--red" : "ard-ring",
            "stroke-dasharray": idx === 2 ? "2 4" : "none",
          }));
        });
      });

      const gx = (s.goyang && s.goyang.x) || 1223.3, gy = (s.goyang && s.goyang.y) || 570.3;
      const bx = (s.busan && s.busan.x) || 1256.4,   by = (s.busan && s.busan.y) || 614.3;
      const ox = (s.osaka && s.osaka.x) || 1351.4,   oy = (s.osaka && s.osaka.y) || 622.9;
      const kyx = (s.kyoto && s.kyoto.x) || 1355.4,  kyy = (s.kyoto && s.kyoto.y) || 617.3;
      const fx = (s.fuji && s.fuji.x) || 1399.1,     fy = (s.fuji && s.fuji.y) || 611.2;
      const kmx = (s.kamakura && s.kamakura.x) || 1411.2, kmy = (s.kamakura && s.kamakura.y) || 611.9;

      radarG.appendChild(mk("polyline", { class: "ard-spine", points: `${gx},${gy} ${kx},${ky} ${bx},${by}` }));
      radarG.appendChild(mk("polyline", { class: "ard-spine", points: `${ox},${oy} ${kyx},${kyy} ${fx},${fy} ${kmx},${kmy} ${px},${py}` }));

      localHubs.forEach((pt) => {
        radarG.appendChild(mk("rect", {
          x: (pt.x - 2.4).toFixed(1),
          y: (pt.y - 2.4).toFixed(1),
          width: "4.8",
          height: "4.8",
          class: pt.red ? "ard-pip ard-pip--red" : "ard-pip",
        }));
        const tx = mk("text", {
          x: (pt.x + 7).toFixed(1),
          y: (pt.y + (pt.dy !== undefined ? pt.dy : -5)).toFixed(1),
          class: "ard-micro-label",
        });
        tx.textContent = pt.label;
        radarG.appendChild(tx);
      });
    }
  }

  function drawAtlasLeaderLines() {
    const svg = document.getElementById("atlasSvg");
    const leadersG = document.getElementById("atlasLeadersGroup");
    const canvas = document.getElementById("atlasMapCanvas");
    if (!svg || !leadersG || !canvas || flowerArchiveMode !== "map") return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    // 1) Sync all geographic pins, floating hand-painted collages, and 3D Kraft Film Bag to exact full-bleed SVG slice coordinates!
    const { scale, ox, oy } = getAtlasSliceTransform(rect);
    const toScreenX = (svgX) => ox + svgX * scale;
    const toScreenY = (svgY) => oy + svgY * scale;

    canvas.querySelectorAll(".atlas-pin[data-atlas-id]").forEach((pin) => {
      const a = ATLAS_CITY_ANCHORS[pin.dataset.atlasId];
      if (!a) return;
      pin.style.left = `${toScreenX(a.x).toFixed(1)}px`;
      pin.style.top  = `${toScreenY(a.y).toFixed(1)}px`;
    });

    const topSafe = 74;
    const botSafe = 46;
    // On a portrait crop the original west/east anchors fall outside the map.
    const portrait = rect.width < 790 && rect.height > rect.width;
    const rows = { urumqi: 0, korea: 0, japan: .5, jeju: 1 };
    canvas.querySelectorAll(".atlas-float-card[data-atlas-card]").forEach((card) => {
      const a = ATLAS_CITY_ANCHORS[card.dataset.atlasCard];
      if (!a) return;
      const cw = card.offsetWidth || 160;
      const ch = card.offsetHeight || 200;
      const id = card.dataset.atlasCard;
      const sx = portrait ? (id === "urumqi" ? 7 : rect.width - cw - 7)
        : clamp(toScreenX(a.cardX), 18, Math.max(18, rect.width - cw - 20));
      const sy = portrait ? 92 + rows[id] * (rect.height - ch - 134)
        : clamp(toScreenY(a.cardY), topSafe, Math.max(topSafe, rect.height - ch - botSafe));
      card.style.left = `${sx.toFixed(1)}px`;
      card.style.top  = `${sy.toFixed(1)}px`;
    });

    const filmDock = document.getElementById("atlasFilmDock");
    if (filmDock) {
      const fw = filmDock.offsetWidth || 260;
      const fh = filmDock.offsetHeight || 210;
      const fx = portrait ? 8 : clamp(toScreenX(ATLAS_FILM_ANCHOR.x) - fw * 0.45, 18, Math.max(18, rect.width - fw - 18));
      const fy = portrait ? rect.height - fh - botSafe : clamp(toScreenY(ATLAS_FILM_ANCHOR.y), topSafe + 80, Math.max(topSafe + 80, rect.height - fh - botSafe));
      filmDock.style.left = `${fx.toFixed(1)}px`;
      filmDock.style.top  = `${fy.toFixed(1)}px`;
    }

    // 2) Draw pixel-exact architectural elbow leader lines in SVG coordinates!
    const SVG_NS = "http://www.w3.org/2000/svg";
    const mk = (tag, attrs) => {
      const el = document.createElementNS(SVG_NS, tag);
      for (const [k, v] of Object.entries(attrs || {})) el.setAttribute(k, String(v));
      return el;
    };

    leadersG.innerHTML = "";
    canvas.querySelectorAll(".atlas-float-card[data-atlas-card]").forEach((card) => {
      const key = card.dataset.atlasCard;
      const anchor = ATLAS_CITY_ANCHORS[key];
      const plate = card.querySelector(".afc-plate");
      if (!anchor || !plate) return;
      const pr = plate.getBoundingClientRect();
      if (!pr.width || !pr.height) return;

      let cxPx = pr.left - rect.left;
      let cyPx = pr.top - rect.top;
      if (anchor.side === "top-right") {
        cxPx = pr.right - rect.left;
        cyPx = pr.top + pr.height * 0.22 - rect.top;
      } else if (anchor.side === "bottom-right") {
        cxPx = pr.right - rect.left;
        cyPx = pr.bottom - pr.height * 0.20 - rect.top;
      } else if (anchor.side === "top-left") {
        cxPx = pr.left - rect.left;
        cyPx = pr.top + pr.height * 0.18 - rect.top;
      } else if (anchor.side === "bottom-left") {
        cxPx = pr.left - rect.left;
        cyPx = pr.bottom - pr.height * 0.24 - rect.top;
      }

      const cx = (cxPx - ox) / scale;
      const cy = (cyPx - oy) / scale;
      const ax = anchor.x;
      const ay = anchor.y;
      const elbowX = ax + (cx - ax) * 0.48;
      const elbowY = cy;
      const cls = `atlas-leader${key === "urumqi" ? " is-origin" : ""}${activeAtlasKey === key ? " is-active" : ""}`;

      leadersG.appendChild(mk("polyline", {
        class: cls,
        "data-leader": key,
        points: `${ax.toFixed(1)},${ay.toFixed(1)} ${elbowX.toFixed(1)},${elbowY.toFixed(1)} ${cx.toFixed(1)},${cy.toFixed(1)}`,
      }));
      leadersG.appendChild(mk("circle", {
        class: `atlas-leader-dot${key === "urumqi" ? " is-origin" : ""}${activeAtlasKey === key ? " is-active" : ""}`,
        "data-leader-dot": key,
        cx: cx.toFixed(1),
        cy: cy.toFixed(1),
        r: "3.4",
      }));
    });
  }

  function scheduleAtlasLeaderLines() {
    if (atlasLeaderRaf) cancelAnimationFrame(atlasLeaderRaf);
    atlasLeaderRaf = requestAnimationFrame(() => {
      atlasLeaderRaf = 0;
      drawAtlasLeaderLines();
    });
  }

  let galleryBuilt=false;
  function buildFlowerGallery() {
    if (!exhibitionStage) return;
    galleryBuilt=true;

    const atlasMapStage = document.getElementById("atlasMapStage");
    const atlasFilmSlot = document.getElementById("atlasFilmSlot");
    const atlasBjtClock = document.getElementById("atlasBjtClock");
    const flowerModeMapBtn = document.getElementById("flowerModeMapBtn");
    const flowerModeWallBtn = document.getElementById("flowerModeWallBtn");
    const wallFilmSlot = exhibitionStage.querySelector(".exh-slot--film");
    const bgWord = flowerView ? flowerView.querySelector(".flower-bg-word") : null;

    renderNaturalEarthAtlas();
    applyBeijingAtlasTheme();
    setInterval(applyBeijingAtlasTheme, 30000);

    if (atlasBjtClock) {
      const cycleOrder = [null, "dawn", "day", "dusk", "night"];
      atlasBjtClock.addEventListener("click", () => {
        const curIdx = cycleOrder.indexOf(atlasBjtOverridePhase);
        atlasBjtOverridePhase = cycleOrder[(curIdx + 1) % cycleOrder.length];
        applyBeijingAtlasTheme();
      });
    }

    function setAtlasHoverHighlight(key) {
      activeAtlasKey = key || "";
      if (!atlasMapStage) return;
      atlasMapStage.querySelectorAll(".atlas-pin").forEach((pin) => {
        pin.classList.toggle("is-active", Boolean(key && pin.dataset.atlasId === key));
      });
      atlasMapStage.querySelectorAll(".atlas-float-card").forEach((card) => {
        card.classList.toggle("is-active", Boolean(key && card.dataset.atlasCard === key));
      });
      atlasMapStage.querySelectorAll(".atlas-arc").forEach((arc) => {
        const arcId = arc.getAttribute("data-arc");
        const lit = Boolean(key && (key === "urumqi" || arcId === key));
        arc.classList.toggle("is-active", lit);
        arc.classList.toggle("is-origin-pulse", key === "urumqi");
      });
      atlasMapStage.querySelectorAll(".atlas-leader").forEach((line) => {
        line.classList.toggle("is-active", Boolean(key && line.getAttribute("data-leader") === key));
      });
      atlasMapStage.querySelectorAll(".atlas-leader-dot").forEach((dot) => {
        dot.classList.toggle("is-active", Boolean(key && dot.getAttribute("data-leader-dot") === key));
      });
    }

    function setFlowerArchiveMode(mode) {
      flowerArchiveMode = mode === "wall" ? "wall" : "map";
      const isMap = flowerArchiveMode === "map";
      if (flowerView) flowerView.classList.toggle("is-map-mode", isMap);
      if (atlasMapStage) atlasMapStage.hidden = !isMap;
      if (exhibitionStage) exhibitionStage.hidden = isMap;
      const panel=isMap?atlasMapStage:exhibitionStage;
      panel?.querySelectorAll("img[data-src]").forEach(img=>{
        img.src=cosUrl(img.dataset.src);
        delete img.dataset.src;
      });
      if (bgWord) bgWord.textContent = isMap ? "Atlas" : "Archive";
      if (flowerModeMapBtn) {
        flowerModeMapBtn.classList.toggle("is-active", isMap);
        flowerModeMapBtn.setAttribute("aria-selected", String(isMap));
      }
      if (flowerModeWallBtn) {
        flowerModeWallBtn.classList.toggle("is-active", !isMap);
        flowerModeWallBtn.setAttribute("aria-selected", String(!isMap));
      }
      if (filmBagStage) {
        if (isMap && atlasFilmSlot && filmBagStage.parentElement !== atlasFilmSlot) {
          atlasFilmSlot.appendChild(filmBagStage);
        } else if (!isMap && wallFilmSlot && filmBagStage.parentElement !== wallFilmSlot) {
          wallFilmSlot.insertBefore(filmBagStage, wallFilmSlot.firstChild);
        }
      }
      requestAnimationFrame(() => {
        if (filmBagRenderer) filmBagRenderer.resize();
        if (isMap) scheduleAtlasLeaderLines();
        else scheduleExhibitionLines();
      });
    }

    if (flowerModeMapBtn) flowerModeMapBtn.addEventListener("click", () => setFlowerArchiveMode("map"));
    if (flowerModeWallBtn) flowerModeWallBtn.addEventListener("click", () => setFlowerArchiveMode("wall"));

    if (atlasMapStage) {
      atlasMapStage.querySelectorAll(".atlas-pin").forEach((pin) => {
        const key = pin.dataset.atlasId;
        const sIdx = Number(pin.dataset.spotlightIdx);
        pin.addEventListener("mouseenter", () => setAtlasHoverHighlight(key));
        pin.addEventListener("mouseleave", () => setAtlasHoverHighlight(""));
        pin.addEventListener("focus", () => setAtlasHoverHighlight(key));
        pin.addEventListener("blur", () => setAtlasHoverHighlight(""));
        pin.addEventListener("click", () => {
          setAtlasHoverHighlight(key);
          openFlowerSpotlight(sIdx);
        });
      });

      atlasMapStage.querySelectorAll(".atlas-float-card").forEach((card) => {
        const key = card.dataset.atlasCard;
        const sIdx = Number(card.dataset.spotlightIdx);
        card.addEventListener("mouseenter", () => setAtlasHoverHighlight(key));
        card.addEventListener("mouseleave", () => setAtlasHoverHighlight(""));
        card.querySelectorAll("[data-spotlight-idx]").forEach((btn) => {
          btn.addEventListener("click", () => {
            setAtlasHoverHighlight(key);
            openFlowerSpotlight(sIdx);
          });
        });
      });

      atlasMapStage.querySelectorAll("img").forEach((img) => {
        img.addEventListener("load", scheduleAtlasLeaderLines);
      });
    }

    exhibitionStage.querySelectorAll(".exh-slot").forEach((slot) => {
      const idx = Number(slot.dataset.exhIdx);
      slot.addEventListener("mouseenter", () => setExhibitionActive(idx));
      slot.addEventListener("mouseleave", () => setExhibitionActive(-1));
    });

    exhibitionStage.querySelectorAll("[data-exh-trigger]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.exhTrigger);
        openFlowerSpotlight(idx);
      });
    });

    (flowerView || document).querySelectorAll("[data-exh-direct]").forEach((btn) => {
      btn.addEventListener("click", () => openFilmAlbumDirect());
    });

    exhibitionStage.querySelectorAll("img").forEach((img) => {
      img.addEventListener("load", scheduleExhibitionLines);
    });

    if (typeof ResizeObserver !== "undefined") {
      new ResizeObserver(() => {
        if (filmBagRenderer) filmBagRenderer.resize();
        scheduleExhibitionLines();
      }).observe(exhibitionStage);
      if (atlasMapStage) {
        new ResizeObserver(() => {
          if (filmBagRenderer) filmBagRenderer.resize();
          scheduleAtlasLeaderLines();
        }).observe(atlasMapStage);
      }
    }
    window.addEventListener("resize", () => {
      scheduleExhibitionLines();
      scheduleAtlasLeaderLines();
    });

    setFlowerArchiveMode("map");
    loadModelScript("film-sleeve.js").then(()=>{
      filmBagRenderer = initFilmBag3D();
      filmBagRenderer?.resize();
    });
    const urumqiIdx = ALBUMS.findIndex((a) => a.id === "urumqi");
    const urumqiAl = urumqiIdx >= 0 ? ALBUMS[urumqiIdx] : null;
    const t9Chapters = (urumqiAl && Array.isArray(urumqiAl.subAlbums))
      ? urumqiAl.subAlbums.map((s) => ({
          id: s.id,
          titleEn: s.titleEn,
          titleCn: s.titleCn,
          cover: s.cover,
          count: Array.isArray(s.photos) ? s.photos.length : 0,
        }))
      : [];
    window.initT9Viewer?.({
      mountMesh, studio, mat4Mul, mat4RotX, mat4RotY, mat4RotZ, reducedMotion,
      chapters: t9Chapters,
      enter: (subId) => {
        if (urumqiIdx >= 0) openAlbumDetail(urumqiIdx, subId || null);
      },
    });
    scheduleAtlasLeaderLines();
    scheduleExhibitionLines();
  }

  function setFlowerReadout() {}

  // Lighting in camera space, wear in the player's own millimetre coordinates.
  const objectFragment = studio + `
    uniform sampler2D lcd;
    void main(){
      float m=floor(T.z+.5);
      vec3 n=normalize(N),v=normalize(eye-R);
      if(dot(n,v)<0.)n=-n;
      vec3 r=reflect(-v,n);
      float edge=pow(1.-clamp(dot(n,v),0.,1.),3.);
      float k=dot(n,normalize(vec3(-.48,.78,.61)));
      vec2 b=P.xy-vec2(-11.,4.);
      vec2 q=mat2(.91712,-.39861,.39861,.91712)*b;
      if(fx.y>.5)q=vec2(P.y-20.,-P.x-5.);
      vec2 d=q+vec2(0.,17.1);
      vec2 uv=vec2(.5+q.x/29.,.5-q.y/58.);
      if(m<2.)uv+=vec2(P.z*.03,P.z*.005);
      vec3 marks=texture2D(sheet,uv).rgb;
      float grain=marks.g-.5;
      float dust=marks.r;
      float aged=marks.b;
      float rim=exp(-sq((r.x+r.y*.42+.78)*14.));
      float soft=exp(-sq((r.y-.42+.38*r.x)*4.));
      float br=.55+.27*k+.15*n.y;
      vec3 env=light(r)+vec3(.68,.78,.93)*(.42*rim+.23*soft);
      vec3 silver=vec3(.94,.96,1.)*(.25+.34*br+.20*r.y+.14*r.x+.13*soft+.16*edge)+env*.24;
      silver+=.10*grain+.10*dust;
      vec3 col=vec3(.16,.16,.174)*br+env*.14+.14*edge+.081*grain+.04*dust+.039*aged;
      if(m==0.){
        col+=.068*exp(-sq((r.y-.17+r.x*.21+q.y*.018)*4.));
        col+=.076*dust;
      }else if(m==1.){
        col=silver*.71+.06*grain+.13*edge;
      }else if(m==2.){
        col*=.32;
      }else if(m==3.){
        // Unlit face, with a moving window reflection and scuffed top coat.
        float a=r.x+.4*r.y+q.x*.041+q.y*.003+fx.x*.4;
        float stripe=smoothstep(-.51,-.47,a)*(1.-smoothstep(-.22,.01,a));
        float box=exp(-sq(4.*(r.y+.43*r.x+q.y*.024-.22)));
        float worn=smoothstep(12.,26.,q.y)+.45*smoothstep(6.,10.,abs(q.x));
        col=vec3(.041,.043,.054)+vec3(.12,.158,.162)*stripe+vec3(.119,.136,.157)*box;
        col+=.39*env+.24*edge+.029*aged+.018*grain;
        col+=(.135+.21*worn+.17*box)*dust+.059*worn*grain;
        col+=.19*exp(-sq((a+.49)*95.));
        if(fx.y>.5){
          // Local millimetres on the smoked window, between the logo and rocker.
          vec2 px=vec2(20.35-q.y,8.36-q.x)/28.2;
          px.y*=640./480.;
          col=col*.38+vec3(.008,.012,.018);
          if(px.x>0. && px.x<1. && px.y>0. && px.y<.80){
            vec4 ink=texture2D(lcd,px);
            col+=ink.rgb*ink.a*1.18;
          }
        }
      }else if(m==4.){
        col=silver*(.81+.53*sin(9.*r.y+3.*r.x))+.54*env;
      }else if(m==5.||m==17.){
        float len=length(d);
        float radial=dot(normalize(d),normalize(vec2(r.x+.44,r.y+.24)));
        col=silver*.86+.12*sq(radial)+.037*sin(32.*len)+.11*grain+.05*aged;
        col*=.77+.23*smoothstep(4.5,5.4,len);
        if(m==17.)col*=.57+.55*smoothstep(.68,1.81,len);
      }else if(m==6.){
        col=mix(vec3(.088,.095,.12),vec3(.77,.77,.76),smoothstep(.15,.46,aged+.53*grain-.22*dust));
      }else if(m==7.){
        col=vec3(.16,.156,.155)+.32*aged+.17*grain;
        if(P.x>6.)col=vec3(.33,.34,.37);
      }else if(m==8.){
        col=vec3(.066,.121,.095)*(.6+br);
      }else if(m==9.){
        col=vec3(.89,.734,.473)*(.47+.48*br+.046*sin(13.*q.x))+.16*env+.095*grain+.14*dust;
      }else if(m==13.||m==14.){
        col=vec3(.17+.34*aged+.12*grain)+.08*env;
        if(m==14.)col+=.21;
      }else if(m==15.){
        col=.90*silver+.215+.16*env;
      }else if(m==16.){
        col=vec3(.14+.048*sin(17.*P.x)*cos(18.*P.y));
      }else{
        float diffuse=.75+.20*k+.09*n.y;
        col=vec3(.968,.978,1.)*diffuse+.13*env-.12*edge;
        if(m==11.)col=col*.83+.023;
        if(m==12.)col=col*.96+.022*sin(17.*(P.x+P.y))*.8;
        if(P.z<1.)col*=.83+.17*smoothstep(8.,18.,abs(q.x));
      }
      gl_FragColor=applyAsciiCode(col,clamp(.21+.55*max(0.,k)+.36*edge+.13*soft,0.,1.));
    }`;
  // Light strips are sampled in reflection space, keeping reflections tied
  // to the actual normals on the rolled wire, facets and plano lenses.
  const opticalFragment = studio + `
    void main(){
      float id=floor(T.z+.5);
      vec3 n=normalize(N),v=normalize(eye-R);
      if(dot(n,v)<0.)n=-n;
      vec3 r=reflect(-v,n);
      float edge=pow(1.-clamp(dot(v,n),0.,1.),3.);
      float l=r.y-.23*r.x+.14*r.z;
      float u=r.x+.38*r.y+.09*sin(.046*P.x)+fx.x;
      float narrow=exp(-sq((l-.48)*28.));
      float strip=exp(-sq((u+.37)*8.));
      float panel=smoothstep(-.22,.08,l)*(1.-smoothstep(.42,.88,l));
      float pin=softbox(r,vec3(.52,.57,.63),155.);
      if(id==13.){
        float pad=1.-smoothstep(45.,47.,P.z);
        float sweep=u+.97+P.y*.007;
        float ray=exp(-sq(sweep*12.));
        float streak=exp(-sq((sweep-.082)*45.));
        float sheen=smoothstep(-.16,-.10,sweep)*(1.-smoothstep(.075,.092,sweep));
        float shade=.11+.135*smoothstep(-12.,21.,P.y)+.31*edge;
        vec3 glass=mix(vec3(.60,.69,.81),vec3(.78,.83,.90),smoothstep(-13.,12.,P.y));
        glass+=vec3(.22,.21,.20)*(ray+.75*sheen+.55*streak);
        glass+=vec3(.08,.055,.025)*exp(-sq((sweep+.18)*15.));
        glass=mix(glass,vec3(.54,.60,.69)+.36*light(r),pad);
        float alpha=min(.86,shade+.19*sheen+.14*ray+.28*pad);
        gl_FragColor=vec4(glass*alpha,alpha);
        return;
      }
      float value=.27+.28*r.y+.17*r.x+.29*panel+.48*strip+.56*narrow;
      value+=.53*exp(-sq((l+.52)*7.))+.37*exp(-sq((u-.65)*11.));
      value-=.29*exp(-sq((l+.17)*15.));
      vec3 silver=mix(vec3(.073,.083,.107),vec3(.97,.987,1.),clamp(value,0.,1.));
      silver+=.28*light(r)+.63*pin;
      silver+=.09*vec3(.58,.77,1.)*strip+.095*edge;
      silver*=.98-.14*smoothstep(36.,90.,-P.z);
      if(id==15.)silver=.75*silver+.084;
      if(id==17.)silver+=.22;
      if(id==1.)silver*=.14;
      gl_FragColor=vec4(silver,1.);
    }`;

  // Red carries hairline scratches, green fine pitting, blue rubbed-off ink.
  function playerWear(){
    const canvas=document.createElement("canvas");
    canvas.width=512;canvas.height=1024;
    const c=canvas.getContext("2d");
    let state=4073;
    const rand=()=>((state=Math.imul(state,1664525)+1013904223>>>0)/4294967296);
    c.fillStyle="#008075";c.fillRect(0,0,512,1024);
    for(let i=0;i<3100;i++){
      const x=rand()*512,y=rand()*1024;
      c.fillStyle=rand()>.52?"#0080ce":"#008009";
      c.beginPath();c.ellipse(x,y,rand()*12+1,rand()*8+1,rand()*3,0,Math.PI*2);c.fill();
    }
    const pixels=c.getImageData(0,0,512,1024);
    for(let i=0;i<pixels.data.length;i+=4){
      pixels.data[i+1]=rand()*255;
      pixels.data[i+2]+=(rand()-.5)*78;
    }
    c.putImageData(pixels,0,0);
    c.globalCompositeOperation="lighter";
    for(let i=0;i<11500;i++){
      const x=rand()*512,y=rand()*1024;
      const a=rand()*Math.PI,len=1+rand()**4*34;
      c.strokeStyle="rgba(255,0,0,"+(.09+rand()*.67)+")";
      c.lineWidth=.36+rand()*.88;c.beginPath();c.moveTo(x,y);
      c.lineTo(x+len*Math.cos(a),y+len*Math.sin(a));c.stroke();
    }
    return canvas;
  }

  const soundRoom=document.getElementById("soundRoom");
  const libraryRoom=document.getElementById("libraryRoom");
  const smallSound=document.getElementById("smallSound");
  const largeSound=document.getElementById("largeSound");
  const wipe=document.getElementById("roomTransition");
  let currentRoom=null, roomBusy=false;
  const soundFxStatus=document.getElementById("soundFxStatus");
  const sculptures=[
    {key:"sound",entry:document.getElementById("headphonesEntry"),canvas:document.getElementById("soundObject"),room:soundRoom,yaw:-.24,pitch:.125,roll:.005,codeTarget:0,codeReveal:0},
    {key:"books",entry:document.getElementById("eyewearEntry"),canvas:document.getElementById("opticalObject"),room:libraryRoom,yaw:-.598,pitch:.263,roll:-.029,codeTarget:0,codeReveal:0}
  ];

  const soundBounds=[];
  function resolveMp3OledPalette(){
    const al=getShelfAlbums().find(x=>x.id===activeShelfTrackId);
    const rawHex=resolveAlbumAccentColor(al)||"#1E5BFF";
    const clean=String(rawHex).replace("#","");
    if(!/^[0-9a-fA-F]{6}$/.test(clean)){
      return {key:"ice",core:"#F0F8FF",glow:"#7CC8FF",ui:"#BCE4FF",soft:"#E2F1FF"};
    }
    const r=parseInt(clean.slice(0,2),16)/255;
    const g=parseInt(clean.slice(2,4),16)/255;
    const b=parseInt(clean.slice(4,6),16)/255;
    const mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;
    const l=(mx+mn)/2;
    const s=d===0?0:d/(1-Math.abs(2*l-1));
    if(s<0.14){
      return {key:clean,core:"#F4F8FF",glow:"#9AC8FF",ui:"#DCEBFF",soft:"#EEF5FF"};
    }
    let h=0;
    if(d>0){
      if(mx===r)h=((g-b)/d+(g<b?6:0))*60;
      else if(mx===g)h=((b-r)/d+2)*60;
      else h=((r-g)/d+4)*60;
    }
    const hue=Math.round(h);
    const sat=Math.round(clamp(s*100+18,82,100));
    return {
      key:clean,
      core:`hsl(${hue}, ${sat}%, 81%)`,
      glow:`hsl(${hue}, 100%, 60%)`,
      ui:`hsl(${hue}, ${sat}%, 75%)`,
      soft:`hsl(${hue}, 44%, 91%)`
    };
  }

  // The LCD occupies the first 380 rows of the shared 640 × 480 texture.
  function makePlayerDisplay(model){
    const screen=document.createElement("canvas");
    screen.width=640; screen.height=480;
    const ctx=screen.getContext("2d",{alpha:false});
    const lyricLayer=document.createElement("canvas");
    lyricLayer.width=640; lyricLayer.height=236;
    const lyricCtx=lyricLayer.getContext("2d");
    const mask=document.createElement("canvas");
    const sample=4; // Sample the centre of each dot, away from antialiased edges.
    mask.height=16*sample;
    const pixels=mask.getContext("2d",{willReadFrequently:true});
    const glyphSize=12, pitch=6;
    const font='12px "Ark LCD", monospace';
    const cache=new Map();
    let lastStamp, clock, clockText;
    // Load only for the listening-room LCD. System glyphs use the same dot grid
    // while the local font loads, or if it lacks a character.
    if(window.FontFace){
      const face=new FontFace("Ark LCD",'url("assets/fonts/ark-pixel/ark-pixel-12px-monospaced-zh_hans.ttf.woff2")');
      face.load().then(()=>{
        document.fonts.add(face);
        cache.clear();
        lastStamp=clockText=null;
      }).catch(()=>{});
    }

    // Rasterize onto the font's native dot grid once. Move cached strips by
    // fractional pixels during scrolling, without re-hinting the glyphs.
    function dotRow(text,color="#fff"){
      pixels.font=font;
      mask.width=(Math.ceil(pixels.measureText(text).width)+2)*sample;
      pixels.scale(sample,sample);
      pixels.font=font;
      pixels.fillStyle="white";
      pixels.fillText(text,1,12);
      const {data,width,height}=pixels.getImageData(0,0,mask.width,mask.height);
      const strip=document.createElement("canvas");
      strip.width=width/sample*pitch;
      strip.height=height/sample*pitch;
      const dots=strip.getContext("2d");
      dots.fillStyle=color;
      for(let y=0;y<height/sample;y++)for(let x=0;x<width/sample;x++){
        const centre=(y*sample+2)*width+x*sample+2;
        if(data[centre*4+3]<100)continue;
        dots.fillRect(x*pitch+.36,y*pitch+.36,pitch-.72,pitch-.72);
      }
      return strip;
    }

    // Keep a sentence on one strip. Split only the backing canvases so long
    // lines stay below mobile texture limits, even for an unbroken word.
    function layout(text){
      if(cache.has(text))return cache.get(text);
      const chars=Array.from(text),parts=[];
      let width=0;
      for(let i=0;i<chars.length;i+=40){
        const row=dotRow(chars.slice(i,i+40).join(""));
        parts.push({row,x:width-pitch});
        width+=row.width-2*pitch; // dotRow adds a blank column at each edge.
      }
      const strip={width,parts};
      if(cache.size>=5)cache.delete(cache.keys().next().value);
      cache.set(text,strip);
      return strip;
    }
    function drawRow(row,y,size){
      const scale=size/(glyphSize*pitch);
      const w=row.width*scale,h=row.height*scale;
      ctx.drawImage(row,320-w/2,y-h/2,w,h);
    }
    function drawStatus(elapsed,duration,pal){
      ctx.fillStyle="#000";
      ctx.fillRect(0,0,640,480);
      ctx.save();ctx.translate(0,65);
      const time=formatTime(elapsed)+" / "+formatTime(duration);
      const clockKey=time+"|"+pal.key;
      if(clockKey!==clockText){
        clockText=clockKey;
        clock=dotRow(time,pal.soft);
      }
      ctx.save();
      ctx.shadowColor=pal.glow;
      ctx.shadowBlur=9;
      drawRow(clock,36,52);
      ctx.restore();

      ctx.save();
      ctx.fillStyle=pal.ui;
      ctx.shadowColor=pal.glow;
      ctx.shadowBlur=12;
      if(shelfAudio.paused){
        ctx.fillRect(16,19,11,33); ctx.fillRect(36,19,11,33);
      }else{
        for(let i=0;i<5;i++)ctx.fillRect(15+i*6,14+i*4,6,42-i*8);
      }
      for(let i=0;i<5;i++){
        const height=shelfAudio.paused?1:1+((i*3+Math.floor(elapsed))%5);
        for(let j=0;j<height;j++)ctx.fillRect(69+i*11,47-j*7,7,5);
      }
      ctx.restore();

      ctx.save();
      ctx.strokeStyle=pal.soft;ctx.fillStyle=pal.soft;ctx.lineWidth=5;
      ctx.shadowColor=pal.glow;ctx.shadowBlur=7;
      ctx.strokeRect(546,20,69,30);ctx.fillRect(619,28,7,14);
      for(let i=0;i<4;i++)ctx.fillRect(552+i*15,26,12,18);
      ctx.restore();

      ctx.fillStyle=pal.ui;
      ctx.globalAlpha=.26;ctx.fillRect(10,72,620,4);
      ctx.globalAlpha=1;
      if(duration>0){
        ctx.save();
        ctx.shadowColor=pal.glow;ctx.shadowBlur=10;
        ctx.fillRect(10,72,620*clamp(elapsed/duration,0,1),4);
        ctx.restore();
      }
      ctx.restore();
    }

    // The shared lyrics dock anticipates each timestamp by 180 ms. Use the
    // audio clock for the LCD so pause, seek and playback rate stay in sync.
    function cueAt(time,end){
      const lines=activeLyricLines;
      if(lines.length){
        if(lines[lastRenderedLyricIdx+1]?.t<=time+.18)syncLyricToTime(time);
        let i=Math.min(lastRenderedLyricIdx,lines.length-1);
        while(i>=0 && lines[i].t>time+.1)i--;
        return {
          text:lines[i]?.text || spTrackTitle.textContent,
          start:Math.max(0,(lines[i]?.t || 0)-.1),
          end:lines[i+1] ? lines[i+1].t-.1 : end,
          last:!lines[i+1]
        };
      }
      if(activeLyricPlain.length && shelfAudio.duration>0){
        const gap=shelfAudio.duration/activeLyricPlain.length;
        const i=Math.min(Math.floor(time/gap),activeLyricPlain.length-1);
        return {text:activeLyricPlain[i],start:i*gap,end:(i+1)*gap,last:i===activeLyricPlain.length-1};
      }
      return {text:spTrackTitle.textContent,start:0,end,last:true};
    }

    // A short ramp on either side of a constant reading speed.
    function scrollProgress(u){
      const r=.12;
      if(u<r)return u*u/(2*r*(1-r));
      if(u>1-r)return 1-(1-u)*(1-u)/(2*r*(1-r));
      return (u-r/2)/(1-r);
    }
    function position(strip,cue,time){
      const span=Math.max(.05,cue.end-cue.start);
      const t=clamp(time-cue.start,0,span);
      const natural=strip.width/(pitch*glyphSize);
      const fit=616/Math.max(1,natural);
      // A small adjustment keeps near-fitting sentences still at full width.
      const size=fit>=68?Math.min(86,fit):clamp(60+span*4,68,80);
      const scale=size/(pitch*glyphSize);
      const w=strip.width*scale;
      const overflow=Math.max(0,w-616);
      const left=overflow ? 12 : (640-w)/2;
      const enter=cue.start>0?Math.min(.29,span*.18):0;
      const exit=cue.last?0:Math.min(.21,span*.15);
      const hold=Math.min(.46,span*.14);
      const travel=Math.min(span-enter-exit-2*hold,Math.max(2.8,overflow/190));
      const u=clamp((t-enter-hold)/travel,0,1);
      let x=left-overflow*scrollProgress(u);
      // Only one sentence is visible. Its tail clears the glass before the
      // following sentence comes in from the right.
      if(reducedMotion.matches){
        const pages=Math.ceil(w/616);
        if(pages>1)x=left-overflow*Math.min(pages-1,Math.floor(u*pages))/(pages-1);
      }else if(t<enter){
        x+=(628-left)*(1-t/enter)**2;
      }else if(t>span-exit){
        x-=(628-left)*((t-span+exit)/exit)**2;
      }
      return {x,scale};
    }
    return ()=>{
      const time=shelfAudio.currentTime;
      const start=shelfTrackBounds.start || 0;
      const end=shelfTrackBounds.end || shelfAudio.duration || 0;
      const elapsed=Math.max(0,time-start);
      const cue=cueAt(time,end);
      const strip=layout(cue.text);
      const {x,scale}=position(strip,cue,time);
      const pal=resolveMp3OledPalette();
      const stamp=[Math.floor(elapsed),end,shelfAudio.paused,cue.text,x,scale,pal.key].join("|");
      if(lastStamp===stamp)return false;
      lastStamp=stamp;
      drawStatus(elapsed,end-start,pal);
      lyricCtx.clearRect(0,0,640,236);
      lyricCtx.globalCompositeOperation="source-over";
      for(const part of strip.parts){
        const dx=x+part.x*scale,w=part.row.width*scale,h=part.row.height*scale;
        if(dx<628 && dx+w>12)lyricCtx.drawImage(part.row,dx,76-h/2,w,h);
      }
      lyricCtx.globalCompositeOperation="source-in";
      lyricCtx.fillStyle=pal.core;
      lyricCtx.fillRect(0,0,640,236);
      lyricCtx.globalCompositeOperation="source-over";

      ctx.save();
      ctx.beginPath();ctx.rect(12,144,616,232);ctx.clip();
      ctx.shadowColor=pal.glow;
      ctx.shadowBlur=24;
      ctx.globalAlpha=.78;
      ctx.drawImage(lyricLayer,0,144);
      ctx.shadowColor=pal.core;
      ctx.shadowBlur=8;
      ctx.globalAlpha=1;
      ctx.drawImage(lyricLayer,0,144);
      ctx.restore();
      model.playback(screen);
      return true;
    };
  }

  function fitObject(obj){
    const canvas=obj.canvas;
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h)return;
    if(obj.key==="sound"){
      frameFit(canvas,w,h,1550000,2);
    }else frameFit(canvas,w,h,970000,2);
    obj.dirty=true;
  }
  function drawObjects(ts,dt){
    if(homeView.hidden||lilyOpenState||readerOpenState)return;
    for(const obj of sculptures){
      if(!obj.model||(!currentRoom&&!obj.visible)||(currentRoom&&currentRoom!==obj.room))continue;
      if(currentRoom===soundRoom && listeningSide.classList.contains("has-mv-active"))continue;
      const audio=obj.key==="sound";
      const zoom=currentRoom===soundRoom;
      const lcd=!!(audio && zoom && soundRoom.classList.contains("use-player-lcd") && window.studioObjects.listening);
      if(audio && !!obj.lcd!==lcd){
        obj.model.playerPose(lcd ? window.studioObjects.listening : null);
        obj.lcd=lcd;
        obj.dirty=true;
        obj.tilt=-.46;
        soundRoom.classList.toggle("lcd-ready",lcd);
        if(lcd) {
          obj.display ??= makePlayerDisplay(obj.model);
          kickAlbumMicroScope();
        }
      }
      const reading=lcd && !shelfAudio.paused;
      if(audio && !!obj.reading!==reading){
        obj.reading=reading;
        obj.toYaw=Math.round(obj.yaw/(2*Math.PI))*2*Math.PI+(reading?0:-.32);
        obj.toPitch=reading?0:.13;
        obj.dirty=true;
      }
      if(lcd && obj.display(ts))obj.dirty=true;
      const moving=Math.abs(obj.toYaw-obj.yaw)+Math.abs(obj.toPitch-obj.pitch)>.0003;
      if((reducedMotion.matches || (reading && !obj.tilt))&&!obj.dirty&&!moving)continue;
      obj.dirty=false;
      const t=ts*.001, a=reducedMotion.matches?1:1-Math.exp(-dt*(lcd&&!obj.drag?7:18));
      obj.yaw+=(obj.toYaw-obj.yaw)*a;
      obj.pitch+=(obj.toPitch-obj.pitch)*a;
      if(lcd){
        const target=reading?0:-.46;
        obj.tilt+=(target-obj.tilt)*a;
        if(Math.abs(target-obj.tilt)<.0005)obj.tilt=target;
      }
      const idle=obj.drag||reducedMotion.matches||reading?0:1;
      const yaw=obj.yaw+idle*Math.sin(t*.63)*(zoom ? .095 : .048);
      const roll=(lcd?obj.tilt:obj.roll)+idle*.025*Math.sin(t*.74);
      const rot=mat4Mul(mat4RotZ(roll),orbit(yaw,obj.pitch));
      const aspect=obj.canvas.width/obj.canvas.height;
      const sweep=idle*.20*Math.sin(t*.85);
      let h=0,x=2,y=-1;
      if(lcd){
        y=-4;
        h=Math.max(79,101/aspect);
        // Make room for the corners as the player tilts or is inspected.
        for(const px of [-47,48])for(const py of [-40,32])for(const pz of [-12,10]){
          const v=projectMat4Point([px,py,pz],rot,2,2);
          h=Math.max(h,2.02*Math.max(Math.abs(v.x-1)/aspect,Math.abs(1-v.y-y))*415/(415-v.z));
        }
      }else if(audio){
        h=zoom?99:101;x=0;y=0;
        for(const point of soundBounds){
          const v=projectMat4Point(point,rot,2,2);
          const bound=Math.max(Math.abs(v.x-1-x)/aspect,Math.abs(1-v.y-y));
          h=Math.max(h,2.089*bound*415/(415-v.z));
        }
      }else{
        // Frame the long wire temples even when the user looks down from above.
        let left=Infinity,right=-Infinity,bottom=Infinity,top=-Infinity;
        for(const s of [-1,1]){
          for(const [px,py,pz] of [[74,6,43],[37,17,50],[37,-17,49],[73,6,-62],[61,-16,-103]]){
            const v=projectMat4Point([s*px,py,pz],rot,2,2);
            const k=415/(415-v.z),dx=(v.x-1)*k,dy=(1-v.y)*k;
            left=Math.min(left,dx);right=Math.max(right,dx);
            bottom=Math.min(bottom,dy);top=Math.max(top,dy);
          }
        }
        h=Math.max(81,(top-bottom)*1.38,(right-left)*1.17/aspect);
        x=(left+right)*.5;
        y=(bottom+top)*.5;
      }
      y+=idle*1.9*Math.sin(t*1.34);
      let codeFx=[0,0,12,obj.canvas.height||600];
      if(audio){
        const target=zoom?0:(obj.codeTarget||0);
        const step=1-Math.exp(-dt*4.8);
        obj.codeReveal+=(target-obj.codeReveal)*step;
        if(Math.abs(target-obj.codeReveal)<.002)obj.codeReveal=target;
        const cellPx=clamp(obj.canvas.width/48,9,19);
        codeFx=[obj.codeReveal,t,cellPx,obj.canvas.height];
      }
      obj.model.draw(rot,[lcd?0:x,y,415],2*Math.atan(h/830),1,[sweep,lcd?1:0,0,0],codeFx);
      if(audio&&obj.canvas.classList.contains("use-still"))obj.canvas.classList.remove("use-still");
    }
  }

  // Keep controls and stills usable while the WebGL assets are in flight.
  function loadModelScript(file){
    return new Promise(resolve=>{
      const localSrc="assets/sculptures/"+file;
      const remoteSrc=cosUrl(localSrc);
      const script=document.createElement("script");
      script.src=remoteSrc;
      script.onload=()=>resolve(true);
      script.onerror=()=>{
        if(remoteSrc!==localSrc){
          const fb=document.createElement("script");
          fb.src=localSrc;
          fb.onload=()=>resolve(true);
          fb.onerror=()=>resolve(false);
          document.head.appendChild(fb);
          return;
        }
        resolve(false);
      };
      document.head.appendChild(script);
    });
  }
  const objectsReady=loadModelScript("objects.js");
  let listeningModelRequest;
  function preparePlayer(){
    if(!listeningModelRequest)listeningModelRequest=objectsReady.then(ok=>ok && loadModelScript("philips-listening.js?v=2"));
  }

  function setupObjects(){
    for(const obj of sculptures){
      const {entry,canvas,room}=obj;
      objectsReady.then(ok=>{
        if(!ok)return;
        obj.model=mountMesh(canvas,window.studioObjects?.[obj.key],obj.key==="books"?opticalFragment:objectFragment);
        if(!obj.model)return;
        if(obj.key==="sound"){
          obj.model.texture(playerWear());
          const {vertices,scale}=obj.model;
          for(let j=0;j<vertices.length;j+=7*14)
            soundBounds.push([vertices[j]/scale,vertices[j+1]/scale,vertices[j+2]/scale]);
        }
        canvas.classList.remove("use-still");
        obj.dirty=true;
      });
      if(obj.key==="books" && entry){
        const prewarmBooks=()=>{
          warmBookCovers(99);
          if(!bookRack.childElementCount){ renderBookRack(); primeLibrary(); }
        };
        entry.addEventListener("pointerenter",prewarmBooks,{passive:true,once:true});
        entry.addEventListener("touchstart",prewarmBooks,{passive:true,once:true});
      }
      obj.toYaw=obj.yaw;obj.toPitch=obj.pitch;obj.visible=true;
      new ResizeObserver(()=>fitObject(obj)).observe(canvas);
      new IntersectionObserver(([item])=>{obj.visible=item.isIntersecting;obj.dirty=true;}).observe(canvas);
      fitObject(obj);
      let moved=0;
      canvas.addEventListener("pointerdown",e=>{
        if(roomBusy||!e.isPrimary||e.button!==0)return;
        moved=0;obj.drag={x:e.clientX,y:e.clientY,id:e.pointerId};
        canvas.setPointerCapture(e.pointerId);
      });
      canvas.addEventListener("pointermove",e=>{
        const d=obj.drag;
        if(!d||e.pointerId!==d.id)return;
        const dx=e.clientX-d.x,dy=e.clientY-d.y;
        moved+=Math.abs(dx)+Math.abs(dy);
        obj.toYaw+=dx*.012;obj.toPitch=clamp(obj.toPitch+dy*.008,-1.44,1.44);
        d.x=e.clientX;d.y=e.clientY;
      });
      canvas.addEventListener("lostpointercapture",()=>{
        obj.drag=null;
        if(obj.reading){
          obj.toYaw=Math.round(obj.yaw/(2*Math.PI))*2*Math.PI;
          obj.toPitch=0;
        }
      });
      entry.addEventListener("click",e=>{
        if(e.target===canvas&&e.detail&&moved>6)return;
        switchRoom(obj,true);
      });
      entry.addEventListener("keydown",e=>{
        if(e.key==="ArrowLeft"||e.key==="ArrowRight"){
          e.preventDefault();obj.toYaw+=e.key==="ArrowRight" ? .37 : -.37;
        }
      });
      if(obj.key==="sound"){
        bindVerticalCodeMorph(entry,obj,()=>!!obj.drag,(on)=>{
          if(soundFxStatus){
            soundFxStatus.textContent=on?"CODE MATRIX · ON":"↑ CODE · OFF";
            soundFxStatus.classList.toggle("is-code-on",!!on);
          }
          obj.dirty=true;
        });
      }
      room.querySelector(".leave-room").addEventListener("click",()=>switchRoom(obj,false));
    }
    const signal=soundRoom.querySelector(".signal");
    for(let i=0;i<66;i++){
      const tick=document.createElement("i");
      tick.style.height=(3+Math.pow(Math.sin(i*.24),2)*Math.abs(Math.sin(i*8.5))*20)+"px";
      tick.style.animationDelay=-i*.057+"s";
      signal.append(tick);
    }
  }

  // A single pre-painted highlight travels across the frame. The room is
  // composited underneath before the sweep starts, including its covers.
  async function silverReveal(target, enter, reading=false){
    if(reducedMotion.matches)return;
    const ms=reading?490:760;
    const animations=[];
    const play=(node,keys)=>animations.push(node.animate(keys,{duration:ms,fill:"both"}));
    const travel=enter?1:-1;
    const pose=x=>"translate3d("+x*travel+"%,0,0)";
    bookPortal.classList.toggle("to-reader",reading);
    bookPortal.classList.add("is-active");
    try{
      play(bookPortal.firstElementChild,[
        {transform:pose(-86),easing:"cubic-bezier(.45,0,.17,1)"},
        {transform:pose(0),offset:.5,easing:"cubic-bezier(.64,0,.38,1)"},
        {transform:pose(86)}
      ]);
      play(bookPortal.lastElementChild,[
        {transform:pose(-170),opacity:0},
        {transform:pose(-50),opacity:1,offset:.28},
        {transform:pose(56),opacity:1,offset:.70},
        {transform:pose(170),opacity:0}
      ]);
      const a=enter?0:1;
      play(target,[{opacity:a},{opacity:a,offset:.4},{opacity:1-a,offset:.59},{opacity:1-a}]);
      if(!reading){
        const from={transform:"translate3d(0,24px,0) scale(.94)"};
        const to={transform:"translate3d(0,0,0) scale(1)"};
        play(bookRack,enter?[from,{...from,offset:.4,easing:"cubic-bezier(.12,.8,.23,1)"},to]:[to,from]);
      }
      await animations[0].finished;
    }finally{
      animations.forEach(animation=>animation.cancel());
      bookPortal.classList.remove("is-active","to-reader");
    }
  }

  // Warm the first shelf paint while the archive loads. Release the layers
  // once rasterized, and keep the hidden room out of focus and hit testing.
  function primeLibrary(){
    libraryRoom.inert=true;
    libraryRoom.classList.add("preparing");
    if(!reducedMotion.matches)bookPortal.classList.add("preparing");
    positionBook(selectedBook,false);
    updateFloatingBooks();
    setTimeout(()=>{
      libraryRoom.classList.remove("preparing");
      bookPortal.classList.remove("preparing");
    },3000);
  }

  async function showLibrary(obj,enter){
    const {entry,room}=obj;
    if(enter){
      homeView.inert=true;
      currentRoom=room;
      room.classList.remove("preparing");
      bookPortal.classList.remove("preparing");
      room.inert=false;
      room.hidden=false;
      document.documentElement.classList.add("in-collection");
      positionBook(selectedBook,false);
      updateFloatingBooks();
      const visibleImgs = Array.from(bookRack.querySelectorAll(".book-cover-card img")).slice(Math.max(0, selectedBook - 2), selectedBook + 5);
      const pendingDecodes = visibleImgs
        .filter((im) => !(im.complete && im.naturalWidth > 0))
        .map((im) => (im.decode ? im.decode().catch(() => {}) : new Promise((r) => { im.onload = im.onerror = r; })));
      if (pendingDecodes.length) {
        await Promise.race([
          Promise.allSettled(pendingDecodes),
          new Promise((r) => setTimeout(r, 220)),
        ]);
      }
    }else{
      bookDrag=null;
      clearTimeout(settleTimer);
      bookRack.classList.remove("is-dragging");
    }
    await silverReveal(room,enter);
    if(!enter){
      room.hidden=true;
      currentRoom=null;
      homeView.inert=false;
      document.documentElement.classList.remove("in-collection");
    }
    (enter?room.querySelector(".leave-room"):entry).focus({preventScroll:true});
  }

  function primeSound(){
    soundRoom.inert=true;
    soundRoom.classList.add("preparing");
    applyWheelResponsiveLayout();
    wheelPivot.style.transform=`translateZ(${wheelZPush}px) rotateX(${wheelRotX}deg) rotateY(${wheelRotY}deg)`;
    for(const img of wheelPivot.querySelectorAll("img"))img.decode?.().catch(()=>{});
    setTimeout(()=>{
      soundRoom.classList.remove("preparing");
    },3000);
  }

  async function switchRoom(obj,enter){
    if(roomBusy||readerOpenState||bookPortalBusy||transitionBusy)return;
    if(enter ? currentRoom!==null : currentRoom!==obj.room)return;
    roomBusy=true;
    const {room,entry,canvas}=obj;
    if(enter && room===libraryRoom && !bookRack.childElementCount){
      renderBookRack();
      primeLibrary();
    }
    if(enter && room===soundRoom){
      if(!wheelPivot.childElementCount){
        renderAlbumWheel();
        primeSound();
      }
    }
    const motion=!reducedMotion.matches;
    const blades=[];
    function sweep(close){
      return Promise.all(blades.map((el,i)=>{
        const folded="scaleY(.002)",open="scaleY(1.04)";
        if(!close)el.style.transformOrigin=i%2?"bottom":"top";
        return el.animate(close?[{transform:folded},{transform:open}]:[{transform:open},{transform:folded}],
          {duration:260,delay:Math.abs(i-16)*9+(i%3)*15,fill:"both",easing:"cubic-bezier(.53,.06,.21,1)"}).finished;
      }));
    }
    try{
      if(room===libraryRoom){
        await showLibrary(obj,enter);
        return;
      }
      if(motion){
        wipe.className="room-transition sound-wipe";
        for(let i=0;i<33;i++){
          const blade=document.createElement("div");
          blade.style.transformOrigin=i%2?"top":"bottom";
          const amp=.09+.47*Math.abs(Math.sin(i*4.65)+.5*Math.sin(i*1.25));
          blade.style.setProperty("--amp",amp);
          blade.style.setProperty("--beat",(-.073*i)+"s");
          wipe.append(blade);blades.push(blade);
        }
        if(enter)canvas.animate([{transform:"none"},{transform:"scale(1.33) rotate(-10deg)"}],{duration:375,easing:"ease-in"});
        await sweep(true);
      }
      currentRoom=enter?room:null;
      document.documentElement.classList.toggle("in-collection",enter);
      homeView.inert=enter;
      room.classList.remove("preparing");
      room.inert=!enter;
      room.hidden=!enter;
      (enter?largeSound:smallSound).append(canvas);
      fitObject(obj);
      syncListeningMvStage(enter);
      if(!enter)wheelDragging=false;
      if(enter){
        obj.toYaw=-.32+Math.round((obj.yaw+.32)/(Math.PI*2))*Math.PI*2;obj.toPitch=.13;
        applyWheelResponsiveLayout();
        wheelHovering=false;
        if (shelfAudio.paused && !shelfAudio.currentTime && activeShelfTrackId === "al-modusvivendi") {
          const defaultAl = getShelfAlbums().find((x) => x.id === "al-modusvivendi");
          if (defaultAl) playShelfAlbum(defaultAl);
        }
      }
      if(enter&&motion){
        wheelViewport.animate([{opacity:.18,transform:"translateX(16%) scale(.74)"},{opacity:1,transform:"none"}],
          {duration:850,easing:"cubic-bezier(.16,1,.3,1)"});
        canvas.animate([{transform:"scale(1.38) rotate(11deg)"},{transform:"none"}],{duration:950,easing:"cubic-bezier(.16,1,.3,1)"});
      }
      (enter?room.querySelector(".leave-room"):entry).focus({preventScroll:true});
      if(motion)await sweep(false);
    }finally{
      wipe.replaceChildren();roomBusy=false;
    }
  }

  let lilyOpenState=false, transitionBusy=false, spotlightIdx=0;
  let lilyTargetYaw=.04, lilyYaw=.04, lilyPitch=.79, lilyTargetPitch=.79;
  let lilyTargetDist=6.2, lilyCamDist=6.2, lilyHighlightAlbum=null;
  let flowerIsInside=false, lilyHoverTileIdx=-1, lilyLastMVP, bloomStart=-Infinity;
  let cameraMesh, lilyMesh, anchor=null, cameraVisible=true;
  let camYaw=.265, camPitch=.23, camRoll=.112, yawGoal=camYaw, pitchGoal=camPitch;
  const camCodeState={codeTarget:0,codeReveal:0};
  let waveX=0, pointerOver=false;
  const wrap=document.getElementById("asciiCanvasWrap");
  const smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t);};
  const orbit=(yaw,pitch)=>mat4Mul(mat4RotX(pitch),mat4RotY(yaw));
  const frameFit=(canvas,w,h,limit,minRatio=1)=>{
    const maxDpr=window.innerWidth<=768?1.5:2;
    const d=Math.min(Math.max(devicePixelRatio||1,minRatio),maxDpr,Math.sqrt(limit/Math.max(1,w*h)));
    const width=Math.max(1,Math.round(w*d)),height=Math.max(1,Math.round(h*d));
    if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height;}
  };

  function syncCamCodeHud(on) {
    if (!camFxToggleBtn) return;
    camFxToggleBtn.textContent = on ? "CODE WAVE · ON" : "CODE WAVE · OFF";
    camFxToggleBtn.setAttribute("aria-pressed", String(!!on));
  }

  // Bound the projected silhouette, including the free loop of the wrist cord.
  // Sample the static vertex buffer with a small margin for the idle motion.
  function primaDistance(rot, aspect, x, y) {
    const {vertices, scale}=cameraMesh;
    const halfHeight=Math.tan(.27);
    let distance=Math.max(226,285/aspect);
    for(let i=0;i<vertices.length;i+=9*11){
      const a=vertices[i]/scale, b=vertices[i+1]/scale, c=vertices[i+2]/scale;
      const dx=rot[0]*a+rot[4]*b+rot[8]*c-x;
      const dy=rot[1]*a+rot[5]*b+rot[9]*c-y;
      const z=rot[2]*a+rot[6]*b+rot[10]*c;
      distance=Math.max(distance,z+Math.max(Math.abs(dx)/(.93*aspect),(Math.abs(dy)+1.2)/.825)/halfHeight);
    }
    return distance;
  }

  function drawCamera(t, dt = 0.016) {
    if(!cameraMesh)return;
    const idle=reducedMotion.matches?0:1;
    const rot=mat4Mul(mat4RotZ(camRoll+.01*idle*Math.sin(t*.72)),orbit(camYaw+.038*idle*Math.sin(t*.76),camPitch));
    const w=camera3dCanvas.width,h=camera3dCanvas.height;
    const step=1-Math.exp(-dt*4.8);
    camCodeState.codeReveal+=(camCodeState.codeTarget-camCodeState.codeReveal)*step;
    if(Math.abs(camCodeState.codeTarget-camCodeState.codeReveal)<.002)camCodeState.codeReveal=camCodeState.codeTarget;
    const cellPx=clamp(w/52,9,19);
    const x=-3.5*rot[0], y=-4*rot[5];
    const distance=primaDistance(rot,w/h,x,y);
    const m=cameraMesh.draw(rot,[x,y-1.2*idle*Math.sin(t*1.22),distance],.54,1,[0,t,cellPx,0],[camCodeState.codeReveal,t,cellPx,h]);
    anchor=rot[10]>.1?projectMat4Point([5.4,-3.4,16.94],m,1,1):null;
  }

  function drawFlower() {}

  // Project the exported mesh for picking. Cache shared vertices for each
  // pointer sample and interpolate UVs with perspective correction.
  function hitTestLilyTiles(x,y) {
    if(!lilyLastMVP||performance.now()-bloomStart<930)return null;
    const {vertices:v,scale}=lilyMesh;
    let best=null,depth=Infinity;
    const m=lilyLastMVP;
    function project(i) {
      const a=v[i]/scale,b=v[i+1]/scale,c=v[i+2]/scale;
      const p=projectMat4Point([a,b,c],m,innerWidth,innerHeight);
      if(p){p.u=v[i+12]/32767;p.v=v[i+13]/32767;}
      return p;
    }
    function check(a,b,c,k) {
      if(!a||!b||!c)return;
      const area=(b.y-c.y)*(a.x-c.x)+(c.x-b.x)*(a.y-c.y);
      if(Math.abs(area)<.0001)return;
      let s=((b.y-c.y)*(x-c.x)+(c.x-b.x)*(y-c.y))/area;
      let t=((c.y-a.y)*(x-c.x)+(a.x-c.x)*(y-c.y))/area;
      let h=1-s-t;
      if(s<0||t<0||h<0)return;
      s/=a.w;t/=b.w;h/=c.w;
      const z=1/(s+t+h);
      if(z>=depth)return;
      depth=z;best=null;
      const u=(s*a.u+t*b.u+h*c.u)*z,w=(s*a.v+t*b.v+h*c.v)*z;
      if(u>=.04&&u<=.96&&Math.abs(w)<.92){
        best={flatIdx:k,pIdx:k};
      }
    }
    // Blender grid is 81 by 33. A two-edge stride keeps pointer work bounded.
    for(let k=0;k<6;k++){
      let last;
      for(let i=0;i<=80;i+=2){
        const row=[];
        for(let j=0;j<=32;j+=2){
          const p=project(((k*81+i)*33+j)*15);
          row.push(p);
          if(!last||!j)continue;
          const a=last[j/2-1],b=last[j/2],c=row[j/2-1];
          if(a&&b&&c&&p&&(x<Math.min(a.x,b.x,c.x,p.x)||x>Math.max(a.x,b.x,c.x,p.x)||y<Math.min(a.y,b.y,c.y,p.y)||y>Math.max(a.y,b.y,c.y,p.y)))continue;
          check(a,b,p,k);check(a,p,c,k);
        }
        last=row;
      }
    }
    return best;
  }

  let pendingPick=null,drag=null;
  function bindOrbit(el,isFlower) {
    el.addEventListener("pointerdown",e=>{
      if(!e.isPrimary||e.button!==0||transitionBusy||e.target.closest("button"))return;
      drag={id:e.pointerId,x:e.clientX,y:e.clientY,total:0};
      el.setPointerCapture(e.pointerId);
      el.classList.add("is-dragging");
    });
    el.addEventListener("pointermove",e=>{
      if(!e.isPrimary)return;
      if(!drag){
        if(isFlower)pendingPick=[e.clientX,e.clientY];
        else waveX=e.offsetX/el.clientWidth;
        return;
      }
      if(drag.id!==e.pointerId)return;
      const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
      drag.total+=Math.abs(dx)+Math.abs(dy);
      drag.x=e.clientX;drag.y=e.clientY;
      if(isFlower){
        lilyTargetYaw+=dx*.008;
        lilyTargetPitch=clamp(lilyTargetPitch+dy*.005,-.28,1.54);
        lilyHoverTileIdx=-1;
      }else{
        yawGoal+=dx*.011;
        pitchGoal=clamp(pitchGoal+dy*.009,-1.38,1.38);
      }
    });
    el.addEventListener("lostpointercapture",()=>{drag=null;el.classList.remove("is-dragging");});
    el.addEventListener("pointerup",e=>{
      if(!drag||e.pointerId!==drag.id)return;
      const tap=drag.total<7;
      drag=null;
      if(!tap)return;
      if(!isFlower)return triggerCameraToFlowerTransition();
      const hit=hitTestLilyTiles(e.clientX,e.clientY);
      if(hit)openFlowerSpotlight(hit.flatIdx);
    });
  }

  function setInside(){}

  // Rasterise the engraved scale once. Animating a large SVG text path
  // otherwise incurs a new raster pass at each composited scale.
  function prepareDial(){
    const c=document.getElementById("irisRingWrap").getContext("2d");
    const tau=2*Math.PI;
    c.translate(640,640);
    c.scale(3.2,3.2);
    for(let i=0;i<8;i++){
      c.rotate(tau/8);
      const blade=c.createLinearGradient(0,-114,95,-96);
      blade.addColorStop(0,"rgba(18,24,42,.15)");
      blade.addColorStop(1,"rgba(30,91,255,.03)");
      c.fillStyle=blade;
      c.beginPath();
      c.moveTo(0,0);
      c.arc(0,0,150,-tau/4,-tau/8);
      c.closePath();
      c.fill();
    }
    c.strokeStyle="rgba(18,22,34,.68)";
    c.lineWidth=.45;
    for(const r of [151,189]){
      c.beginPath();c.arc(0,0,r,0,tau);c.stroke();
    }
    c.fillStyle="rgba(16,20,32,.78)";
    for(let i=0;i<180;i++){
      const major=i%15===0;
      c.fillRect(-.34,major?-199:-185,major?1:.68,major?17:6);
      c.rotate(tau/180);
    }
    const text="CANON PRIMA MINI   •   32mm  1:3.5   /   35MM   •   PHOTO ARCHIVE   /   01 JAPAN   •   02 JEJU   •   03 KOREA   •   04 FILM   /   ";
    c.font="7.5px monospace";c.textAlign="center";
    for(const char of text){c.fillText(char,0,-166);c.rotate(tau/text.length);}
  }

  function initAsciiFilmCamera(){
    prepareDial();
    flowerView.inert=true;
    flowerView.classList.add("is-primed");
    loadModelScript("prima-camera.js?v=1").then(ok=>{
      if(ok)cameraMesh=mountMesh(camera3dCanvas,window.archiveMeshes?.camera,cameraFragment);
      if(cameraMesh){
        cameraMesh.texture(makePrintSheet());
        wrap.classList.remove("no-model");
      }else camFxToggleBtn.hidden=true;
    });
    const resize=()=>{
      frameFit(camera3dCanvas,wrap.clientWidth,wrap.clientHeight,1150000);
      if(filmBagRenderer) filmBagRenderer.resize();
      if(lilyOpenState) scheduleExhibitionLines();
    };
    resize();
    new ResizeObserver(resize).observe(wrap);
    window.addEventListener("resize",resize);
    new IntersectionObserver(([entry])=>{cameraVisible=entry.isIntersecting;}).observe(wrap);
    bindOrbit(wrap,false);
    wrap.addEventListener("pointerenter",()=>{pointerOver=true;});
    wrap.addEventListener("pointerleave",()=>{pointerOver=false;});
    bindVerticalCodeMorph(document.getElementById("asciiCameraTrigger") || wrap, camCodeState, () => !!drag, syncCamCodeHud);
    camFxToggleBtn.addEventListener("click",()=>{
      camCodeState.codeTarget=camCodeState.codeTarget?0:1;
      syncCamCodeHud(camCodeState.codeTarget);
    });
    camEnterLilyBtn.addEventListener("click",triggerCameraToFlowerTransition);
    wrap.addEventListener("keydown",e=>{
      if(e.key==="Enter"||e.key===" "){e.preventDefault();triggerCameraToFlowerTransition();}
      if(e.key==="ArrowRight"||e.key==="ArrowLeft")yawGoal+=e.key==="ArrowRight" ? .32 : -.32;
    });
    let prev=performance.now();
    function render(ts){
      requestAnimationFrame(render);
      if(document.hidden||!detailView.hidden||readerOpenState){prev=ts;return;}
      const dt=clamp((ts-prev)*.001,0,.07);
      prev=ts;
      drawObjects(ts,dt);
      if(lilyOpenState&&flowerSpotlight.hidden){
        if(filmBagRenderer) filmBagRenderer.draw(ts,dt);
      }else if(!currentRoom&&!lilyOpenState&&!homeView.hidden&&cameraVisible){
        const ease=1-Math.exp(-dt*17);
        camYaw+=(yawGoal-camYaw)*ease;
        camPitch+=(pitchGoal-camPitch)*ease;
        drawCamera(ts*.001,dt);
      }
    }
    requestAnimationFrame(render);
  }

  function setFlowerOpen(open,instant=false){
    lilyOpenState=open;
    if(open && !galleryBuilt)buildFlowerGallery();
    homeView.inert=open;
    flowerView.inert=!open;
    flowerView.classList.remove("is-primed");
    document.documentElement.classList.toggle("viewing-lily",open);
    flowerView.setAttribute("aria-hidden",String(!open));
    flowerView.classList.toggle("is-open",open);
    flowerView.classList.toggle("is-closing",!open&&!instant);
    if(open){
      setExhibitionActive(-1);
      applyBeijingAtlasTheme();
      if(filmBagRenderer){
        filmBagRenderer.resize();
        filmBagRenderer.draw(performance.now(),0.016);
      }
      scheduleAtlasLeaderLines();
      scheduleExhibitionLines();
      if (window.matchMedia("(max-width: 768px)").matches) {
        const ams = document.getElementById("atlasMapStage");
        if (ams) {
          requestAnimationFrame(() => {
            if (ams.scrollWidth > ams.clientWidth) {
              ams.scrollLeft = Math.round((ams.scrollWidth - ams.clientWidth) * 0.08);
            }
          });
        }
      }
      setTimeout(()=>{scheduleAtlasLeaderLines();scheduleExhibitionLines();},120);
      setTimeout(()=>{scheduleAtlasLeaderLines();scheduleExhibitionLines();},420);
    }else if(!instant){
      setTimeout(()=>flowerView.classList.remove("is-closing"),360);
      wrap.focus({preventScroll:true});
    }
  }

  // The blue exposure travels from the actual lens to screen centre. Only
  // one circular mask reveals the gallery inside the engraved dial.
  let archiveScrollY=0;
  async function triggerCameraToFlowerTransition(){
    if(transitionBusy||lilyOpenState)return;
    transitionBusy=true;
    archiveScrollY=window.scrollY;
    if(document.activeElement instanceof HTMLElement)document.activeElement.blur();
    const rect=wrap.getBoundingClientRect();
    const x=rect.left+rect.width*(anchor?.x??.5)-innerWidth/2;
    const y=rect.top+rect.height*(anchor?.y??.5)-innerHeight/2;
    const radius=Math.hypot(innerWidth,innerHeight)*.53;
    setInside(false);
    lilyYaw=lilyTargetYaw=.04;
    lilyPitch=lilyTargetPitch=.79;
    lilyCamDist=lilyTargetDist=6.2;
    lilyHighlightAlbum=null;
    lilyHoverTileIdx=-1;
    pendingPick=null;
    flowerSpotlight.hidden=true;
    detailView.hidden=true;
    setFlowerReadout(0);
    const instant=reducedMotion.matches;
    const animations=[];
    function play(el,keyframes,duration,easing="linear"){
      const a=el.animate(keyframes,{duration,easing,fill:"both"});
      animations.push(a);
      return a.finished;
    }
    try{
      bloomStart=instant?-Infinity:performance.now()+345;
      setFlowerOpen(true);
      if(!instant){
        irisPortal.classList.add("is-active");
        const disk=document.getElementById("irisFlash");
        const dial=document.getElementById("irisRingWrap");
        const motion=(a,s,r)=>`translate3d(${x*a}px,${y*a}px,0) scale(${s}) rotate(${r}deg)`;
        play(wrap,[{transform:"scale(1)"},{transform:"scale(1.32)"}],410,"cubic-bezier(.52,0,.85,.4)");
        play(dial,[
          {transform:motion(1,.01,-90),opacity:0},
          {transform:motion(0,.55,-30),opacity:1,offset:.34},
          {transform:motion(0,.74,-8),opacity:1,offset:.54},
          {transform:motion(0,1.04,10),opacity:1,offset:.71},
          {transform:motion(0,radius/(innerHeight*.32),43),opacity:0}
        ],1200);
        play(disk,[{transform:motion(1,.012,0)},{transform:motion(0,radius/128,0)}],398,"cubic-bezier(.58,.02,.22,1)");
        const ring=Math.min(innerWidth,innerHeight);
        await play(flowerView,[
          {clipPath:"circle(0px at 50% 50%)"},
          {clipPath:"circle(0px at 50% 50%)",offset:.33,easing:"ease-out"},
          {clipPath:`circle(${ring*.25}px at 50% 50%)`,offset:.54},
          {clipPath:`circle(${ring*.36}px at 50% 50%)`,offset:.71,easing:"cubic-bezier(.52,0,.55,1)"},
          {clipPath:`circle(${radius}px at 50% 50%)`}
        ],1200);
      }
      flowerBackHomeBtn.focus({preventScroll:true});
    }finally{
      animations.forEach(a=>a.cancel());
      irisPortal.classList.remove("is-active");
      transitionBusy=false;
    }
  }
  flowerBackHomeBtn.addEventListener("click",()=>{
    if(transitionBusy)return;
    flowerSpotlight.hidden=true;
    homeView.hidden=false;
    setFlowerOpen(false,reducedMotion.matches);
    window.scrollTo({top:archiveScrollY,behavior:"instant"});
  });

  // 7C. Editorial Chapter Index Spread Overlay (Center: User Collage | Left & Right: Sub-Album Chapters + SVG Precision Index Lines)
  const EXHIBITION_SPOTLIGHTS = [
    {
      num: "01",
      albumId: "japan",
      title: "JAPAN",
      meta: "2025.07 · OSAKA · KYOTO · FUJI · KAMAKURA · TOKYO",
      plateSrc: "assets/collages/japan-collage.jpg",
      landscape: true,
      anchors: [
        { subId: "osaka",       side: "left",  ax: 0.16, ay: 0.36 },
        { subId: "kyoto-nara",  side: "left",  ax: 0.35, ay: 0.25 },
        { subId: "fuji",        side: "left",  ax: 0.45, ay: 0.62 },
        { subId: "kamakura",    side: "right", ax: 0.74, ay: 0.21 },
        { subId: "tokyo",       side: "right", ax: 0.71, ay: 0.62 },
        { subId: "food-life",   side: "right", ax: 0.56, ay: 0.84 },
      ],
    },
    {
      num: "02",
      albumId: "jeju",
      title: "JEJU ISLAND",
      meta: "2026.04 · RAINY JEJU · AEWOL · HYEOPJAE · SINCHANG · SAKURA · CCD",
      plateSrc: "assets/collages/jeju-collage.jpg",
      landscape: false,
      anchors: [
        { subId: "rainy-arrival", side: "left",  ax: 0.34, ay: 0.45 },
        { subId: "aewol",         side: "left",  ax: 0.28, ay: 0.63 },
        { subId: "hyeopjae",      side: "left",  ax: 0.24, ay: 0.85 },
        { subId: "sakura",        side: "right", ax: 0.70, ay: 0.22 },
        { subId: "sinchang",      side: "right", ax: 0.66, ay: 0.55 },
        { subId: "ccd-gwakji",    side: "right", ax: 0.82, ay: 0.81 },
      ],
    },
    {
      num: "03",
      albumId: "korea",
      title: "KOREA",
      meta: "2026.10 · THE WEEKND GOYANG LIVE · SEOUL · BUSAN",
      plateSrc: "assets/collages/korea-collage.jpg",
      landscape: false,
      anchors: [
        { subId: "concert", side: "left",  ax: 0.44, ay: 0.57 },
        { subId: "seoul",   side: "left",  ax: 0.21, ay: 0.82 },
        { subId: "busan",   side: "right", ax: 0.67, ay: 0.22 },
      ],
    },
    {
      num: "00",
      albumId: "urumqi",
      title: "URUMQI · HIGH SCHOOL",
      meta: "ORIGIN · 43.8256°N 87.6168°E · SONY CCD CONTACT SHEET · 6 CHAPTERS",
      plateSrc: "assets/collages/urumqi-contact-sheet.jpg",
      landscape: true,
      anchors: [
        { subId: "snow-winter",      side: "left",  ax: 0.19, ay: 0.28 },
        { subId: "classroom-desk",   side: "left",  ax: 0.50, ay: 0.28 },
        { subId: "sunset-dusk",      side: "left",  ax: 0.19, ay: 0.72 },
        { subId: "campus-courtyard", side: "right", ax: 0.81, ay: 0.28 },
        { subId: "night-moon",       side: "right", ax: 0.50, ay: 0.72 },
      ],
    },
  ];

  let activeSpotlightEntries = [];
  let spotlightLeaderRaf = 0;

  function openAlbumToChapter(albumId, subId) {
    const albIdx = ALBUMS.findIndex((a) => a.id === albumId);
    if (albIdx < 0) return;
    flowerSpotlight.hidden = true;
    openAlbumDetail(albIdx, subId || null);
  }

  function setSpotlightActiveLink(linkIdx) {
    if (!spotlightIndexStage) return;
    const hasLink = linkIdx >= 0;
    spotlightIndexStage.classList.toggle("has-active-link", hasLink);
    activeSpotlightEntries.forEach((entry, i) => {
      const on = i === linkIdx;
      if (entry.card) entry.card.classList.toggle("is-linked", on);
      if (entry.dot) entry.dot.classList.toggle("is-linked", on);
      if (entry.svgGroup) entry.svgGroup.classList.toggle("is-linked", on);
    });
  }

  function drawSpotlightLeaderLines() {
    if (!spotlightLeaderSvg || !spotlightIndexStage || !spotlightMainImg || flowerSpotlight.hidden) return;
    const stageRect = spotlightIndexStage.getBoundingClientRect();
    const imgRect = spotlightMainImg.getBoundingClientRect();
    if (stageRect.width < 10 || imgRect.width < 10 || window.innerWidth <= 980) {
      spotlightLeaderSvg.innerHTML = "";
      return;
    }

    const ns = "http://www.w3.org/2000/svg";
    spotlightLeaderSvg.setAttribute("viewBox", `0 0 ${stageRect.width.toFixed(1)} ${stageRect.height.toFixed(1)}`);
    spotlightLeaderSvg.innerHTML = "";

    const plateLeft = imgRect.left - stageRect.left;
    const plateRight = imgRect.right - stageRect.left;
    const plateTop = imgRect.top - stageRect.top;

    let leftRank = 0;
    let rightRank = 0;

    activeSpotlightEntries.forEach((entry) => {
      if (!entry.card) return;
      const cardRect = entry.card.getBoundingClientRect();
      if (cardRect.width < 4) return;

      const ax = plateLeft + entry.srcData.ax * imgRect.width;
      const ay = plateTop + entry.srcData.ay * imgRect.height;

      const isLeft = entry.srcData.side === "left";
      const tx = isLeft ? (cardRect.right - stageRect.left) : (cardRect.left - stageRect.left);
      const ty = (cardRect.top + cardRect.height * 0.5) - stageRect.top;

      const gutter = isLeft ? (plateLeft - tx) : (tx - plateRight);
      const rank = isLeft ? leftRank++ : rightRank++;
      const frac = 0.28 + rank * 0.22;
      const busX = isLeft
        ? (plateLeft - clamp(gutter * frac, 18, Math.max(22, gutter - 14)))
        : (plateRight + clamp(gutter * frac, 18, Math.max(22, gutter - 14)));

      const dy = ty - ay;
      const chamfer = Math.min(12, Math.abs(dy) * 0.4, Math.abs(busX - ax) * 0.4, Math.abs(tx - busX) * 0.4);
      const sgnY = dy >= 0 ? 1 : -1;
      const sgnX = isLeft ? -1 : 1;

      let d;
      if (Math.abs(dy) < 4) {
        d = `M ${ax.toFixed(1)} ${ay.toFixed(1)} L ${tx.toFixed(1)} ${ty.toFixed(1)}`;
      } else {
        const x1 = busX - sgnX * chamfer;
        const y1 = ay + sgnY * chamfer;
        const y2 = ty - sgnY * chamfer;
        const x2 = busX + sgnX * chamfer;
        d = `M ${ax.toFixed(1)} ${ay.toFixed(1)} L ${x1.toFixed(1)} ${ay.toFixed(1)} L ${busX.toFixed(1)} ${y1.toFixed(1)} L ${busX.toFixed(1)} ${y2.toFixed(1)} L ${x2.toFixed(1)} ${ty.toFixed(1)} L ${tx.toFixed(1)} ${ty.toFixed(1)}`;
      }

      const g = document.createElementNS(ns, "g");
      g.setAttribute("class", "leader-group");

      const halo = document.createElementNS(ns, "path");
      halo.setAttribute("class", "leader-halo");
      halo.setAttribute("d", d);

      const line = document.createElementNS(ns, "path");
      line.setAttribute("class", "leader-path");
      line.setAttribute("d", d);

      const ring = document.createElementNS(ns, "circle");
      ring.setAttribute("class", "leader-dot-ring");
      ring.setAttribute("cx", ax.toFixed(1));
      ring.setAttribute("cy", ay.toFixed(1));
      ring.setAttribute("r", "6.5");

      const core = document.createElementNS(ns, "circle");
      core.setAttribute("class", "leader-dot-core");
      core.setAttribute("cx", ax.toFixed(1));
      core.setAttribute("cy", ay.toFixed(1));
      core.setAttribute("r", "2.8");

      const cardDot = document.createElementNS(ns, "circle");
      cardDot.setAttribute("class", "leader-card-dot");
      cardDot.setAttribute("cx", tx.toFixed(1));
      cardDot.setAttribute("cy", ty.toFixed(1));
      cardDot.setAttribute("r", "2.6");

      g.appendChild(halo);
      g.appendChild(line);
      g.appendChild(ring);
      g.appendChild(core);
      g.appendChild(cardDot);
      spotlightLeaderSvg.appendChild(g);
      entry.svgGroup = g;
    });
  }

  function scheduleSpotlightLines() {
    cancelAnimationFrame(spotlightLeaderRaf);
    spotlightLeaderRaf = requestAnimationFrame(() => {
      drawSpotlightLeaderLines();
    });
  }

  if (spotlightMainImg) {
    spotlightMainImg.addEventListener("load", scheduleSpotlightLines);
  }
  if (spotlightPlateWrap) {
    spotlightPlateWrap.addEventListener("click", (e) => {
      if (e.target.closest(".spotlight-anchor-hit")) return;
      const spec = EXHIBITION_SPOTLIGHTS[spotlightIdx];
      if (spec) openAlbumToChapter(spec.albumId, null);
    });
  }
  if (typeof ResizeObserver !== "undefined" && spotlightIndexStage) {
    const spotlightRO = new ResizeObserver(() => scheduleSpotlightLines());
    spotlightRO.observe(spotlightIndexStage);
  }
  window.addEventListener("resize", scheduleSpotlightLines);

  function openFlowerSpotlight(idx) {
    const n = EXHIBITION_SPOTLIGHTS.length;
    if (!n) return;
    spotlightIdx = ((idx % n) + n) % n;
    const spec = EXHIBITION_SPOTLIGHTS[spotlightIdx];
    const album = ALBUMS.find((a) => a.id === spec.albumId);
    if (!album) return;

    const chapters = Array.isArray(album.subAlbums) ? album.subAlbums : [];
    const anchorMap = new Map((spec.anchors || []).map((a) => [a.subId, a]));

    const items = chapters.map((sub, i) => {
      const a = anchorMap.get(sub.id) || {
        side: i < Math.ceil(chapters.length / 2) ? "left" : "right",
        ax: i < Math.ceil(chapters.length / 2) ? 0.28 : 0.72,
        ay: 0.24 + (i % 3) * 0.26,
      };
      return {
        subId: sub.id,
        src: sub.cover,
        ax: a.ax,
        ay: a.ay,
        side: a.side,
        tag: `${String(i + 1).padStart(2, "0")} · ${sub.titleEn}`,
        label: sub.titleCn.split("·")[0].trim() || sub.titleCn,
        count: (sub.photos && sub.photos.length) || 0,
      };
    });

    spotlightCounter.textContent = `COLLECTION ${spec.num} / ${String(n).padStart(2, "0")}`;
    spotlightMainImg.src = cosUrl(spec.plateSrc);
    spotlightMainImg.alt = `${spec.title} 拼贴封面`;
    if (spotlightPlateWrap) {
      spotlightPlateWrap.classList.toggle("is-landscape", Boolean(spec.landscape));
    }
    spotlightKicker.textContent = `${spec.num} · ${album.titleEn}`;
    spotlightTitle.classList.remove("xerox-word");
    spotlightTitle.classList.add("stamp-word");
    spotlightTitle.textContent = spec.title;
    spotlightMetaLine.textContent = spec.meta;
    if (spotlightMetaSub) {
      spotlightMetaSub.textContent = `CHAPTER INDEX · ${items.length} SUB-ALBUMS · 点击两侧小相册直达详细相册`;
    }

    if (spotlightLeftCol) spotlightLeftCol.innerHTML = "";
    if (spotlightRightCol) spotlightRightCol.innerHTML = "";
    if (spotlightAnchors) spotlightAnchors.innerHTML = "";
    if (spotlightLeaderSvg) spotlightLeaderSvg.innerHTML = "";
    if (spotlightIndexStage) spotlightIndexStage.classList.remove("has-active-link");
    activeSpotlightEntries = [];

    // Sort left and right columns strictly top-to-bottom by ay so index leader lines NEVER cross!
    const leftItems = items.filter((s) => s.side === "left").sort((a, b) => a.ay - b.ay);
    const rightItems = items.filter((s) => s.side !== "left").sort((a, b) => a.ay - b.ay);
    if (spotlightLeftCol) spotlightLeftCol.classList.toggle("is-compact-flank", leftItems.length >= 3);
    if (spotlightRightCol) spotlightRightCol.classList.toggle("is-compact-flank", rightItems.length >= 3);

    const ordered = [...leftItems, ...rightItems];

    ordered.forEach((item, i) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "spotlight-source-card";
      card.style.setProperty("--src-ar", leftItems.length >= 3 ? "16 / 9" : "4 / 3");
      card.title = `点击进入小相册《${item.tag}》`;
      card.innerHTML = `
        <div class="spotlight-source-head">
          <span class="spotlight-source-tag">${escapeHtml(item.tag)}</span>
          <span class="spotlight-source-go">${item.count}P ↗</span>
        </div>
        <div class="spotlight-source-thumb">
          <img src="${item.src}" alt="${escapeHtml(item.label)}" loading="eager" />
        </div>
        <div class="spotlight-source-caption">
          <span>${escapeHtml(item.label)}</span>
          <span class="spotlight-source-hint">ENTER</span>
        </div>
      `;

      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "spotlight-anchor-hit";
      dot.style.left = `${(item.ax * 100).toFixed(2)}%`;
      dot.style.top = `${(item.ay * 100).toFixed(2)}%`;
      dot.title = `${item.tag}（点击直达该小相册）`;
      dot.setAttribute("aria-label", `${item.label} 小相册索引锚点`);

      const onEnter = () => setSpotlightActiveLink(i);
      const onLeave = () => setSpotlightActiveLink(-1);
      const onJump = () => openAlbumToChapter(spec.albumId, item.subId);

      card.addEventListener("mouseenter", onEnter);
      card.addEventListener("mouseleave", onLeave);
      card.addEventListener("focus", onEnter);
      card.addEventListener("blur", onLeave);
      card.addEventListener("click", onJump);

      dot.addEventListener("mouseenter", onEnter);
      dot.addEventListener("mouseleave", onLeave);
      dot.addEventListener("click", onJump);

      const thumbImg = card.querySelector("img");
      if (thumbImg) thumbImg.addEventListener("load", scheduleSpotlightLines);

      if (item.side === "left" && spotlightLeftCol) spotlightLeftCol.appendChild(card);
      else if (spotlightRightCol) spotlightRightCol.appendChild(card);
      if (spotlightAnchors) spotlightAnchors.appendChild(dot);

      activeSpotlightEntries.push({ srcData: item, card, dot, svgGroup: null });
    });

    flowerSpotlight.hidden = false;
    scheduleSpotlightLines();
    setTimeout(scheduleSpotlightLines, 90);
    setTimeout(scheduleSpotlightLines, 260);
  }

  spotlightBackBtn.addEventListener("click", () => {
    flowerSpotlight.hidden = true;
    scheduleExhibitionLines();
  });
  spotlightPrevBtn.addEventListener("click", () => openFlowerSpotlight(spotlightIdx - 1));
  spotlightNextBtn.addEventListener("click", () => openFlowerSpotlight(spotlightIdx + 1));
  spotlightOpenAlbumBtn.addEventListener("click", () => {
    const spec = EXHIBITION_SPOTLIGHTS[spotlightIdx];
    if (!spec) return;
    openAlbumToChapter(spec.albumId, null);
  });

  // ------------------------------------------------------------------------
  // 8. GLOBAL BGM & PERSISTENT CROSS-PAGE SOUNDTRACK ENGINE
  // ------------------------------------------------------------------------
  let masterVol = 0.78;
  let lastNonZeroVol = 0.78;
  let activeAlbumAudioMeta = null; // { src, title, artist, start, end }
  let displayedAlbumSoundtrack = null;
  let lastActiveAudioSource = "bgm"; // "bgm" | "album" | "shelf"

  function applyMasterVolume(v) {
    masterVol = clamp(Number(v), 0, 1);
    if (masterVol > 0.01) lastNonZeroVol = masterVol;
    bgmAudio.volume = clamp(masterVol * 0.64, 0, 1);
    albumAudio.volume = clamp(masterVol * 0.92, 0, 1);
    shelfAudio.volume = clamp(masterVol * 0.92, 0, 1);
    if (heroBgVideo && !heroBgVideo.muted) heroBgVideo.volume = clamp(masterVol * 0.94, 0, 1);
    const pct = Math.round(masterVol * 100);
    if (bgmVolumeSlider) {
      bgmVolumeSlider.value = String(pct);
      bgmVolumeSlider.style.setProperty("--vol-pct", `${pct}%`);
    }
    if (bgmVolumeVal) bgmVolumeVal.textContent = `${pct}%`;
    if (bgmMuteBtn) bgmMuteBtn.classList.toggle("is-muted", pct === 0);
  }
  applyMasterVolume(0.78);

  if (bgmVolumeSlider) {
    bgmVolumeSlider.addEventListener("input", () => {
      applyMasterVolume((Number(bgmVolumeSlider.value) || 0) / 100);
    });
  }
  if (bgmMuteBtn) {
    bgmMuteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      applyMasterVolume(masterVol > 0.01 ? 0 : (lastNonZeroVol || 0.78));
    });
  }

  function getActiveShelfTrackName() {
    const al = getShelfAlbums().find((x) => x.id === activeShelfTrackId);
    if (!al) return "专辑音乐";
    const tr = resolveActiveTrack(al);
    return (tr && (tr.title || tr.fullTitle)) || al.trackTitle || al.title;
  }

  function isLiveHeroActive() {
    const al = ALBUMS[activeAlbumIdx];
    return Boolean(!detailView.hidden && al && al.heroLiveMode && heroBgVideo && !heroBgVideo.hidden);
  }

  function getActiveLiveVideo(album) {
    if (!album || !Array.isArray(album.heroLiveVideos) || !album.heroLiveVideos.length) {
      return album && album.heroVideo ? { id: "live-default", title: album.heroLiveTitle || "Live", src: album.heroVideo, fallbackAccent: album.heroLiveAccent || "#FF3B4E" } : null;
    }
    const idx = clamp(activeLiveVideoIdxByAlbum[album.id] || 0, 0, album.heroLiveVideos.length - 1);
    return album.heroLiveVideos[idx];
  }

  function getGlobalAudioState() {
    if (isLiveHeroActive() && !heroBgVideo.paused && !heroBgVideo.muted) {
      const al = ALBUMS[activeAlbumIdx];
      const lv = getActiveLiveVideo(al);
      return { playing: true, source: "live", title: (lv && `${lv.title} (Live)`) || al.heroLiveTitle || "现场原声", isCustom: true };
    }
    if (!albumAudio.paused) {
      const name = (activeAlbumAudioMeta && activeAlbumAudioMeta.title) || albumTrackTitle.textContent || "相册配乐";
      return { playing: true, source: "album", title: name, isCustom: true };
    }
    if (!shelfAudio.paused) {
      return { playing: true, source: "shelf", title: getActiveShelfTrackName(), isCustom: true };
    }
    if (!bgmAudio.paused) {
      return { playing: true, source: "bgm", title: 'Mr. "Broken Heart"', isCustom: false };
    }
    if (isLiveHeroActive() && lastActiveAudioSource === "live") {
      const al = ALBUMS[activeAlbumIdx];
      const lv = getActiveLiveVideo(al);
      return { playing: false, source: "live", title: (lv && `${lv.title} (Live)`) || al.heroLiveTitle || "现场原声", isCustom: true };
    }
    if (lastActiveAudioSource === "album" && activeAlbumAudioMeta && albumAudio.currentTime > 0 && !albumAudio.ended) {
      return { playing: false, source: "album", title: activeAlbumAudioMeta.title, isCustom: true };
    }
    if (lastActiveAudioSource === "shelf" && shelfAudio.currentTime > 0 && !shelfAudio.ended) {
      return { playing: false, source: "shelf", title: getActiveShelfTrackName(), isCustom: true };
    }
    return { playing: false, source: "bgm", title: 'Mr. "Broken Heart"', isCustom: false };
  }

  function syncBgmUI() {
    const st = getGlobalAudioState();
    const shortTitle = st.title.length > 18 ? `${st.title.slice(0, 17)}…` : st.title;

    if (bgmConsole) {
      bgmConsole.classList.toggle("is-playing", st.playing);
      bgmConsole.classList.toggle("is-custom-track", st.isCustom);
    }
    if (bgmNowTrack) bgmNowTrack.textContent = st.title;
    if (bgmSourceTag) {
      bgmSourceTag.textContent = st.playing
        ? (st.source === "bgm" ? "BGM 播放中" : (st.source === "album" ? "相册配乐" : "专辑单曲"))
        : (st.isCustom ? "已暂停" : "BGM 已暂停");
    }

    audioToggleBtn.classList.toggle("is-playing", st.playing);
    audioToggleBtn.setAttribute("aria-pressed", String(st.playing));
    audioLabel.textContent = st.playing
      ? "暂停音乐"
      : (st.isCustom ? "继续播放" : '播放 Mr. "Broken Heart"');

    if (bgmBackTimelessBtn) bgmBackTimelessBtn.hidden = !st.isCustom;

    const topbarText = st.playing
      ? `暂停 · ${shortTitle}`
      : (st.isCustom ? `继续 · ${shortTitle}` : '播放 Mr. "Broken Heart"');

    detailAudioBtn.classList.toggle("is-playing", st.playing);
    detailAudioBtn.setAttribute("aria-pressed", String(st.playing));
    const isUrumqiDetailOpen = detailView && !detailView.hidden && ALBUMS[activeAlbumIdx] && ALBUMS[activeAlbumIdx].id === "urumqi";
    const urumqiPauseKeyMap = {
      "DtMF": "ui-pause-dtmf",
      "Texas": "ui-pause-texas",
      "The greatest": "ui-pause-the-greatest",
    };
    const urumqiResumeKeyMap = {
      "DtMF": "ui-resume-dtmf",
      "Texas": "ui-resume-texas",
      "The greatest": "ui-resume-the-greatest",
    };
    const urumqiAudioHwKey = isUrumqiDetailOpen
      ? (st.playing ? urumqiPauseKeyMap[shortTitle] : (st.isCustom ? urumqiResumeKeyMap[shortTitle] : ""))
      : "";
    if (urumqiAudioHwKey) {
      detailAudioLabel.innerHTML = makeHwInkHtml(urumqiAudioHwKey, topbarText, "hw-ink--pausedtmf");
    } else {
      detailAudioLabel.textContent = topbarText;
    }
    if (detailBackTimelessBtn) detailBackTimelessBtn.hidden = !st.isCustom;

    if (flowerAudioBtn && flowerAudioLabel) {
      flowerAudioBtn.classList.toggle("is-playing", st.playing);
      flowerAudioBtn.setAttribute("aria-pressed", String(st.playing));
      flowerAudioLabel.textContent = topbarText;
    }
    if (flowerBackTimelessBtn) flowerBackTimelessBtn.hidden = !st.isCustom;

    if (brAudioBtn && brAudioLabel) {
      brAudioBtn.classList.toggle("is-playing", st.playing);
      brAudioBtn.setAttribute("aria-pressed", String(st.playing));
      brAudioLabel.textContent = topbarText;
    }
    if (brBackTimelessBtn) brBackTimelessBtn.hidden = !st.isCustom;
    if (wrMusicToggleBtn) {
      wrMusicToggleBtn.classList.toggle("is-active", st.playing);
      wrMusicToggleBtn.setAttribute("aria-pressed", String(st.playing));
      wrMusicToggleBtn.title = topbarText;
    }
    if (wrMusicIco) wrMusicIco.textContent = st.playing ? "❚❚" : "▶";
    if (wrMusicLbl) wrMusicLbl.textContent = st.playing ? "暂停" : "播放";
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
    lastActiveAudioSource = "bgm";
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
    if (e.target && e.target.closest("#audioToggleBtn, #detailAudioBtn, #flowerAudioBtn, #brAudioBtn, #wrMusicToggleBtn, #bgmBackTimelessBtn, #detailBackTimelessBtn, #flowerBackTimelessBtn, #brBackTimelessBtn, #bgmMuteBtn, #bgmVolumeSlider, .wheel-card, #spPlayBtn, #albumPlayBtn, #modalPlayAlbumBtn")) {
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

  async function switchBackToTimeless() {
    userMutedBgm = false;
    bgmUnlocked = true;
    removeBgmUnlockListeners();
    activeAlbumAudioMeta = null;
    if (!shelfAudio.paused) pauseShelfTrack(false);
    if (!albumAudio.paused) pauseAlbumTrack(false);
    if (heroBgVideo && !heroBgVideo.muted) {
      heroBgVideo.muted = true;
      syncHeroLiveControlsUI();
    }
    lastActiveAudioSource = "bgm";
    try {
      await bgmAudio.play();
      syncBgmUI();
      showToast('已切回背景音乐 · Mr. "Broken Heart"');
    } catch {
      syncBgmUI();
    }
  }

  async function toggleBgm() {
    const st = getGlobalAudioState();
    if (st.playing) {
      if (st.source === "live" && heroBgVideo) {
        lastActiveAudioSource = "live";
        heroBgVideo.pause();
        syncHeroLiveControlsUI();
        showToast(`已暂停现场 · ${st.title}`);
      } else if (st.source === "album") {
        lastActiveAudioSource = "album";
        pauseAlbumTrack(false);
        showToast(`已暂停 · ${st.title}`);
      } else if (st.source === "shelf") {
        lastActiveAudioSource = "shelf";
        pauseShelfTrack(false);
        showToast(`已暂停 · ${st.title}`);
      } else {
        userMutedBgm = true;
        bgmAudio.pause();
        showToast('已暂停背景音乐 · Mr. "Broken Heart"');
      }
      syncBgmUI();
      return;
    }

    userMutedBgm = false;
    bgmUnlocked = true;
    removeBgmUnlockListeners();

    if (st.source === "live" && isLiveHeroActive()) {
      startHeroLivePlayback();
      return;
    }

    if (st.source === "album" && activeAlbumAudioMeta) {
      try {
        await albumAudio.play();
        syncAlbumPlayerUI();
        syncBgmUI();
        showToast(`继续播放 · ${activeAlbumAudioMeta.title}`);
      } catch {
        switchBackToTimeless();
      }
      return;
    }

    if (st.source === "shelf" && shelfAudio.getAttribute("src")) {
      try {
        await shelfAudio.play();
        syncShelfPlayerUI();
        syncBgmUI();
        showToast(`继续播放 · ${getActiveShelfTrackName()}`);
      } catch {
        switchBackToTimeless();
      }
      return;
    }

    lastActiveAudioSource = "bgm";
    try {
      await bgmAudio.play();
      syncBgmUI();
      showToast('背景音乐已开启 · Mr. "Broken Heart"');
    } catch {}
  }

  audioToggleBtn.addEventListener("click", (e) => { e.stopPropagation(); toggleBgm(); });
  detailAudioBtn.addEventListener("click", (e) => { e.stopPropagation(); toggleBgm(); });
  flowerAudioBtn.addEventListener("click", (e) => { e.stopPropagation(); toggleBgm(); });
  if (brAudioBtn) brAudioBtn.addEventListener("click", (e) => { e.stopPropagation(); toggleBgm(); });
  if (wrMusicToggleBtn) wrMusicToggleBtn.addEventListener("click", (e) => { e.stopPropagation(); toggleBgm(); });
  if (bgmBackTimelessBtn) bgmBackTimelessBtn.addEventListener("click", (e) => { e.stopPropagation(); switchBackToTimeless(); });
  if (detailBackTimelessBtn) detailBackTimelessBtn.addEventListener("click", (e) => { e.stopPropagation(); switchBackToTimeless(); });
  if (flowerBackTimelessBtn) flowerBackTimelessBtn.addEventListener("click", (e) => { e.stopPropagation(); switchBackToTimeless(); });
  if (brBackTimelessBtn) brBackTimelessBtn.addEventListener("click", (e) => { e.stopPropagation(); switchBackToTimeless(); });

  bgmAudio.addEventListener("play", syncBgmUI);
  bgmAudio.addEventListener("pause", syncBgmUI);
  shelfAudio.addEventListener("play", () => { lastActiveAudioSource = "shelf"; syncBgmUI(); });
  shelfAudio.addEventListener("pause", syncBgmUI);
  albumAudio.addEventListener("play", () => { lastActiveAudioSource = "album"; syncBgmUI(); });
  albumAudio.addEventListener("pause", syncBgmUI);

  function isDisplayedTrackActiveOnPlayer() {
    return Boolean(
      displayedAlbumSoundtrack &&
      activeAlbumAudioMeta &&
      activeAlbumAudioMeta.src === displayedAlbumSoundtrack.src
    );
  }

  let albumTrackIndexByAlbum = {};
  let activeLiveVideoIdxByAlbum = {};
  let activeAlbumTrackList = [];
  let activeAlbumLyrics = { mode: "none", synced: [], plain: [] };
  let heroColorTimer = 0;
  let stageGlowTimer = 0;
  let stageGlowRgb = [255, 69, 88];
  let heroSampleCanvas = null;
  let heroSampleCtx = null;
  let lastCarouselDir = 1;

  function stopHeroVideoColorSampler(pauseVideo = true) {
    if (heroColorTimer) {
      clearInterval(heroColorTimer);
      heroColorTimer = 0;
    }
    if (stageGlowTimer) {
      clearInterval(stageGlowTimer);
      stageGlowTimer = 0;
    }
    if (pauseVideo && heroBgVideo && !heroBgVideo.paused) {
      try { heroBgVideo.pause(); } catch {}
    }
  }

  function applyLiveStageNeonRgb(r, g, b) {
    if (!detailView) return;
    const ri = Math.round(clamp(r, 40, 255));
    const gi = Math.round(clamp(g, 40, 255));
    const bi = Math.round(clamp(b, 40, 255));
    const col = `rgb(${ri}, ${gi}, ${bi})`;
    detailView.style.setProperty("--blue-pen", col);
    detailView.style.setProperty("--stage-neon", col);
    detailView.style.setProperty("--stage-glow", `rgba(${ri}, ${gi}, ${bi}, 0.78)`);
    detailView.style.setProperty("--stage-glow-far", `rgba(${ri}, ${gi}, ${bi}, 0.36)`);
    detailView.style.setProperty("--stage-soft", `rgba(${ri}, ${gi}, ${bi}, 0.14)`);
    detailView.style.setProperty("--album-theme-soft", `rgba(${ri}, ${gi}, ${bi}, 0.12)`);
    detailView.style.setProperty("--album-theme-border", `rgba(${ri}, ${gi}, ${bi}, 0.68)`);
    detailView.style.setProperty("--album-theme-glow", `rgba(${ri}, ${gi}, ${bi}, 0.44)`);
    detailView.style.setProperty("--album-theme-glow-strong", `rgba(${ri}, ${gi}, ${bi}, 0.72)`);
    detailView.style.setProperty("--album-theme-cue-bg", `rgba(${ri}, ${gi}, ${bi}, 0.12)`);
  }

  function isMobileLiveClient() {
    return window.matchMedia("(max-width: 768px)").matches
      || /Android|iPhone|iPad|iPod|MicroMessenger|Mobile/i.test(navigator.userAgent || "");
  }

  let liveUseSameOriginFallback = false;
  function resolveLiveVideoSrc(vid, fallbackSrc) {
    if (liveUseSameOriginFallback && vid && vid.mobileSrc) return vid.mobileSrc;
    if (isMobileLiveClient() && vid && vid.mobileSrc) return cosUrl(vid.mobileSrc);
    if (USE_COS_MEDIA) return cosUrl((vid && vid.src) || fallbackSrc || "");
    return (vid && vid.src) || fallbackSrc || "";
  }

  function sampleStageCueFallback(vid, sec) {
    const cues = vid && Array.isArray(vid.stageCues) && vid.stageCues.length ? vid.stageCues : null;
    if (!cues) return;
    let prev = cues[0], next = cues[cues.length - 1];
    for (let i = 0; i < cues.length; i++) {
      if (cues[i][0] <= sec) {
        prev = cues[i];
        next = cues[Math.min(i + 1, cues.length - 1)];
      } else break;
    }
    const span = Math.max(1, next[0] - prev[0]);
    const frac = clamp((sec - prev[0]) / span, 0, 1);
    const parseHex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
    const a = parseHex(prev[1]);
    const b = parseHex(next[1]);
    const tr = a[0] + (b[0] - a[0]) * frac;
    const tg = a[1] + (b[1] - a[1]) * frac;
    const tb = a[2] + (b[2] - a[2]) * frac;
    stageGlowRgb[0] += (tr - stageGlowRgb[0]) * 0.16;
    stageGlowRgb[1] += (tg - stageGlowRgb[1]) * 0.16;
    stageGlowRgb[2] += (tb - stageGlowRgb[2]) * 0.16;
    applyLiveStageNeonRgb(stageGlowRgb[0], stageGlowRgb[1], stageGlowRgb[2]);
  }

  function sampleLiveStageGlowFromVideo() {
    if (!isLiveHeroActive() || heroBgVideo.readyState < 2) return;
    if (!heroSampleCanvas) {
      heroSampleCanvas = document.createElement("canvas");
      heroSampleCanvas.width = 32;
      heroSampleCanvas.height = 18;
      heroSampleCtx = heroSampleCanvas.getContext("2d", { willReadFrequently: true });
    }
    try {
      heroSampleCtx.drawImage(heroBgVideo, 0, 0, 32, 18);
      // Sample upper 76% (stage lights, lasers, fireworks, screen) — ignore dark crowd at bottom!
      const d = heroSampleCtx.getImageData(0, 0, 32, 14).data;
      let wr = 0, wg = 0, wb = 0, wSum = 0;
      for (let i = 0; i < d.length; i += 4) {
        const r = d[i], g = d[i + 1], b = d[i + 2];
        const maxC = Math.max(r, g, b);
        const minC = Math.min(r, g, b);
        if (maxC < 42) continue; // skip pitch-black night sky
        const sat = (maxC - minC) / (maxC + 1);
        const lum = maxC / 255;
        // Strongly prioritize vivid stage lighting / pyro / lasers over dim haze!
        const weight = Math.pow(sat, 1.55) * Math.pow(lum, 1.2) + 0.04 * lum;
        wr += r * weight;
        wg += g * weight;
        wb += b * weight;
        wSum += weight;
      }
      if (wSum > 0.02) {
        let tr = wr / wSum, tg = wg / wSum, tb = wb / wSum;
        // Boost into luminous concert-stage neon so small text sparkles vividly on pure black!
        const peak = Math.max(tr, tg, tb, 1);
        const lift = 255 / peak;
        tr *= lift; tg *= lift; tb *= lift;
        const mean = (tr + tg + tb) / 3;
        // Enhance saturation cleanly so colors pop like real DMX stage lighting
        tr = clamp(mean + (tr - mean) * 1.28, 72, 255);
        tg = clamp(mean + (tg - mean) * 1.28, 72, 255);
        tb = clamp(mean + (tb - mean) * 1.28, 72, 255);
        stageGlowRgb[0] += (tr - stageGlowRgb[0]) * 0.20;
        stageGlowRgb[1] += (tg - stageGlowRgb[1]) * 0.20;
        stageGlowRgb[2] += (tb - stageGlowRgb[2]) * 0.20;
        applyLiveStageNeonRgb(stageGlowRgb[0], stageGlowRgb[1], stageGlowRgb[2]);
      }
    } catch {
      const album = ALBUMS[activeAlbumIdx];
      const lv = getActiveLiveVideo(album);
      sampleStageCueFallback(lv, heroBgVideo.currentTime || 0);
    }
  }

  function startLiveStageGlowSampler(fallbackHex) {
    if (stageGlowTimer) clearInterval(stageGlowTimer);
    if (fallbackHex && /^#[0-9a-fA-F]{6}$/.test(fallbackHex)) {
      stageGlowRgb = [
        parseInt(fallbackHex.slice(1, 3), 16),
        parseInt(fallbackHex.slice(3, 5), 16),
        parseInt(fallbackHex.slice(5, 7), 16),
      ];
      applyLiveStageNeonRgb(...stageGlowRgb);
    }
    sampleLiveStageGlowFromVideo();
    stageGlowTimer = setInterval(()=>{
      if(!document.hidden && !heroBgVideo.paused)sampleLiveStageGlowFromVideo();
    }, 280);
  }

  function renderHeroLiveSwitcher(album) {
    if (!heroLiveSwitcher) return;
    const list = (album && album.heroLiveMode && Array.isArray(album.heroLiveVideos)) ? album.heroLiveVideos : [];
    if (!list.length) {
      heroLiveSwitcher.hidden = true;
      heroLiveSwitcher.innerHTML = "";
      return;
    }
    heroLiveSwitcher.hidden = false;
    heroLiveSwitcher.innerHTML = `<div class="hlv-heading">LIVE SETLIST · 切换高阳现场舞台</div>`;
    const curIdx = clamp(activeLiveVideoIdxByAlbum[album.id] || 0, 0, list.length - 1);
    list.forEach((vid, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "hlv-chip" + (i === curIdx ? " is-active" : "");
      btn.innerHTML = `
        <span class="hlv-chip-left">
          <span class="hlv-dot" aria-hidden="true"></span>
          <span class="hlv-num">${escapeHtml(vid.num || `0${i + 1}`)}</span>
          <span class="hlv-title">${escapeHtml(vid.title)}</span>
        </span>
        <span class="hlv-dur">${escapeHtml(vid.duration || "LIVE")}</span>
      `;
      btn.addEventListener("click", () => switchHeroLiveVideo(album, i));
      heroLiveSwitcher.appendChild(btn);
    });
  }

  function switchHeroLiveVideo(album, idx) {
    if (!album || !Array.isArray(album.heroLiveVideos) || !album.heroLiveVideos.length) return;
    const nextIdx = ((idx % album.heroLiveVideos.length) + album.heroLiveVideos.length) % album.heroLiveVideos.length;
    activeLiveVideoIdxByAlbum[album.id] = nextIdx;
    const vid = album.heroLiveVideos[nextIdx];
    renderHeroLiveSwitcher(album);
    if (heroBgVideo && vid) {
      if (vid.poster) heroBgVideo.poster = cosUrl(vid.poster);
      else heroBgVideo.removeAttribute("poster");
      const targetUrl = resolveLiveVideoSrc(vid, album.heroVideo);
      if (heroBgVideo.getAttribute("src") !== targetUrl) {
        if (USE_COS_MEDIA) heroBgVideo.crossOrigin = "anonymous";
        heroBgVideo.src = targetUrl;
      }
      startLiveStageGlowSampler(vid.fallbackAccent || "#FF3B4E");
      startHeroLivePlayback();
    }
  }

  function sampleRegionRgb(ctx, x, y, w, h) {
    const d = ctx.getImageData(x, y, w, h).data;
    let sr = 0, sg = 0, sb = 0, cnt = 0;
    for (let i = 0; i < d.length; i += 4) {
      sr += d[i]; sg += d[i + 1]; sb += d[i + 2]; cnt++;
    }
    if (!cnt) return { r: 120, g: 120, b: 120, lum: 120, warmth: 0 };
    const r = sr / cnt, g = sg / cnt, b = sb / cnt;
    return { r, g, b, lum: 0.299 * r + 0.587 * g + 0.114 * b, warmth: (r - b) / 255 };
  }

  function applyDetailTrackTheme(accentHex) {
    if (!detailView) return;
    lastDetailAccentHex = (accentHex && /^#[0-9a-fA-F]{6}$/.test(accentHex.trim())) ? accentHex.trim() : "#1E5BFF";
    applyDetailAccentForAmbientMode();
  }

  let ambientCanvasRgb = null;
  let ambientCanvasDark = false;
  let lastDetailAccentHex = "#1E5BFF";

  function applyDetailAccentForAmbientMode() {
    if (!detailView || detailView.classList.contains("is-korea-dark")) return;
    const rawHex = lastDetailAccentHex || "#1E5BFF";
    const effHex = ambientCanvasDark ? brightenAccentForDarkBackdrop(rawHex) : rawHex;
    const hex = (effHex && /^#[0-9a-fA-F]{6}$/.test(effHex.trim())) ? effHex.trim() : null;
    let r = 30, g = 91, b = 255;
    if (hex) {
      r = parseInt(hex.slice(1, 3), 16);
      g = parseInt(hex.slice(3, 5), 16);
      b = parseInt(hex.slice(5, 7), 16);
    } else {
      const m = String(effHex || "").match(/(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
      if (m) { r = Number(m[1]); g = Number(m[2]); b = Number(m[3]); }
    }
    const col = hex || `rgb(${r}, ${g}, ${b})`;
    detailView.style.setProperty("--blue-pen", col);
    detailView.style.setProperty("--album-theme-soft", `rgba(${r}, ${g}, ${b}, ${ambientCanvasDark ? 0.16 : 0.08})`);
    detailView.style.setProperty("--album-theme-border", `rgba(${r}, ${g}, ${b}, ${ambientCanvasDark ? 0.62 : 0.46})`);
    detailView.style.setProperty("--album-theme-glow", `rgba(${r}, ${g}, ${b}, ${ambientCanvasDark ? 0.34 : 0.24})`);
    detailView.style.setProperty("--album-theme-glow-strong", `rgba(${r}, ${g}, ${b}, ${ambientCanvasDark ? 0.52 : 0.38})`);
    detailView.style.setProperty("--album-theme-cue-bg", `rgba(${r}, ${g}, ${b}, ${ambientCanvasDark ? 0.14 : 0.05})`);
  }

  function sampleHeroTimelineRgb(albumId, timeSec = 0) {
    const bank = window.HERO_COLOR_TIMELINES;
    const entry = bank && albumId ? bank[albumId] : null;
    if (!entry || !Array.isArray(entry.frames) || !entry.frames.length) return null;
    const frames = entry.frames;
    if (frames.length === 1) return { r: frames[0][0], g: frames[0][1], b: frames[0][2] };
    const fps = entry.fps || 2;
    const fIdx = ((Math.max(0, timeSec) * fps) % frames.length);
    const i0 = Math.floor(fIdx) % frames.length;
    const i1 = (i0 + 1) % frames.length;
    const t = fIdx - Math.floor(fIdx);
    const a = frames[i0], b = frames[i1];
    return {
      r: a[0] + (b[0] - a[0]) * t,
      g: a[1] + (b[1] - a[1]) * t,
      b: a[2] + (b[2] - a[2]) * t,
    };
  }

  function clearAmbientHeroCanvas() {
    ambientCanvasRgb = null;
    ambientCanvasDark = false;
    if (detailView) {
      detailView.classList.remove("is-ambient-hero", "is-dark-ambient");
      detailView.style.removeProperty("--album-canvas-bg");
      detailView.style.removeProperty("--album-canvas-rgb");
      detailView.style.removeProperty("--album-topbar-bg");
    }
    document.body.style.removeProperty("background");
  }

  function sampleChromaticMoodRgb(ctx) {
    const imgData = ctx.getImageData(0, 0, 24, 24).data;
    let rSum = 0, gSum = 0, bSum = 0, wSum = 0;
    for (let i = 0; i < imgData.length; i += 4) {
      const r = imgData[i], g = imgData[i + 1], b = imgData[i + 2];
      const mx = Math.max(r, g, b, 1);
      const mn = Math.min(r, g, b);
      const sat = (mx - mn) / mx;
      // Emphasize expressive hues (foliage green, sky blue, golden sunset, twilight amber) over grey pavement
      const w = 0.35 + sat * sat * 4.2 + sat * 1.4;
      rSum += r * w;
      gSum += g * w;
      bSum += b * w;
      wSum += w;
    }
    const inv = wSum > 0 ? 1 / wSum : 1;
    return { r: rSum * inv, g: gSum * inv, b: bSum * inv };
  }

  function applyAmbientPageCanvasFromRgb(moodR, moodG, moodB, edgeR, edgeG, edgeB, smooth = true) {
    if (!detailView || detailView.classList.contains("is-korea-dark")) return;
    // Blend 68% true expressive video color + 32% contact boundary so the whole page breathes live with the video!
    let tr = moodR * 0.68 + edgeR * 0.32;
    let tg = moodG * 0.68 + edgeG * 0.32;
    let tb = moodB * 0.68 + edgeB * 0.32;

    // Gentle cinematic saturation & range calibration (NO white washout!)
    const lum = 0.299 * tr + 0.587 * tg + 0.114 * tb;
    tr = clamp(lum + (tr - lum) * 1.12, 16, 236);
    tg = clamp(lum + (tg - lum) * 1.12, 16, 236);
    tb = clamp(lum + (tb - lum) * 1.12, 16, 236);

    if (smooth && ambientCanvasRgb) {
      const a = 0.15;
      ambientCanvasRgb = [
        ambientCanvasRgb[0] + (tr - ambientCanvasRgb[0]) * a,
        ambientCanvasRgb[1] + (tg - ambientCanvasRgb[1]) * a,
        ambientCanvasRgb[2] + (tb - ambientCanvasRgb[2]) * a,
      ];
    } else {
      ambientCanvasRgb = [tr, tg, tb];
    }

    const r = Math.round(clamp(ambientCanvasRgb[0], 14, 240));
    const g = Math.round(clamp(ambientCanvasRgb[1], 14, 240));
    const b = Math.round(clamp(ambientCanvasRgb[2], 14, 240));
    const finalLum = 0.299 * r + 0.587 * g + 0.114 * b;
    const prevDark = ambientCanvasDark;
    // Smooth hysteresis so typography never flickers near mid-brightness frames
    if (!ambientCanvasDark && finalLum < 138) ambientCanvasDark = true;
    else if (ambientCanvasDark && finalLum > 158) ambientCanvasDark = false;

    detailView.classList.add("is-ambient-hero");
    detailView.classList.toggle("is-dark-ambient", ambientCanvasDark);
    detailView.style.setProperty("--album-canvas-bg", `rgb(${r}, ${g}, ${b})`);
    detailView.style.setProperty("--album-canvas-rgb", `${r}, ${g}, ${b}`);
    detailView.style.setProperty("--album-topbar-bg", `rgba(${r}, ${g}, ${b}, ${ambientCanvasDark ? 0.68 : 0.72})`);
    document.body.style.background = `rgb(${r}, ${g}, ${b})`;
    if (prevDark !== ambientCanvasDark) applyDetailAccentForAmbientMode();
  }

  function applyAdaptiveHeroColorsFromSource(mediaEl) {
    if (!mediaEl || mediaEl.hidden || !albumHeroBanner) return;
    const curAlbum = ALBUMS[activeAlbumIdx];
    const albumId = curAlbum ? curAlbum.id : "";
    const applyTimelineFallback = () => {
      const tl = sampleHeroTimelineRgb(albumId, mediaEl.tagName === "VIDEO" ? (mediaEl.currentTime || 0) : 0);
      if (tl) applyAmbientPageCanvasFromRgb(tl.r, tl.g, tl.b, tl.r, tl.g, tl.b, mediaEl.tagName === "VIDEO");
    };

    if (mediaEl.tagName === "VIDEO" && detailView.hidden) return;
    if (mediaEl.tagName === "VIDEO" && mediaEl.readyState < 2) {
      applyTimelineFallback();
      return;
    }
    if (mediaEl.tagName === "IMG" && (!mediaEl.complete || !mediaEl.naturalWidth)) {
      applyTimelineFallback();
      return;
    }
    if (!heroSampleCanvas || heroSampleCanvas.width !== 24 || heroSampleCanvas.height !== 24) {
      heroSampleCanvas = document.createElement("canvas");
      heroSampleCanvas.width = 24;
      heroSampleCanvas.height = 24;
      heroSampleCtx = heroSampleCanvas.getContext("2d", { willReadFrequently: true });
    }
    try {
      heroSampleCtx.drawImage(mediaEl, 0, 0, 24, 24);
      const isVertical = detailView.classList.contains("is-split-vertical");
      const titleStats = isVertical
        ? sampleRegionRgb(heroSampleCtx, 0, 0, 24, 10)
        : sampleRegionRgb(heroSampleCtx, 0, 0, 14, 24);
      const playerStats = isVertical
        ? sampleRegionRgb(heroSampleCtx, 0, 14, 24, 10)
        : sampleRegionRgb(heroSampleCtx, 14, 0, 10, 24);
      const edgeStats = isVertical
        ? sampleRegionRgb(heroSampleCtx, 18, 0, 6, 24)
        : sampleRegionRgb(heroSampleCtx, 0, 18, 24, 6);
      const moodStats = sampleChromaticMoodRgb(heroSampleCtx);
      applyAmbientPageCanvasFromRgb(
        moodStats.r, moodStats.g, moodStats.b,
        edgeStats.r, edgeStats.g, edgeStats.b,
        mediaEl.tagName === "VIDEO"
      );

      // 1) Adaptive Hero Typography (Big Title & Kicker)
      if (titleStats.lum > 158) {
        const inkR = Math.round(clamp(14 + (titleStats.warmth > 0.08 ? 38 : 0), 8, 56));
        const inkG = Math.round(clamp(20 + (titleStats.warmth < -0.05 ? 10 : 6), 12, 46));
        const inkB = Math.round(clamp(34 + (titleStats.warmth < -0.05 ? 46 : 8), 20, 88));
        const accColor = titleStats.warmth > 0.06 ? "#c24b1d" : "#1246d6";
        albumHeroBanner.style.setProperty("--hero-ink", `rgb(${inkR}, ${inkG}, ${inkB})`);
        albumHeroBanner.style.setProperty("--hero-sub", `rgba(${inkR}, ${inkG}, ${inkB}, 0.80)`);
        albumHeroBanner.style.setProperty("--hero-meta", `rgba(${inkR}, ${inkG}, ${inkB}, 0.58)`);
        albumHeroBanner.style.setProperty("--hero-accent", accColor);
        albumHeroBanner.style.setProperty("--hero-shadow", "0 1px 18px rgba(255, 255, 255, 0.54)");
        albumHeroBanner.style.setProperty("--hero-veil-a", "rgba(255, 255, 255, 0.32)");
      } else {
        const creamR = Math.round(clamp(248 + titleStats.warmth * 20, 238, 255));
        const creamG = Math.round(clamp(244 + titleStats.warmth * 8, 234, 252));
        const creamB = Math.round(clamp(240 - titleStats.warmth * 24, 214, 255));
        const accColor = titleStats.warmth > 0.05 ? "#ffd490" : "#b8d6ff";
        albumHeroBanner.style.setProperty("--hero-ink", `rgb(${creamR}, ${creamG}, ${creamB})`);
        albumHeroBanner.style.setProperty("--hero-sub", `rgba(${creamR}, ${creamG}, ${creamB}, 0.86)`);
        albumHeroBanner.style.setProperty("--hero-meta", `rgba(${creamR}, ${creamG}, ${creamB}, 0.66)`);
        albumHeroBanner.style.setProperty("--hero-accent", accColor);
        albumHeroBanner.style.setProperty("--hero-shadow", "0 2px 24px rgba(8, 12, 24, 0.48)");
        albumHeroBanner.style.setProperty("--hero-veil-a", "rgba(10, 14, 24, 0.40)");
      }

      // 2) Ultra-Sheer Smoky Crystal Glass Console (Keeps Lyrics Crisp White Across ALL Bright/Dark Frames!)
      const glassOpacity = playerStats.lum > 152 ? 0.30 : 0.22;
      albumHeroBanner.style.setProperty("--hero-veil-b", playerStats.lum > 152 ? "rgba(10, 14, 24, 0.14)" : "rgba(10, 14, 24, 0.26)");
      albumHeroBanner.style.setProperty("--player-glass-bg", `rgba(14, 18, 28, ${glassOpacity})`);
      albumHeroBanner.style.setProperty("--player-glass-border", "rgba(255, 255, 255, 0.28)");
      albumHeroBanner.style.setProperty("--player-ink", "rgba(255, 255, 255, 0.96)");
      albumHeroBanner.style.setProperty("--player-sub", "rgba(255, 255, 255, 0.72)");
      albumHeroBanner.style.setProperty("--player-divider", "rgba(255, 255, 255, 0.16)");
      albumHeroBanner.style.setProperty("--player-chip-bg", "rgba(255, 255, 255, 0.10)");
      albumHeroBanner.style.setProperty("--player-chip-active-bg", "rgba(255, 255, 255, 0.92)");
      albumHeroBanner.style.setProperty("--player-chip-active-ink", "#0e1320");
      albumHeroBanner.style.setProperty("--player-btn-bg", "rgba(255, 255, 255, 0.20)");
      albumHeroBanner.style.setProperty("--player-btn-ink", "#ffffff");
      albumHeroBanner.style.setProperty("--player-track-bg", "rgba(255, 255, 255, 0.26)");
      albumHeroBanner.style.setProperty("--player-lyric-curr", "#ffffff");
    } catch {
      // On file:/// or cross-origin frames where canvas.getImageData() is security-blocked,
      // smoothly sync the page background directly from the pre-sampled real-video color timeline!
      applyTimelineFallback();
    }
  }

  function applyAdaptiveHeroColorsFromVideo() {
    applyAdaptiveHeroColorsFromSource(heroBgVideo);
  }

  function syncHeroLiveControlsUI() {
    if (!heroLiveControls || !heroBgVideo) return;
    const playing = !heroBgVideo.paused;
    const muted = heroBgVideo.muted;
    if (hlcPlayBtn) hlcPlayBtn.textContent = playing ? "❚❚" : "▶";
    if (hlcMuteBtn) hlcMuteBtn.textContent = muted ? "🔇" : "🔊";
    if (hlcBadge) {
      hlcBadge.textContent = playing ? (muted ? "● LIVE · MUTED" : "● LIVE AUDIO") : "○ LIVE · PAUSED";
    }
    const cur = heroBgVideo.currentTime || 0;
    const dur = Number.isFinite(heroBgVideo.duration) && heroBgVideo.duration > 0 ? heroBgVideo.duration : 372;
    if (hlcTime) hlcTime.textContent = `${formatTime(cur)} / ${formatTime(dur)}`;
    if (hlcSeekBar) hlcSeekBar.value = String(clamp((cur / dur) * 100, 0, 100));
  }

  async function startHeroLivePlayback() {
    if (!heroBgVideo || heroBgVideo.hidden) return;
    if (!bgmAudio.paused) bgmAudio.pause();
    if (!albumAudio.paused) pauseAlbumTrack(false);
    if (!shelfAudio.paused) pauseShelfTrack(false);
    userMutedBgm = false;
    bgmUnlocked = true;
    removeBgmUnlockListeners();
    heroBgVideo.muted = false;
    heroBgVideo.volume = clamp(masterVol * 0.94, 0, 1);
    lastActiveAudioSource = "live";
    try {
      await heroBgVideo.play();
    } catch {
      // If browser/WeChat blocked unmuted autoplay, start visual playback muted and invite one tap
      heroBgVideo.muted = true;
      const tryMutedPlay = () => heroBgVideo.play().catch(() => {});
      tryMutedPlay();
      if (typeof window.WeixinJSBridge !== "undefined" && typeof window.WeixinJSBridge.invoke === "function") {
        window.WeixinJSBridge.invoke("getNetworkType", {}, tryMutedPlay);
      } else {
        document.addEventListener("WeixinJSBridgeReady", tryMutedPlay, { once: true });
      }
      showToast("轻点画面或右下角 🔊 开启现场原声");
    }
    syncHeroLiveControlsUI();
    syncBgmUI();
  }

  if (heroBgVideo) {
    heroBgVideo.addEventListener("timeupdate", () => {
      if (isLiveHeroActive()) syncHeroLiveControlsUI();
    });
    heroBgVideo.addEventListener("loadedmetadata", () => {
      if (isLiveHeroActive()) syncHeroLiveControlsUI();
    });
    heroBgVideo.addEventListener("play", () => {
      if (isLiveHeroActive()) { syncHeroLiveControlsUI(); syncBgmUI(); }
    });
    heroBgVideo.addEventListener("pause", () => {
      if (isLiveHeroActive()) { syncHeroLiveControlsUI(); syncBgmUI(); }
    });
    heroBgVideo.addEventListener("error", () => {
      if (!isLiveHeroActive() || liveUseSameOriginFallback) return;
      const al = ALBUMS[activeAlbumIdx];
      const lv = getActiveLiveVideo(al);
      if (lv && lv.mobileSrc && heroBgVideo.getAttribute("src") !== lv.mobileSrc) {
        liveUseSameOriginFallback = true;
        heroBgVideo.src = lv.mobileSrc;
        startHeroLivePlayback();
      }
    });
    heroBgVideo.addEventListener("ended", () => {
      if (!isLiveHeroActive()) return;
      const al = ALBUMS[activeAlbumIdx];
      if (al && Array.isArray(al.heroLiveVideos) && al.heroLiveVideos.length > 1) {
        const curIdx = activeLiveVideoIdxByAlbum[al.id] || 0;
        switchHeroLiveVideo(al, curIdx + 1);
      }
    });
    heroBgVideo.addEventListener("click", () => {
      if (!isLiveHeroActive()) return;
      if (heroBgVideo.muted) {
        startHeroLivePlayback();
      } else if (heroBgVideo.paused) {
        startHeroLivePlayback();
      } else {
        heroBgVideo.pause();
        syncHeroLiveControlsUI();
        syncBgmUI();
      }
    });
  }
  if (hlcPlayBtn) {
    hlcPlayBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!isLiveHeroActive()) return;
      if (heroBgVideo.paused) startHeroLivePlayback();
      else { heroBgVideo.pause(); syncHeroLiveControlsUI(); syncBgmUI(); }
    });
  }
  if (hlcMuteBtn) {
    hlcMuteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!isLiveHeroActive()) return;
      if (heroBgVideo.muted) {
        startHeroLivePlayback();
      } else {
        heroBgVideo.muted = true;
        syncHeroLiveControlsUI();
        syncBgmUI();
      }
    });
  }
  if (hlcSeekBar) {
    hlcSeekBar.addEventListener("input", (e) => {
      e.stopPropagation();
      if (!isLiveHeroActive()) return;
      const dur = Number.isFinite(heroBgVideo.duration) && heroBgVideo.duration > 0 ? heroBgVideo.duration : 372;
      heroBgVideo.currentTime = (Number(hlcSeekBar.value) / 100) * dur;
      syncHeroLiveControlsUI();
    });
  }
  if (hlcFullBtn) {
    hlcFullBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (!heroBgVideo) return;
      if (heroBgVideo.requestFullscreen) heroBgVideo.requestFullscreen().catch(() => {});
      else if (heroBgVideo.webkitEnterFullscreen) heroBgVideo.webkitEnterFullscreen();
    });
  }

  function startHeroVideoColorSampler() {
    stopHeroVideoColorSampler(false);
    if (!heroBgVideo || heroBgVideo.hidden) return;
    heroBgVideo.muted = true;
    heroBgVideo.play().catch(() => {});
    applyAdaptiveHeroColorsFromVideo();
    heroColorTimer = setInterval(()=>{
      if(!document.hidden && !heroBgVideo.paused)applyAdaptiveHeroColorsFromVideo();
    }, 300);
  }

  let albumLyricFetchSeq = 0;

  function applyAlbumFloatingLyricsData(raw) {
    if (!albumLyricsFloat || !albumLyricCurr || !albumLyricNext) return;
    if (!raw || (!raw.synced && !raw.plain)) {
      albumLyricsFloat.hidden = true;
      return;
    }
    albumLyricsFloat.hidden = false;
    if (raw.synced) {
      const parsed = parseLrcText(raw.synced);
      if (parsed.length) {
        activeAlbumLyrics = { mode: "synced", synced: parsed, plain: [] };
        albumLyricCurr.textContent = parsed[0].text;
        albumLyricNext.textContent = parsed[1] ? parsed[1].text : "";
        updateAlbumFloatingLyrics();
        return;
      }
    }
    const plainLines = String(raw.plain || "").split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
    if (plainLines.length) {
      activeAlbumLyrics = { mode: "plain", synced: [], plain: plainLines };
      albumLyricCurr.textContent = plainLines[0];
      albumLyricNext.textContent = plainLines[1] || "";
    } else {
      albumLyricsFloat.hidden = true;
    }
  }

  function loadAlbumFloatingLyrics(st) {
    activeAlbumLyrics = { mode: "none", synced: [], plain: [] };
    if (!albumLyricsFloat || !albumLyricCurr || !albumLyricNext) return;
    const key = st && st.lyricKey;
    const seq = ++albumLyricFetchSeq;
    const raw = key
      ? ((JP_DATA && JP_DATA.lyrics && JP_DATA.lyrics[key]) ||
         (JEJU_DATA && JEJU_DATA.lyrics && JEJU_DATA.lyrics[key]) ||
         (UMQ_DATA && UMQ_DATA.lyrics && UMQ_DATA.lyrics[key]) ||
         (KF_LYRICS && KF_LYRICS[key]) ||
         (loadStore(LRC_CACHE_KEY) || {})[`album:${key}`] ||
         null)
      : null;
    if (raw && (raw.synced || raw.plain)) {
      applyAlbumFloatingLyricsData(raw);
      return;
    }
    albumLyricsFloat.hidden = true;
    if (!st || !key) return;

    const qTrack = (st.lyricTrack || st.title || "").trim();
    const qArtist = (st.lyricArtist || (st.artist || "").split("·")[0] || "").trim();
    if (!qTrack) return;

    (async () => {
      try {
        let hit = null;
        const r1 = await fetch(`https://lrclib.net/api/get?artist_name=${encodeURIComponent(qArtist)}&track_name=${encodeURIComponent(qTrack)}`);
        if (r1.ok) {
          const d1 = await r1.json();
          if (d1 && (d1.syncedLyrics || d1.plainLyrics)) hit = d1;
        }
        if (!hit) {
          const r2 = await fetch(`https://lrclib.net/api/search?q=${encodeURIComponent(`${qArtist} ${qTrack}`)}`);
          if (r2.ok) {
            const arr = await r2.json();
            if (Array.isArray(arr) && arr.length) {
              hit = arr.find((x) => x.syncedLyrics) || arr.find((x) => x.plainLyrics) || null;
            }
          }
        }
        if (seq !== albumLyricFetchSeq || !hit) return;
        const entry = { synced: hit.syncedLyrics || "", plain: hit.plainLyrics || "" };
        const cache = loadStore(LRC_CACHE_KEY);
        cache[`album:${key}`] = entry;
        saveStore(LRC_CACHE_KEY, cache);
        applyAlbumFloatingLyricsData(entry);
      } catch {}
    })();
  }

  function updateAlbumFloatingLyrics() {
    if (!albumLyricsFloat || albumLyricsFloat.hidden || !isDisplayedTrackActiveOnPlayer()) return;
    if (activeAlbumLyrics.mode === "synced" && activeAlbumLyrics.synced.length) {
      const t = albumAudio.currentTime || 0;
      const arr = activeAlbumLyrics.synced;
      let idx = 0;
      for (let i = 0; i < arr.length; i++) {
        if (arr[i].t <= t + 0.15) idx = i;
        else break;
      }
      albumLyricCurr.textContent = arr[idx].text;
      albumLyricNext.textContent = arr[idx + 1] ? arr[idx + 1].text : "";
    } else if (activeAlbumLyrics.mode === "plain" && activeAlbumLyrics.plain.length) {
      const dur = Number.isFinite(albumAudio.duration) && albumAudio.duration > 1 ? albumAudio.duration : 220;
      const frac = clamp((albumAudio.currentTime || 0) / dur, 0, 0.999);
      const arr = activeAlbumLyrics.plain;
      const idx = Math.min(arr.length - 1, Math.floor(frac * arr.length));
      albumLyricCurr.textContent = arr[idx];
      albumLyricNext.textContent = arr[idx + 1] || "";
    }
  }

  function renderAlbumTrackSwitcher(album, list, curIdx) {
    if (!albumTrackSwitcher) return;
    if (!Array.isArray(list) || list.length <= 1) {
      albumTrackSwitcher.hidden = true;
      albumTrackSwitcher.innerHTML = "";
      return;
    }
    albumTrackSwitcher.hidden = false;
    albumTrackSwitcher.innerHTML = "";

    const prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "ats-arrow";
    prevBtn.textContent = "‹";
    prevBtn.title = "上一首";
    prevBtn.addEventListener("click", () => switchAlbumSoundtrack(album, (curIdx - 1 + list.length) % list.length, true));

    const chips = document.createElement("div");
    chips.className = "ats-chips";
    list.forEach((tr, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ats-chip" + (i === curIdx ? " is-active" : "");
      btn.textContent = tr.shortLabel || `0${i + 1}`;
      btn.title = `${tr.title} — ${tr.artist}`;
      btn.addEventListener("click", () => switchAlbumSoundtrack(album, i, true));
      chips.appendChild(btn);
    });

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "ats-arrow";
    nextBtn.textContent = "›";
    nextBtn.title = "下一首";
    nextBtn.addEventListener("click", () => switchAlbumSoundtrack(album, (curIdx + 1) % list.length, true));

    albumTrackSwitcher.appendChild(prevBtn);
    albumTrackSwitcher.appendChild(chips);
    albumTrackSwitcher.appendChild(nextBtn);
  }

  function switchAlbumSoundtrack(album, nextIdx, autoPlay = false) {
    if (!album || !Array.isArray(album.soundtracks) || !album.soundtracks.length) return;
    albumTrackIndexByAlbum[album.id] = ((nextIdx % album.soundtracks.length) + album.soundtracks.length) % album.soundtracks.length;
    const sub = album.subAlbums && activeSubAlbumId && activeSubAlbumId !== "all"
      ? album.subAlbums.find((s) => s.id === activeSubAlbumId)
      : null;
    setupAlbumPlayer(album, sub, true);
    if (autoPlay) playAlbumTrack();
  }

  function setupAlbumPlayer(album, sub, forceSwitch = false) {
    const hasMulti = !(sub && sub.soundtrack) && Array.isArray(album.soundtracks) && album.soundtracks.length > 0;
    activeAlbumTrackList = hasMulti ? album.soundtracks : [];
    const trIdx = hasMulti ? (albumTrackIndexByAlbum[album.id] || 0) : 0;
    const st = (sub && sub.soundtrack)
      ? sub.soundtrack
      : (hasMulti ? album.soundtracks[trIdx] : album.soundtrack);

    if (!st) {
      displayedAlbumSoundtrack = null;
      if (albumPlayerCard) albumPlayerCard.hidden = true;
      renderAlbumTrackSwitcher(album, [], 0);
      loadAlbumFloatingLyrics(null);
      applyDetailTrackTheme(album.themeAccent || "#C86428");
      return;
    }
    if (albumPlayerCard) albumPlayerCard.hidden = false;

    displayedAlbumSoundtrack = st;
    albumTrackTitle.textContent = st.title;
    albumTrackArtist.textContent = st.artist;
    applyDetailTrackTheme(st.accent || "#1E5BFF");
    if (albumPlayerCard) {
      albumPlayerCard.style.setProperty("--album-lyric-accent", st.accent || "#1E5BFF");
    }
    renderAlbumTrackSwitcher(album, activeAlbumTrackList, trIdx);
    loadAlbumFloatingLyrics(st);

    const resolvedStSrc = cosUrl(st.src);
    if (st.coverType === "video") {
      albumCoverImg.hidden = true;
      albumCoverVideo.hidden = false;
      if (USE_COS_MEDIA) albumCoverVideo.crossOrigin = "anonymous";
      if (albumCoverVideo.getAttribute("src") !== resolvedStSrc) albumCoverVideo.src = resolvedStSrc;
      albumCoverVideo.onloadedmetadata = () => { albumCoverVideo.currentTime = st.coverFrameSec || 12; };
      if (albumCoverVideo.readyState >= 1) albumCoverVideo.currentTime = st.coverFrameSec || 12;
    } else {
      albumCoverVideo.hidden = true;
      albumCoverImg.hidden = false;
      albumCoverImg.src = cosUrl(st.coverSrc || album.cover);
    }

    // Do NOT interrupt another album's soundtrack unless the user explicitly switched tracks!
    if (!forceSwitch && !albumAudio.paused && activeAlbumAudioMeta && activeAlbumAudioMeta.src !== st.src) {
      albumSeekBar.value = 0;
      albumCurrentTime.textContent = "00:00";
      const estDur = st.endSec > st.startSec ? st.endSec - st.startSec : 0;
      albumDurationTime.textContent = estDur > 0 ? formatTime(estDur) : "--:--";
      syncAlbumPlayerUI();
      return;
    }

    currentTrackBounds = { start: st.startSec || 0, end: st.endSec || 0 };
    if (albumAudio.getAttribute("src") !== resolvedStSrc) {
      albumAudio.src = resolvedStSrc;
      albumAudio.load();
      activeAlbumAudioMeta = { src: st.src, title: st.title, artist: st.artist, start: st.startSec || 0, end: st.endSec || 0, albumId: album.id };
      albumSeekBar.value = 0;
      albumCurrentTime.textContent = "00:00";
      const dur = currentTrackBounds.end > currentTrackBounds.start ? currentTrackBounds.end - currentTrackBounds.start : 0;
      albumDurationTime.textContent = dur > 0 ? formatTime(dur) : "--:--";
    } else if (Number.isFinite(albumAudio.duration) && albumAudio.duration > 0) {
      const start = currentTrackBounds.start || 0;
      const end = currentTrackBounds.end > 0 ? currentTrackBounds.end : albumAudio.duration;
      albumDurationTime.textContent = formatTime(Math.max(0, end - start));
      updateAlbumFloatingLyrics();
    }
    syncAlbumPlayerUI();
  }

  function syncAlbumPlayerUI() {
    const isSame = isDisplayedTrackActiveOnPlayer();
    const playing = isSame && !albumAudio.paused;
    albumPlayerCard.classList.toggle("is-playing", playing);
    albumPlayIcon.textContent = playing ? "❚❚" : "▶";
    playerStatusDot.textContent = playing ? "PLAYING" : "STANDBY";
  }

  async function playAlbumTrack() {
    if (!displayedAlbumSoundtrack) return;
    const st = displayedAlbumSoundtrack;
    if (!bgmAudio.paused) bgmAudio.pause();
    if (!shelfAudio.paused) pauseShelfTrack(false);
    userMutedBgm = false;
    bgmUnlocked = true;
    removeBgmUnlockListeners();

    const resolvedPlaySrc = cosUrl(st.src);
    currentTrackBounds = { start: st.startSec || 0, end: st.endSec || 0 };
    if (albumAudio.getAttribute("src") !== resolvedPlaySrc) {
      albumAudio.src = resolvedPlaySrc;
      albumAudio.load();
      albumSeekBar.value = "0";
      albumCurrentTime.textContent = "00:00";
    }
    const curAl = ALBUMS[activeAlbumIdx];
    activeAlbumAudioMeta = {
      src: st.src,
      title: st.title,
      artist: st.artist,
      start: st.startSec || 0,
      end: st.endSec || 0,
      albumId: (curAl && curAl.id) || null,
      trackId: st.id || null,
    };
    lastActiveAudioSource = "album";

    const { start, end } = currentTrackBounds;
    if (albumAudio.currentTime < start || (end > 0 && albumAudio.currentTime >= end - 0.5)) {
      try { albumAudio.currentTime = start; } catch {}
    }
    try {
      await albumAudio.play();
      syncAlbumPlayerUI();
      syncBgmUI();
      showToast(`正在播放 · ${st.title}`);
    } catch {
      showToast("音频加载中，请再点一次播放");
    }
  }

  function pauseAlbumTrack(autoResumeBgm = false) {
    albumAudio.pause();
    syncAlbumPlayerUI();
    syncBgmUI();
    if (autoResumeBgm) resumeTimelessIfAllowed();
  }

  albumPlayBtn.addEventListener("click", () => {
    const isSame = isDisplayedTrackActiveOnPlayer();
    if (!isSame || albumAudio.paused) playAlbumTrack();
    else pauseAlbumTrack(false);
  });

  albumAudio.addEventListener("loadedmetadata", () => {
    if (!isDisplayedTrackActiveOnPlayer()) return;
    const start = currentTrackBounds.start || 0;
    const end = currentTrackBounds.end > 0 ? currentTrackBounds.end : albumAudio.duration;
    albumDurationTime.textContent = formatTime(Math.max(0, end - start));
  });

  let isAdvancingAlbumTrack = false;
  async function advanceAlbumPlaylistTrack() {
    if (isAdvancingAlbumTrack) return;
    isAdvancingAlbumTrack = true;
    try {
      const meta = activeAlbumAudioMeta;
      let playingAlbum = (meta && meta.albumId)
        ? ALBUMS.find((a) => a.id === meta.albumId)
        : null;
      if (!playingAlbum && meta && meta.src) {
        playingAlbum = ALBUMS.find((a) =>
          (Array.isArray(a.soundtracks) && a.soundtracks.some((t) => t.src === meta.src)) ||
          (a.soundtrack && a.soundtrack.src === meta.src)
        );
      }
      if (!playingAlbum) playingAlbum = ALBUMS[activeAlbumIdx];

      const list = (playingAlbum && Array.isArray(playingAlbum.soundtracks) && playingAlbum.soundtracks.length)
        ? playingAlbum.soundtracks
        : (playingAlbum && playingAlbum.soundtrack ? [playingAlbum.soundtrack] : []);

      if (!playingAlbum || !list.length) {
        albumSeekBar.value = "0";
        albumCurrentTime.textContent = "00:00";
        activeAlbumAudioMeta = null;
        syncAlbumPlayerUI();
        syncBgmUI();
        return;
      }

      let curIdx = albumTrackIndexByAlbum[playingAlbum.id] || 0;
      if (meta && meta.src) {
        const found = list.findIndex((t) => t.src === meta.src);
        if (found >= 0) curIdx = found;
      }
      const nextIdx = (curIdx + 1) % list.length;
      const nextTrack = list[nextIdx];
      albumTrackIndexByAlbum[playingAlbum.id] = nextIdx;

      // If user is currently viewing this album, update full player UI, theme accent & synced lyrics
      if (!detailView.hidden && ALBUMS[activeAlbumIdx] && ALBUMS[activeAlbumIdx].id === playingAlbum.id) {
        switchAlbumSoundtrack(playingAlbum, nextIdx, true);
        return;
      }

      // Even outside the album (map / homepage), seamlessly play the next album track without falling back to Timeless!
      if (!bgmAudio.paused) bgmAudio.pause();
      currentTrackBounds = { start: nextTrack.startSec || 0, end: nextTrack.endSec || 0 };
      const resolvedNextSrc = cosUrl(nextTrack.src);
      if (albumAudio.getAttribute("src") !== resolvedNextSrc) {
        albumAudio.src = resolvedNextSrc;
        albumAudio.load();
      }
      activeAlbumAudioMeta = {
        src: nextTrack.src,
        title: nextTrack.title,
        artist: nextTrack.artist,
        start: nextTrack.startSec || 0,
        end: nextTrack.endSec || 0,
        albumId: playingAlbum.id,
        trackId: nextTrack.id || null,
      };
      lastActiveAudioSource = "album";
      try { albumAudio.currentTime = nextTrack.startSec || 0; } catch {}
      try {
        await albumAudio.play();
      } catch {}
      syncAlbumPlayerUI();
      syncBgmUI();
    } finally {
      isAdvancingAlbumTrack = false;
    }
  }

  albumAudio.addEventListener("timeupdate", () => {
    const start = (activeAlbumAudioMeta && activeAlbumAudioMeta.start) || 0;
    const end = (activeAlbumAudioMeta && activeAlbumAudioMeta.end > 0) ? activeAlbumAudioMeta.end : (albumAudio.duration || 1);
    const total = Math.max(1, end - start);
    if (albumAudio.currentTime >= end && end > 0 && activeAlbumAudioMeta && activeAlbumAudioMeta.end > 0) {
      albumAudio.pause();
      advanceAlbumPlaylistTrack();
      return;
    }
    if (!isDisplayedTrackActiveOnPlayer()) return;
    const elapsed = Math.max(0, albumAudio.currentTime - start);
    albumCurrentTime.textContent = formatTime(elapsed);
    albumSeekBar.value = String(Math.min(100, (elapsed / total) * 100));
    updateAlbumFloatingLyrics();
  });

  albumAudio.addEventListener("ended", () => {
    advanceAlbumPlaylistTrack();
  });

  albumSeekBar.addEventListener("input", () => {
    if (!isDisplayedTrackActiveOnPlayer()) return;
    const start = currentTrackBounds.start || 0;
    const end = currentTrackBounds.end > 0 ? currentTrackBounds.end : (albumAudio.duration || 1);
    albumAudio.currentTime = start + (Number(albumSeekBar.value) / 100) * Math.max(1, end - start);
  });

  // ------------------------------------------------------------------------
  // 9. ALBUM DETAIL VIEW (Chapter-Gated Horizontal Carousel + Diary & Guestbook)
  // ------------------------------------------------------------------------
  function getScopeKey() {
    const album = ALBUMS[activeAlbumIdx];
    return !activeSubAlbumId || activeSubAlbumId === "all" ? album.id : `${album.id}__${activeSubAlbumId}`;
  }

  function getScopeLabel() {
    const album = ALBUMS[activeAlbumIdx];
    const sub = album.subAlbums && activeSubAlbumId && activeSubAlbumId !== "all"
      ? album.subAlbums.find((s) => s.id === activeSubAlbumId)
      : null;
    return sub ? `${album.titleEn} · ${sub.titleEn}` : album.titleEn;
  }

  function openAlbumDetail(idx, subId = null) {
    activeAlbumIdx = (idx + ALBUMS.length) % ALBUMS.length;
    activeSubAlbumId = subId && subId !== "all" ? subId : null;
    activeCarouselIdx = 0;
    selectedPinnedId = null;
    closePopDrawers();

    const targetAlbum = ALBUMS[activeAlbumIdx];
    let shouldAutoPlayEntry = false;
    if (targetAlbum && targetAlbum.autoPlayTrackId && Array.isArray(targetAlbum.soundtracks)) {
      const autoIdx = targetAlbum.soundtracks.findIndex((t) => t.id === targetAlbum.autoPlayTrackId);
      if (autoIdx >= 0) {
        albumTrackIndexByAlbum[targetAlbum.id] = autoIdx;
        shouldAutoPlayEntry = true;
      }
    }

    renderAlbumDetail(shouldAutoPlayEntry);
    homeView.hidden = true;
    setFlowerOpen(false, true);
    detailView.hidden = false;
    const splitWs = detailView.querySelector(".album-split-workspace");
    if (splitWs) splitWs.scrollTop = 0;
    window.scrollTo({ top: 0, behavior: "instant" });

    if (shouldAutoPlayEntry) {
      const alreadyPlayingSame = isDisplayedTrackActiveOnPlayer() && !albumAudio.paused;
      if (!alreadyPlayingSame) {
        playAlbumTrack();
      }
    } else if (targetAlbum && targetAlbum.heroLiveMode) {
      startHeroLivePlayback();
    }
  }

  function closeAlbumDetail() {
    // Keep any currently playing album soundtrack playing smoothly across views until it finishes!
    const wasLive = Boolean(ALBUMS[activeAlbumIdx] && ALBUMS[activeAlbumIdx].heroLiveMode);
    stopHeroVideoColorSampler();
    clearAmbientHeroCanvas();
    if (heroBgVideo) heroBgVideo.muted = true;
    releaseVideo(heroBgVideo);
    releaseVideo(photobookWall?.querySelector("video"));
    closePopDrawers();
    document.body.classList.remove("is-korea-dark-body");
    detailView.hidden = true;
    homeView.hidden = false;
    setFlowerOpen(true, true);
    applyBeijingAtlasTheme();
    scheduleAtlasLeaderLines();
    if (wasLive) resumeTimelessIfAllowed();
    syncBgmUI();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function getNextChapterInfo() {
    const album = ALBUMS[activeAlbumIdx];
    if (!album || !album.subAlbums || !activeSubAlbumId) return null;
    const curIdx = album.subAlbums.findIndex((s) => s.id === activeSubAlbumId);
    if (curIdx < 0) return null;
    if (curIdx < album.subAlbums.length - 1) {
      return { type: "chapter", sub: album.subAlbums[curIdx + 1], idx: curIdx + 1 };
    }
    const nextAlbIdx = (activeAlbumIdx + 1) % ALBUMS.length;
    return { type: "album", album: ALBUMS[nextAlbIdx], albumIdx: nextAlbIdx };
  }

  function syncNextChapterCueHighlight() {
    const isLastPhoto = Boolean(activeSubAlbumId && currentPhotosFlat.length > 0 && activeCarouselIdx === currentPhotosFlat.length - 1);
    const nextInfo = isLastPhoto ? getNextChapterInfo() : null;
    const nextSubId = (nextInfo && nextInfo.type === "chapter") ? nextInfo.sub.id : null;

    subalbumsGrid.querySelectorAll(".subalbum-card").forEach((card) => {
      const shouldGlow = Boolean(nextSubId && card.dataset.subId === nextSubId);
      card.classList.toggle("is-next-cue", shouldGlow);
      const oldTag = card.querySelector(".subalbum-next-tag");
      if (shouldGlow && !oldTag) {
        const tag = document.createElement("span");
        tag.className = "subalbum-next-tag";
        tag.textContent = "NEXT ↗";
        card.appendChild(tag);
      } else if (!shouldGlow && oldTag) {
        oldTag.remove();
      }
    });

    const isUrumqiHw = Boolean(ALBUMS[activeAlbumIdx] && ALBUMS[activeAlbumIdx].id === "urumqi");
    if (subalbumHintBadge) {
      if (nextInfo && nextInfo.type === "chapter") {
        subalbumHintBadge.textContent = `本章已看完 · 点亮下一章「${nextInfo.sub.titleEn}」↗`;
        subalbumHintBadge.style.color = "";
      } else if (activeSubAlbumId) {
        const counterTxt = `${String(activeCarouselIdx + 1).padStart(2, "0")} / ${String(currentPhotosFlat.length).padStart(2, "0")}`;
        if (isUrumqiHw) {
          subalbumHintBadge.innerHTML = `${makeHwInkHtml("ui-swipe-hint", "← → 左右切图", "hw-ink--swipe")}<span>· ${counterTxt}</span>`;
        } else {
          subalbumHintBadge.textContent = `← → 左右切图 · ${counterTxt}`;
        }
        subalbumHintBadge.style.color = "";
      } else {
        if (isUrumqiHw) {
          subalbumHintBadge.innerHTML = makeHwInkHtml("ui-umq-click-open", "点击任意小相册展开", "hw-ink--click-open");
        } else {
          subalbumHintBadge.textContent = "点击任意小相册展开";
        }
        subalbumHintBadge.style.color = "";
      }
    }
  }

  const URUMQI_HW_ASSETS = {
    "ui-back-archive":     { src: "assets/handwriting/ui-back-archive.png?v=1",     w: 276, h: 39 },
    "ui-album-05":         { src: "assets/handwriting/ui-album-05.png?v=1",         w: 182, h: 32 },
    "ui-pause-dtmf":         { src: "assets/handwriting/ui-pause-dtmf.png?v=1",         w: 128, h: 47 },
    "ui-pause-texas":        { src: "assets/handwriting/ui-pause-texas.png?v=1",        w: 241, h: 59 },
    "ui-pause-the-greatest": { src: "assets/handwriting/ui-pause-the-greatest.png?v=1", w: 319, h: 58 },
    "ui-resume-dtmf":         { src: "assets/handwriting/ui-resume-dtmf.png?v=1",         w: 232, h: 67 },
    "ui-resume-texas":        { src: "assets/handwriting/ui-resume-texas.png?v=1",        w: 220, h: 57 },
    "ui-resume-the-greatest": { src: "assets/handwriting/ui-resume-the-greatest.png?v=1", w: 329, h: 62 },
    "ui-umq-kicker":          { src: "assets/handwriting/ui-umq-kicker.png?v=1",          w: 535, h: 53 },
    "ui-umq-title":           { src: "assets/handwriting/ui-umq-title.png?v=1",           w: 249, h: 59 },
    "ui-umq-city":            { src: "assets/handwriting/ui-umq-city.png?v=1",            w: 140, h: 62 },
    "ui-umq-meta-loc-k":      { src: "assets/handwriting/ui-umq-meta-loc-k.png?v=1",      w: 147, h: 44 },
    "ui-umq-meta-time-k":     { src: "assets/handwriting/ui-umq-meta-time-k.png?v=1",     w: 106, h: 37 },
    "ui-umq-meta-loc-v":      { src: "assets/handwriting/ui-umq-meta-loc-v.png?v=1",      w: 647, h: 59 },
    "ui-umq-meta-time-v":     { src: "assets/handwriting/ui-umq-meta-time-v.png?v=1",     w: 196, h: 48 },
    "ui-umq-meta-cur-k":      { src: "assets/handwriting/ui-umq-meta-cur-k.png?v=1",      w: 174, h: 39 },
    "ui-umq-meta-cur-v":      { src: "assets/handwriting/ui-umq-meta-cur-v.png?v=1",      w: 390, h: 54 },
    "ui-umq-click-open":      { src: "assets/handwriting/ui-umq-click-open.png?v=1",      w: 277, h: 69 },
    "ui-umq-gate-title":      { src: "assets/handwriting/ui-umq-gate-title.png?v=1",      w: 718, h: 72 },
    "ui-umq-gate-sub":        { src: "assets/handwriting/ui-umq-gate-sub.png?v=1",        w: 763, h: 64 },
    "ui-prev":             { src: "assets/handwriting/ui-prev.png?v=1",             w: 60,  h: 27 },
    "ui-next":             { src: "assets/handwriting/ui-next.png?v=1",             w: 61,  h: 36 },
    "ui-chapters-heading": { src: "assets/handwriting/ui-chapters-heading.png?v=1", w: 531, h: 50 },
    "ui-swipe-hint":       { src: "assets/handwriting/ui-swipe-hint.png?v=1",       w: 141, h: 34 },
    "ui-close-album":      { src: "assets/handwriting/ui-close-album.png?v=1",      w: 150, h: 38 },
    "ui-timeless":         { src: "assets/handwriting/ui-timeless.png?v=1",         w: 183, h: 52 },
    "ui-album-soundtrack": { src: "assets/handwriting/ui-album-soundtrack.png?v=1", w: 292, h: 50 },
    "ui-chapter-done":     { src: "assets/handwriting/ui-chapter-done.png?v=1",     w: 799, h: 104 },
    "ui-to-next-chapter":  { src: "assets/handwriting/ui-to-next-chapter.png?v=1",  w: 293, h: 139 },
    "ui-to-next-album":    { src: "assets/handwriting/ui-to-next-album.png?v=2",    w: 411, h: 77 },
    "ch-title-snow-winter":      { src: "assets/handwriting/ch-title-snow-winter.png?v=1",      w: 329, h: 115 },
    "ch-sub-snow-winter":        { src: "assets/handwriting/ch-sub-snow-winter.png?v=1",        w: 638, h: 60 },
    "ch-title-classroom-desk":   { src: "assets/handwriting/ch-title-classroom-desk.png?v=1",   w: 392, h: 94 },
    "ch-sub-classroom-desk":     { src: "assets/handwriting/ch-sub-classroom-desk.png?v=1",     w: 769, h: 53 },
    "ch-title-campus-courtyard": { src: "assets/handwriting/ch-title-campus-courtyard.png?v=1", w: 655, h: 113 },
    "ch-sub-campus-courtyard":   { src: "assets/handwriting/ch-sub-campus-courtyard.png?v=1",   w: 761, h: 52 },
    "ch-title-sunset-dusk":      { src: "assets/handwriting/ch-title-sunset-dusk.png?v=1",      w: 367, h: 215 },
    "ch-sub-sunset-dusk":        { src: "assets/handwriting/ch-sub-sunset-dusk.png?v=1",        w: 1269, h: 122 },
    "ch-title-night-moon":       { src: "assets/handwriting/ch-title-night-moon.png?v=1",       w: 430, h: 107 },
    "ch-sub-night-moon":         { src: "assets/handwriting/ch-sub-night-moon.png?v=1",         w: 719, h: 61 },
    "ch-title-friends":          { src: "assets/handwriting/ch-title-friends.png?v=1",          w: 333, h: 103 },
    "ch-sub-friends":            { src: "assets/handwriting/ch-sub-friends.png?v=1",            w: 723, h: 88 },
  };

  function makeHwInkHtml(key, altText, extraClass = "", useNaturalRatio = true) {
    const item = URUMQI_HW_ASSETS[key];
    if (!item) return escapeHtml(altText);
    const ratioStyle = useNaturalRatio ? `aspect-ratio:${item.w}/${item.h};` : "";
    return `<span class="hw-ink ${extraClass}" style="--hw-src:url('${cosUrl(item.src)}');${ratioStyle}" role="img" aria-label="${escapeHtml(altText)}"></span>`;
  }

  function renderAlbumDetail(forceTrackSwitch = false) {
    const album = ALBUMS[activeAlbumIdx];
    const isUrumqiHw = Boolean(album && album.id === "urumqi");
    const sub = album.subAlbums && activeSubAlbumId && activeSubAlbumId !== "all"
      ? album.subAlbums.find((s) => s.id === activeSubAlbumId)
      : null;

    detailView.classList.toggle("is-urumqi-handwritten", isUrumqiHw);
    setupAlbumPlayer(album, sub, forceTrackSwitch);

    const total = getAlbumTotalPhotos(album);
    const counterText = `ALBUM ${String(activeAlbumIdx + 1).padStart(2, "0")} / ${String(ALBUMS.length).padStart(2, "0")}`;
    const subHeadMeta = subalbumsSection ? subalbumsSection.querySelector(".meta-key") : null;
    const playerHeadMeta = albumPlayerCard ? albumPlayerCard.querySelector(".player-top-label .meta-key") : null;
    if (isUrumqiHw) {
      if (backGalleryBtn) backGalleryBtn.innerHTML = makeHwInkHtml("ui-back-archive", "← BACK TO ARCHIVE", "hw-ink--back");
      detailTopCounter.innerHTML = makeHwInkHtml("ui-album-05", counterText, "hw-ink--album05");
      if (detailBackTimelessBtn) detailBackTimelessBtn.textContent = "↺ BGM";
      if (detailPrevBtn) detailPrevBtn.innerHTML = makeHwInkHtml("ui-prev", "PREV", "hw-ink--prev");
      if (detailNextBtn) detailNextBtn.innerHTML = makeHwInkHtml("ui-next", "NEXT", "hw-ink--next");
      if (playerHeadMeta) playerHeadMeta.innerHTML = makeHwInkHtml("ui-album-soundtrack", "ALBUM SOUNDTRACK", "hw-ink--soundtrack");
      if (subHeadMeta) subHeadMeta.innerHTML = makeHwInkHtml("ui-chapters-heading", "CHAPTERS / 分类小相册（点击任意小相册展开横向画册）", "hw-ink--chapters-head");
      if (closeProjectBtn) closeProjectBtn.innerHTML = makeHwInkHtml("ui-close-album", "CLOSE ALBUM", "hw-ink--close");
    } else {
      if (backGalleryBtn) backGalleryBtn.textContent = "← BACK TO ARCHIVE";
      detailTopCounter.textContent = counterText;
      if (detailBackTimelessBtn) detailBackTimelessBtn.textContent = "↺ BGM";
      if (detailPrevBtn) detailPrevBtn.textContent = "PREV";
      if (detailNextBtn) detailNextBtn.textContent = "NEXT";
      if (playerHeadMeta) playerHeadMeta.textContent = "ALBUM SOUNDTRACK";
      if (subHeadMeta) subHeadMeta.textContent = "CHAPTERS / 分类小相册（点击任意小相册展开横向画册）";
      if (closeProjectBtn) closeProjectBtn.textContent = "CLOSE ALBUM";
    }
    syncBgmUI();
    const kickerPlain = `ARCHIVE ${String(activeAlbumIdx + 1).padStart(2, "0")} / ${String(ALBUMS.length).padStart(2, "0")} · ${album.time}`;
    const metaKeyEls = albumHeroBanner ? albumHeroBanner.querySelectorAll(".detail-meta-inline .meta-key") : [];
    const handwritten = Boolean(sub && sub.handwrittenHero);
    albumHeroBanner.classList.toggle("is-notebook", handwritten);
    albumHeroBanner.classList.toggle("is-sunset", sub?.handwrittenHero === "sunset");
    detailTitleCn.classList.toggle("detail-title-cn--hw-chapters", isUrumqiHw && !sub);

    if (isUrumqiHw) {
      detailKicker.innerHTML = makeHwInkHtml("ui-umq-kicker", kickerPlain, "hw-ink--umq-kicker");
      if (metaKeyEls[0]) metaKeyEls[0].innerHTML = makeHwInkHtml("ui-umq-meta-loc-k", "LOCATION", "hw-ink--umq-meta-k");
      if (metaKeyEls[1]) metaKeyEls[1].innerHTML = makeHwInkHtml("ui-umq-meta-time-k", "TIME", "hw-ink--umq-meta-k");
      if (metaKeyEls[2]) metaKeyEls[2].innerHTML = makeHwInkHtml("ui-umq-meta-cur-k", "CURATION", "hw-ink--umq-meta-k");
      if (!sub) {
        detailTitleEn.innerHTML = makeHwInkHtml("ui-umq-title", album.titleEn, "hw-ink--umq-title");
        const chParts = (album.subAlbums || []).map((s) =>
          makeHwInkHtml(`ch-title-${s.id}`, s.titleEn, "hw-ink--umq-sub-ch")
        );
        detailTitleCn.innerHTML =
          `${makeHwInkHtml("ui-umq-city", "乌鲁木齐", "hw-ink--umq-sub-ch")}` +
          `<span class="umq-hw-sep">·</span>` +
          chParts.join(`<span class="umq-hw-sep">/</span>`);
        detailLocation.innerHTML = makeHwInkHtml("ui-umq-meta-loc-v", album.location, "hw-ink--umq-meta-v");
      } else {
        detailTitleEn.textContent = `${album.titleEn} / ${sub.titleEn}`;
        detailTitleCn.textContent = sub.titleCn;
        detailLocation.innerHTML =
          `${makeHwInkHtml("ui-umq-city", "乌鲁木齐", "hw-ink--umq-meta-ch")}` +
          `<span class="umq-hw-sep">·</span>` +
          `${makeHwInkHtml(`ch-title-${sub.id}`, sub.titleEn, "hw-ink--umq-meta-ch")}`;
      }
      detailTime.innerHTML = makeHwInkHtml("ui-umq-meta-time-v", album.time, "hw-ink--umq-meta-v");
      detailArchiveMeta.innerHTML = makeHwInkHtml("ui-umq-meta-cur-v", `${total} PHOTOS · ${album.subAlbums.length} CHAPTERS`, "hw-ink--umq-meta-v");
    } else {
      detailKicker.textContent = kickerPlain;
      if (metaKeyEls[0]) metaKeyEls[0].textContent = "LOCATION";
      if (metaKeyEls[1]) metaKeyEls[1].textContent = "TIME";
      if (metaKeyEls[2]) metaKeyEls[2].textContent = "CURATION";
      detailTitleEn.textContent = sub ? `${album.titleEn} / ${sub.titleEn}` : album.titleEn;
      const subtitle = sub ? sub.titleCn : album.titleCn;
      const split = subtitle.indexOf(" · ");
      if (handwritten && split !== -1) {
        const separator = document.createElement("span");
        separator.className = "notes-separator";
        separator.textContent = " · ";
        detailTitleCn.replaceChildren(subtitle.slice(0, split), separator, subtitle.slice(split + 3));
      } else {
        detailTitleCn.textContent = subtitle;
      }
      detailLocation.textContent = sub ? `${album.titleEn} · ${sub.titleEn}` : album.location;
      detailTime.textContent = album.time;
      detailArchiveMeta.textContent = album.subAlbums ? `${total} PHOTOS · ${album.subAlbums.length} CHAPTERS` : `${total} PHOTOS`;
    }

    const heroLeftCol = albumHeroBanner ? albumHeroBanner.querySelector(".hero-left-col") : null;
    const hwPlateEl = document.getElementById("heroHandwrittenPlate");
    if (heroLeftCol && hwPlateEl) {
      if (sub && sub.heroHandwrittenPlate) {
        hwPlateEl.src = sub.heroHandwrittenPlate;
        hwPlateEl.alt = `${album.titleEn} / ${sub.titleEn} · ${sub.titleCn}`;
        hwPlateEl.hidden = false;
        heroLeftCol.classList.add("has-handwritten-plate");
        heroLeftCol.classList.toggle("keep-hw-meta", Boolean(sub.heroHandwrittenKeepMeta));
      } else {
        hwPlateEl.hidden = true;
        hwPlateEl.removeAttribute("src");
        heroLeftCol.classList.remove("has-handwritten-plate", "keep-hw-meta");
      }
    }

    detailView.dataset.albumId = album.id;
    detailView.classList.toggle("is-korea-dark", Boolean(album.heroLiveMode));
    document.body.classList.toggle("is-korea-dark-body", Boolean(album.heroLiveMode));
    detailView.classList.toggle("is-split-vertical", Boolean(album.heroVideo && album.heroVideoOrientation === "vertical"));
    albumHeroBanner.classList.toggle("is-live-cinema", Boolean(album.heroLiveMode));
    if (heroLiveControls) heroLiveControls.hidden = !album.heroLiveMode;
    if (albumPlayerCard) albumPlayerCard.hidden = Boolean(album.heroLiveMode);
    renderHeroLiveSwitcher(album);

    if (album.heroLiveMode && heroBgVideo) {
      clearAmbientHeroCanvas();
      stopHeroVideoColorSampler(false);
      albumHeroBanner.classList.add("has-hero-video");
      albumHeroBanner.classList.remove("no-art");
      heroArtCol.hidden = true;
      if (heroBgImg) heroBgImg.hidden = true;
      heroBgVideo.hidden = false;
      heroBgVideo.loop = !(Array.isArray(album.heroLiveVideos) && album.heroLiveVideos.length > 1);
      const lv = getActiveLiveVideo(album);
      if (lv && lv.poster) heroBgVideo.poster = cosUrl(lv.poster);
      else heroBgVideo.removeAttribute("poster");
      const srcUrl = resolveLiveVideoSrc(lv, album.heroVideo);
      if (heroBgVideo.getAttribute("src") !== srcUrl) {
        if (USE_COS_MEDIA) heroBgVideo.crossOrigin = "anonymous";
        heroBgVideo.src = srcUrl;
      }
      startLiveStageGlowSampler((lv && lv.fallbackAccent) || album.heroLiveAccent || "#FF3B4E");
      syncHeroLiveControlsUI();
    } else if (album.heroVideo && heroBgVideo) {
      heroBgVideo.removeAttribute("poster");
      ambientCanvasRgb = null;
      albumHeroBanner.classList.add("has-hero-video");
      albumHeroBanner.classList.remove("no-art");
      detailView.classList.add("is-ambient-hero");
      const initTl = sampleHeroTimelineRgb(album.id, heroBgVideo.currentTime || 0);
      if (initTl) applyAmbientPageCanvasFromRgb(initTl.r, initTl.g, initTl.b, initTl.r, initTl.g, initTl.b, false);
      heroArtCol.hidden = true;
      if (heroBgImg) heroBgImg.hidden = true;
      heroBgVideo.hidden = false;
      heroBgVideo.loop = true;
      heroBgVideo.muted = true;
      const resolvedHeroVid = cosUrl(album.heroVideo);
      if (heroBgVideo.getAttribute("src") !== resolvedHeroVid) {
        if (USE_COS_MEDIA) heroBgVideo.crossOrigin = "anonymous";
        heroBgVideo.src = resolvedHeroVid;
      }
      startHeroVideoColorSampler();
    } else if (album.heroImage && heroBgImg) {
      ambientCanvasRgb = null;
      stopHeroVideoColorSampler();
      albumHeroBanner.classList.add("has-hero-video");
      albumHeroBanner.classList.remove("no-art");
      detailView.classList.add("is-ambient-hero");
      const initTl = sampleHeroTimelineRgb(album.id, 0);
      if (initTl) applyAmbientPageCanvasFromRgb(initTl.r, initTl.g, initTl.b, initTl.r, initTl.g, initTl.b, false);
      heroArtCol.hidden = true;
      if (heroBgVideo) heroBgVideo.hidden = true;
      releaseVideo(heroBgVideo);
      heroBgImg.hidden = false;
      const resolvedHeroImg = cosUrl(album.heroImage);
      if (USE_COS_MEDIA) heroBgImg.crossOrigin = "anonymous";
      heroBgImg.onload = () => applyAdaptiveHeroColorsFromSource(heroBgImg);
      if (heroBgImg.getAttribute("src") !== resolvedHeroImg) {
        heroBgImg.src = resolvedHeroImg;
      } else {
        applyAdaptiveHeroColorsFromSource(heroBgImg);
      }
    } else {
      clearAmbientHeroCanvas();
      stopHeroVideoColorSampler();
      albumHeroBanner.classList.remove("has-hero-video");
      if (heroBgVideo) heroBgVideo.hidden = true;
      releaseVideo(heroBgVideo);
      if (heroBgImg) heroBgImg.hidden = true;
      if (album.headerArt) {
        heroArtCol.hidden = false;
        heroArtImg.src = cosUrl(album.headerArt);
        heroArtImg.alt = `${album.titleEn} 主题插画`;
        const meta = album.artMeta || {};
        if (heroArtFig) heroArtFig.textContent = meta.fig || `FIG. ${String(activeAlbumIdx + 1).padStart(2, "0")} · ${album.location}`;
        if (heroArtMetaLeft) heroArtMetaLeft.textContent = meta.sub || "VECTOR BLUEPRINT · ARCHIVE";
        if (typeof syncHeroArtCodeWave === "function") syncHeroArtCodeWave(album);
        albumHeroBanner.classList.remove("no-art");
      } else {
        heroArtCol.hidden = true;
        albumHeroBanner.classList.add("no-art");
      }
    }

    if (album.subAlbums && album.subAlbums.length) {
      subalbumsSection.hidden = false;
      subalbumsGrid.innerHTML = "";
      album.subAlbums.forEach((s) => {
        const card = document.createElement("button");
        card.type = "button";
        card.dataset.subId = s.id;
        card.className = `subalbum-card ${activeSubAlbumId === s.id ? "is-active" : ""}`;
        const hwTitleKey = `ch-title-${s.id}`;
        const hwSubKey = `ch-sub-${s.id}`;
        const useCardHw = isUrumqiHw && URUMQI_HW_ASSETS[hwTitleKey] && URUMQI_HW_ASSETS[hwSubKey];
        card.innerHTML = useCardHw
          ? `
            <div class="subalbum-thumb"><img src="${cosUrl(s.cover)}" alt="${escapeHtml(s.titleCn)}" loading="lazy" /></div>
            <div class="subalbum-info">
              <strong>${makeHwInkHtml(hwTitleKey, s.titleEn, "hw-ink--card-title")}</strong>
              <span class="subalbum-hw-subline">${makeHwInkHtml(hwSubKey, s.titleCn, "hw-ink--card-sub", false)}<em class="subalbum-hw-count">· ${s.photos.length}</em></span>
            </div>
          `
          : `
            <div class="subalbum-thumb"><img src="${cosUrl(s.cover)}" alt="${escapeHtml(s.titleCn)}" loading="lazy" /></div>
            <div class="subalbum-info"><strong>${escapeHtml(s.titleEn)}</strong><span>${escapeHtml(s.titleCn)} · ${s.photos.length}</span></div>
          `;
        const warmFirstPhoto = () => {
          if (s.photos && s.photos.length) prefetchAlbumPhoto(s.photos[0]);
        };
        card.addEventListener("pointerenter", warmFirstPhoto, { passive: true });
        card.addEventListener("touchstart", warmFirstPhoto, { passive: true });
        card.addEventListener("click", () => {
          activeSubAlbumId = s.id;
          activeCarouselIdx = 0;
          selectedPinnedId = null;
          renderAlbumDetail();
        });
        subalbumsGrid.appendChild(card);
      });
    } else {
      subalbumsSection.hidden = true;
    }

    if (sub) currentPhotosFlat = [...sub.photos];
    else if (!album.subAlbums) currentPhotosFlat = [...(album.photos || [])];
    else currentPhotosFlat = [];

    activeCarouselIdx = clamp(activeCarouselIdx, 0, Math.max(0, currentPhotosFlat.length - 1));

    renderZeroCropPhotobook();
    syncNextChapterCueHighlight();
    renderStickerDrawer(album);
    renderDiaryAndStickers();
    renderGuestbook();
  }

  function stepAlbumCarousel(delta) {
    if (!currentPhotosFlat.length) return;
    const nextIdx = activeCarouselIdx + delta;
    if (nextIdx >= currentPhotosFlat.length) {
      const nextInfo = getNextChapterInfo();
      if (nextInfo && nextInfo.type === "chapter") {
        activeSubAlbumId = nextInfo.sub.id;
        activeCarouselIdx = 0;
        selectedPinnedId = null;
        renderAlbumDetail();
        showToast(`已切换至下一章 · ${nextInfo.sub.titleEn}`);
      } else if (nextInfo && nextInfo.type === "album") {
        openAlbumDetail(nextInfo.albumIdx, null);
        showToast(`已切换至下一个相册 · ${nextInfo.album.titleEn}`);
      }
      return;
    }
    if (nextIdx < 0) return;
    lastCarouselDir = delta >= 0 ? 1 : -1;
    activeCarouselIdx = nextIdx;
    renderZeroCropPhotobook();
    syncNextChapterCueHighlight();
  }

  const prefetchedAlbumPhotos = new Set();
  function prefetchAlbumPhoto(src) {
    if (!src || /\.mp4$/i.test(src) || prefetchedAlbumPhotos.has(src)) return;
    if (prefetchedAlbumPhotos.size > 36) {
      const first = prefetchedAlbumPhotos.values().next().value;
      if (first) prefetchedAlbumPhotos.delete(first);
    }
    prefetchedAlbumPhotos.add(src);
    const img = new Image();
    img.decoding = "async";
    img.src = cosUrl(src);
  }

  function renderZeroCropPhotobook() {
    releaseVideo(photobookWall.querySelector("video"));
    const album = ALBUMS[activeAlbumIdx];
    const sub = album.subAlbums && activeSubAlbumId
      ? album.subAlbums.find((s) => s.id === activeSubAlbumId)
      : null;

    photobookWall.innerHTML = "";

    // Chapter-First Gate: Do NOT dump all photos before the visitor selects a chapter!
    if (album.subAlbums && album.subAlbums.length && !sub) {
      const isUrumqiHw = album.id === "urumqi";
      const gate = document.createElement("div");
      gate.className = "pb-chapter-gate";
      gate.innerHTML = isUrumqiHw ? `
        <div class="pb-gate-icon" aria-hidden="true">◎</div>
        <h3 class="pb-gate-title">${makeHwInkHtml("ui-umq-gate-title", "点击上方任意小相册，展开悬浮画册浏览", "hw-ink--umq-gate-title")}</h3>
        <p class="pb-gate-sub">${makeHwInkHtml("ui-umq-gate-sub", `${album.titleEn} · ${album.subAlbums.length} CHAPTERS · SELECT A ROLL TO BEGIN`, "hw-ink--umq-gate-sub")}</p>
        <div class="pb-gate-pills"></div>
      ` : `
        <div class="pb-gate-icon" aria-hidden="true">◎</div>
        <h3 class="pb-gate-title">点击上方任意小相册，展开悬浮画册浏览</h3>
        <p class="pb-gate-sub">${escapeHtml(album.titleEn)} · ${album.subAlbums.length} CHAPTERS · SELECT A ROLL TO BEGIN</p>
        <div class="pb-gate-pills"></div>
      `;
      const pillsWrap = gate.querySelector(".pb-gate-pills");
      album.subAlbums.forEach((s, idx) => {
        const pill = document.createElement("button");
        pill.type = "button";
        pill.className = "pb-gate-pill";
        if (isUrumqiHw && URUMQI_HW_ASSETS[`ch-title-${s.id}`]) {
          pill.classList.add("pb-gate-pill--hw");
          pill.innerHTML = `<span class="pb-gate-pill-num">${String(idx + 1).padStart(2, "0")} ·</span>${makeHwInkHtml(`ch-title-${s.id}`, s.titleEn, "hw-ink--gate-pill")}<span class="pb-gate-pill-cnt">(${s.photos.length})</span>`;
        } else {
          pill.textContent = `${String(idx + 1).padStart(2, "0")} · ${s.titleEn} (${s.photos.length})`;
        }
        pill.addEventListener("click", () => {
          activeSubAlbumId = s.id;
          activeCarouselIdx = 0;
          selectedPinnedId = null;
          renderAlbumDetail();
        });
        pillsWrap.appendChild(pill);
      });
      photobookWall.appendChild(gate);
      return;
    }

    if (!currentPhotosFlat.length) return;

    const idx = clamp(activeCarouselIdx, 0, currentPhotosFlat.length - 1);
    const src = currentPhotosFlat[idx];
    const prevSrc = idx > 0 ? currentPhotosFlat[idx - 1] : null;
    const nextSrc = idx < currentPhotosFlat.length - 1 ? currentPhotosFlat[idx + 1] : null;
    if (nextSrc) prefetchAlbumPhoto(nextSrc);
    if (idx + 2 < currentPhotosFlat.length) prefetchAlbumPhoto(currentPhotosFlat[idx + 2]);
    if (prevSrc) prefetchAlbumPhoto(prevSrc);
    const isVideo = /\.mp4$/i.test(src);
    const notesStore = loadStore(PHOTO_NOTES_KEY);
    const savedNote = notesStore[src] || "";
    const isLastPhoto = idx === currentPhotosFlat.length - 1;
    const nextInfo = isLastPhoto ? getNextChapterInfo() : null;

    const wrap = document.createElement("div");
    wrap.className = "pb-carousel";

    const buildCardInner = (pSrc, isGhost) => {
      const url = cosUrl(pSrc);
      if (/\.mp4$/i.test(pSrc)) {
        if (isGhost) return `<div class="pb-ghost-video">▶ CLIP</div>`;
        return `<video src="${url}" controls playsinline preload="metadata"></video><span class="video-badge-pill">LIVE VIDEO</span>`;
      }
      return `<img src="${url}" fetchpriority="${isGhost ? 'low' : 'high'}" decoding="async" alt="${escapeHtml(sub ? sub.titleCn : album.titleCn)}" draggable="false" />`;
    };

    const prevCardHtml = prevSrc
      ? `<div class="pb-float-card pb-float-card--prev" id="pbGhostPrev" title="上一张">${buildCardInner(prevSrc, true)}</div>`
      : "";
    const nextCardHtml = nextSrc
      ? `<div class="pb-float-card pb-float-card--next" id="pbGhostNext" title="下一张">${buildCardInner(nextSrc, true)}</div>`
      : "";

    const isUrumqiHw = Boolean(album && album.id === "urumqi");
    const barTitleKey = sub ? `ch-title-${sub.id}` : "";
    const barSubKey = sub ? `ch-sub-${sub.id}` : "";
    const useBarHw = isUrumqiHw && URUMQI_HW_ASSETS[barTitleKey] && URUMQI_HW_ASSETS[barSubKey];
    wrap.innerHTML = `
      <div class="pb-carousel-head">
        <div class="pb-carousel-title">
          ${useBarHw
            ? `<strong>${makeHwInkHtml(barTitleKey, sub.titleEn, "hw-ink--bar-title")}</strong><span>${makeHwInkHtml(barSubKey, sub.titleCn, "hw-ink--bar-sub")}</span>`
            : `<strong>${escapeHtml(sub ? sub.titleEn : album.titleEn)}</strong><span>${escapeHtml(sub ? sub.titleCn : album.titleCn)}</span>`
          }
        </div>
        <span class="pb-carousel-counter">${String(idx + 1).padStart(2, "0")} / ${String(currentPhotosFlat.length).padStart(2, "0")}</span>
      </div>

      <div class="pb-stage" id="pbStage">
        <button type="button" class="pb-nav-arrow pb-nav-arrow--prev" id="pbPrevBtn" aria-label="上一张" ${idx <= 0 ? "disabled" : ""}>‹</button>
        <div class="pb-float-deck" id="pbFloatDeck">
          ${prevCardHtml}
          <div class="pb-float-card pb-float-card--active" id="pbActiveCard" style="--enter-from:${lastCarouselDir > 0 ? "52px" : "-52px"}">
            ${buildCardInner(src, false)}
          </div>
          ${nextCardHtml}
        </div>
        <button type="button" class="pb-nav-arrow pb-nav-arrow--next" id="pbNextBtn" aria-label="${isLastPhoto && nextInfo ? "进入下一章" : "下一张"}" ${isLastPhoto && !nextInfo ? "disabled" : ""}>›</button>
        <button type="button" class="photo-note-trigger">${savedNote ? "编辑备注" : "+ 添加备注"}</button>
      </div>

      ${isLastPhoto && nextInfo ? (isUrumqiHw ? `
        <div class="pb-next-chapter-cue pb-next-chapter-cue--paper-note" id="pbNextChapterCue">
          <button type="button" class="pb-paper-note-btn" id="pbCueGoBtn" aria-label="${nextInfo.type === "chapter"
            ? `至下一章 · ${escapeHtml(nextInfo.sub.titleEn)}`
            : `下一个相册 · ${escapeHtml(nextInfo.album.titleEn)}`}" title="${nextInfo.type === "chapter"
            ? `至下一章 · ${escapeHtml(nextInfo.sub.titleEn)}`
            : `下一个相册 · ${escapeHtml(nextInfo.album.titleEn)}`}">
            ${nextInfo.type === "chapter"
              ? makeHwInkHtml("ui-to-next-chapter", "至下一章", "hw-ink--paper-note-ch")
              : makeHwInkHtml("ui-to-next-album", "继续前往下一个相册", "hw-ink--paper-note-al")}
          </button>
        </div>
      ` : `
        <div class="pb-next-chapter-cue" id="pbNextChapterCue">
          <span class="pb-cue-text">${nextInfo.type === "chapter"
            ? `已浏览至本章最后一张 · 上方「${escapeHtml(nextInfo.sub.titleEn)}」已为你点亮`
            : `本章已全部看完 · 继续前往下一个相册`}</span>
          <button type="button" class="pb-cue-btn" id="pbCueGoBtn">${nextInfo.type === "chapter"
            ? `下一章 · ${escapeHtml(nextInfo.sub.titleEn)} →`
            : `下一个相册 · ${escapeHtml(nextInfo.album.titleEn)} →`}</button>
        </div>
      `) : ""}

      <div class="pb-frame-foot">
        <div class="photo-user-note" ${savedNote ? "" : "hidden"}>${escapeHtml(savedNote)}</div>
        <div class="photo-note-editor" hidden>
          <input type="text" value="${escapeHtml(savedNote)}" placeholder="写下这张照片的记忆（留空则隐藏）" maxlength="120" />
          <button type="button">保存</button>
        </div>
      </div>

      <div class="pb-filmstrip" id="pbFilmstrip" aria-label="本章照片缩略条"></div>
    `;

    const stage = wrap.querySelector("#pbStage");
    const activeCard = wrap.querySelector("#pbActiveCard");
    const ghostPrev = wrap.querySelector("#pbGhostPrev");
    const ghostNext = wrap.querySelector("#pbGhostNext");
    const prevBtn = wrap.querySelector("#pbPrevBtn");
    const nextBtn = wrap.querySelector("#pbNextBtn");
    const cueGoBtn = wrap.querySelector("#pbCueGoBtn");
    const noteTrigger = wrap.querySelector(".photo-note-trigger");
    const noteDisplay = wrap.querySelector(".photo-user-note");
    const noteEditor = wrap.querySelector(".photo-note-editor");
    const noteInput = noteEditor.querySelector("input");
    const noteSaveBtn = noteEditor.querySelector("button");
    const filmstrip = wrap.querySelector("#pbFilmstrip");

    prevBtn.addEventListener("click", (e) => { e.stopPropagation(); stepAlbumCarousel(-1); });
    nextBtn.addEventListener("click", (e) => { e.stopPropagation(); stepAlbumCarousel(1); });
    if (ghostPrev) ghostPrev.addEventListener("click", (e) => { e.stopPropagation(); stepAlbumCarousel(-1); });
    if (ghostNext) ghostNext.addEventListener("click", (e) => { e.stopPropagation(); stepAlbumCarousel(1); });
    if (cueGoBtn && nextInfo) {
      cueGoBtn.addEventListener("click", () => stepAlbumCarousel(1));
    }

    // Airy floating 3D micro-tilt on hover + real-time follow drag-to-glide!
    let dragStartX = null;
    let dragMoved = 0;
    stage.addEventListener("pointermove", (e) => {
      if (dragStartX !== null) {
        const dx = e.clientX - dragStartX;
        dragMoved = Math.abs(dx);
        stage.style.setProperty("--drag-x", `${clamp(dx, -160, 160).toFixed(1)}px`);
        return;
      }
      if (!activeCard || isVideo) return;
      const rect = stage.getBoundingClientRect();
      const nx = clamp((e.clientX - rect.left) / rect.width, 0, 1) - 0.5;
      const ny = clamp((e.clientY - rect.top) / rect.height, 0, 1) - 0.5;
      activeCard.style.setProperty("--tilt-y", `${(nx * 6.5).toFixed(2)}deg`);
      activeCard.style.setProperty("--tilt-x", `${(-ny * 5.0).toFixed(2)}deg`);
    });
    stage.addEventListener("pointerleave", () => {
      if (activeCard) {
        activeCard.style.setProperty("--tilt-x", "0deg");
        activeCard.style.setProperty("--tilt-y", "0deg");
      }
      if (dragStartX !== null) {
        dragStartX = null;
        stage.classList.remove("is-dragging");
        stage.style.setProperty("--drag-x", "0px");
      }
    });
    stage.addEventListener("pointerdown", (e) => {
      if (e.target.closest("button, video")) return;
      dragStartX = e.clientX;
      dragMoved = 0;
      stage.classList.add("is-dragging");
    });
    stage.addEventListener("pointerup", (e) => {
      if (dragStartX === null) return;
      const dx = e.clientX - dragStartX;
      dragStartX = null;
      stage.classList.remove("is-dragging");
      stage.style.setProperty("--drag-x", "0px");
      if (Math.abs(dx) > 48) {
        stepAlbumCarousel(dx < 0 ? 1 : -1);
      }
    });

    if (isVideo) {
      const vidEl = activeCard.querySelector("video");
      if (vidEl) {
        vidEl.addEventListener("play", () => {
          if (!bgmAudio.paused) bgmAudio.pause();
          if (!shelfAudio.paused) pauseShelfTrack(false);
          if (!albumAudio.paused) pauseAlbumTrack(false);
        });
        vidEl.addEventListener("pause", () => resumeTimelessIfAllowed());
        vidEl.addEventListener("ended", () => resumeTimelessIfAllowed());
      }
    } else {
      const imgEl = activeCard.querySelector("img");
      if (imgEl) {
        imgEl.addEventListener("click", () => {
          if (dragMoved < 8) openPhotoLightbox(idx);
        });
      }
    }

    const openEditor = (e) => {
      e.stopPropagation();
      if (!isOwnerMode) return;
      noteEditor.hidden = false;
      noteDisplay.hidden = true;
      noteInput.focus();
    };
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

    // Build clickable contact-sheet thumbnail rail
    currentPhotosFlat.forEach((pSrc, pIdx) => {
      const tb = document.createElement("button");
      tb.type = "button";
      tb.className = "pb-thumb-btn" + (pIdx === idx ? " is-active" : "");
      tb.setAttribute("aria-label", `第 ${pIdx + 1} 张`);
      const isVidThumb = /\.mp4$/i.test(pSrc);
      tb.innerHTML = isVidThumb
        ? `<span class="pb-thumb-vid">▶</span>`
        : `<img src="${previewSrc(pSrc)}" alt="" decoding="async" loading="lazy" fetchpriority="low" />`;
      tb.addEventListener("click", () => {
        activeCarouselIdx = pIdx;
        renderZeroCropPhotobook();
        syncNextChapterCueHighlight();
      });
      filmstrip.appendChild(tb);
    });

    photobookWall.appendChild(wrap);

    // Center active thumbnail smoothly in the contact-sheet strip
    const activeThumb = filmstrip.querySelector(".pb-thumb-btn.is-active");
    if (activeThumb) {
      activeThumb.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }

  if (subalbumAllBtn) {
    subalbumAllBtn.addEventListener("click", () => { activeSubAlbumId = null; activeCarouselIdx = 0; selectedPinnedId = null; renderAlbumDetail(); });
  }
  backGalleryBtn.addEventListener("click", closeAlbumDetail);
  closeProjectBtn.addEventListener("click", closeAlbumDetail);
  detailPrevBtn.addEventListener("click", () => openAlbumDetail(activeAlbumIdx - 1, null));
  detailNextBtn.addEventListener("click", () => openAlbumDetail(activeAlbumIdx + 1, null));

  // ------------------------------------------------------------------------
  // 10. UNIFIED DIARY, POP-OUT STICKERS, GOOGLE BLOBS & GUESTBOOK (Null-safe when sidebar omitted)
  // ------------------------------------------------------------------------
  function closePopDrawers() {
    if (emojiDrawer) emojiDrawer.hidden = true;
    if (stickerDrawer) stickerDrawer.hidden = true;
    if (gbEmojiPopover) gbEmojiPopover.hidden = true;
    if (toggleEmojiDrawerBtn) {
      toggleEmojiDrawerBtn.classList.remove("is-open");
      toggleEmojiDrawerBtn.setAttribute("aria-expanded", "false");
    }
    if (toggleStickerDrawerBtn) {
      toggleStickerDrawerBtn.classList.remove("is-open");
      toggleStickerDrawerBtn.setAttribute("aria-expanded", "false");
    }
  }

  if (toggleEmojiDrawerBtn && emojiDrawer) {
    toggleEmojiDrawerBtn.addEventListener("click", () => {
      const willOpen = emojiDrawer.hidden;
      closePopDrawers();
      if (willOpen) { emojiDrawer.hidden = false; toggleEmojiDrawerBtn.classList.add("is-open"); toggleEmojiDrawerBtn.setAttribute("aria-expanded", "true"); }
    });
  }
  if (toggleStickerDrawerBtn && stickerDrawer) {
    toggleStickerDrawerBtn.addEventListener("click", () => {
      const willOpen = stickerDrawer.hidden;
      closePopDrawers();
      if (willOpen) { stickerDrawer.hidden = false; toggleStickerDrawerBtn.classList.add("is-open"); toggleStickerDrawerBtn.setAttribute("aria-expanded", "true"); }
    });
  }

  function initEmojiDrawer() {
    if (!emojiCategoryTabs || !emojiDrawerBody) return;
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

    if (gbEmojiPopover && gbMessage) {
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
  }

  function renderEmojiDrawerBody() {
    if (!emojiDrawerBody) return;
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
        btn.addEventListener("click", () => { if (diaryTextarea) { insertAtCursor(diaryTextarea, em); persistDiaryText(); } });
        emojiDrawerBody.appendChild(btn);
      });
    }
  }

  function insertAtCursor(textarea, text) {
    if (!textarea) return;
    const start = textarea.selectionStart ?? textarea.value.length;
    const end = textarea.selectionEnd ?? textarea.value.length;
    textarea.value = textarea.value.slice(0, start) + text + textarea.value.slice(end);
    textarea.focus();
    textarea.selectionStart = textarea.selectionEnd = start + text.length;
  }

  function renderStickerDrawer(album) {
    if (!stickerDrawerGrid || !stickerDrawerLabel) return;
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
    if (!diaryTextarea) return;
    const store = loadStore(DIARY_KEY);
    store[getScopeKey()] = diaryTextarea.value;
    saveStore(DIARY_KEY, store);
    if (diarySaveIndicator) diarySaveIndicator.textContent = "已保存";
  }

  if (diaryTextarea) {
    diaryTextarea.addEventListener("input", () => {
      if (!isOwnerMode) return;
      if (diarySaveIndicator) diarySaveIndicator.textContent = "保存中...";
      autoGrowDiary();
      clearTimeout(diarySaveTimer);
      diarySaveTimer = setTimeout(persistDiaryText, 350);
    });
  }

  function autoGrowDiary() {
    if (!diaryTextarea || !diarySheet) return;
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
    if (!diarySheet) return;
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
    if (!diaryTextarea || !diaryScopePill) return;
    const scopeKey = getScopeKey();
    diaryScopePill.textContent = getScopeLabel();
    const diaryStore = loadStore(DIARY_KEY);
    diaryTextarea.value = diaryStore[scopeKey] !== undefined ? diaryStore[scopeKey] : getDefaultNoteForCurrentScope();
    if (diarySaveIndicator) diarySaveIndicator.textContent = "已自动保存";
    autoGrowDiary();
    renderPinnedLayer();
  }

  function renderPinnedLayer() {
    if (!diaryStickerLayer) return;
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

  function syncStickerEditBar() { if (stickerEditBar) stickerEditBar.hidden = !getPinnedItems().some((i) => i.id === selectedPinnedId); }
  if (diaryTextarea) {
    diaryTextarea.addEventListener("focus", () => {
      selectedPinnedId = null;
      if (diaryStickerLayer) diaryStickerLayer.querySelectorAll(".pinned-item").forEach((n) => n.classList.remove("is-selected"));
      syncStickerEditBar();
    });
  }

  function mutateSelectedSticker(fn) {
    if (!selectedPinnedId) return;
    savePinnedItems(fn(getPinnedItems()));
    renderPinnedLayer();
  }
  if (stRotL) stRotL.addEventListener("click", () => mutateSelectedSticker((l) => l.map((i) => i.id === selectedPinnedId ? { ...i, rot: (i.rot || 0) - 10 } : i)));
  if (stRotR) stRotR.addEventListener("click", () => mutateSelectedSticker((l) => l.map((i) => i.id === selectedPinnedId ? { ...i, rot: (i.rot || 0) + 10 } : i)));
  if (stSmall) stSmall.addEventListener("click", () => mutateSelectedSticker((l) => l.map((i) => i.id === selectedPinnedId ? { ...i, scale: clamp((i.scale || 1) - 0.12, 0.45, 2.2) } : i)));
  if (stBig) stBig.addEventListener("click", () => mutateSelectedSticker((l) => l.map((i) => i.id === selectedPinnedId ? { ...i, scale: clamp((i.scale || 1) + 0.12, 0.45, 2.2) } : i)));
  if (stTop) stTop.addEventListener("click", () => mutateSelectedSticker((l) => { const mz = l.reduce((m, i) => Math.max(m, i.z || 1), 1); return l.map((i) => i.id === selectedPinnedId ? { ...i, z: mz + 1 } : i); }));
  if (stDel) stDel.addEventListener("click", () => { mutateSelectedSticker((l) => l.filter((i) => i.id !== selectedPinnedId)); selectedPinnedId = null; syncStickerEditBar(); });
  if (resetStickersBtn) resetStickersBtn.addEventListener("click", () => { const s = loadStore(DIARY_STICKERS_KEY); delete s[getScopeKey()]; saveStore(DIARY_STICKERS_KEY, s); selectedPinnedId = null; renderPinnedLayer(); showToast("已重置本页贴纸"); });

  if (diaryPolaroidInput) {
    diaryPolaroidInput.addEventListener("change", async (e) => {
      const files = Array.from(e.target.files || []).filter((f) => f.type.startsWith("image/"));
      for (const f of files) {
        try { addPinnedItem({ type: "polaroid", src: await compressFileToDataUrl(f, 520) }); } catch {}
      }
      diaryPolaroidInput.value = "";
      if (files.length) showToast(`已贴入 ${files.length} 张生活拍立得`);
    });
  }

  // Guestbook
  if (toggleGbEmojiBtn && gbEmojiPopover) {
    toggleGbEmojiBtn.addEventListener("click", () => { gbEmojiPopover.hidden = !gbEmojiPopover.hidden; });
  }
  function formatNow() {
    const d = new Date(), p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
  }

  function renderGuestbook() {
    if (!guestbookList || !guestbookScopePill || !guestbookCountBadge) return;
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

  if (guestbookForm) {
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
      if (gbEmojiPopover) gbEmojiPopover.hidden = true;
      renderGuestbook();
      showToast("留言已发布");
    });
  }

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
    lightboxImg.src = cosUrl(src);
    lightboxCap.textContent = notesStore[src] || "";
    photoLightbox.hidden = false;
  }
  function closePhotoLightbox() { photoLightbox.hidden = true; }
  lightboxClose.addEventListener("click", closePhotoLightbox);
  photoLightbox.addEventListener("click", (e) => { if (e.target === photoLightbox) closePhotoLightbox(); });
  lightboxPrev.addEventListener("click", () => openPhotoLightbox(currentLightboxIdx - 1, -1));
  lightboxNext.addEventListener("click", () => openPhotoLightbox(currentLightboxIdx + 1, 1));

  function loadProfile() {
    const profile = { ...DEFAULT_PROFILE, ...loadStore(PROFILE_KEY) };
    if (profile.bio === "VISUAL ARCHIVE · MUSIC & FILM-TONED JOURNEYS") {
      profile.bio = DEFAULT_PROFILE.bio;
    }
    return profile;
  }
  function applyProfile(profile) {
    document.querySelectorAll("[data-editable]").forEach((el) => {
      const k = el.dataset.editable;
      if (profile[k] !== undefined) el.textContent = profile[k];
    });
    document.querySelectorAll("[data-editable-link]").forEach((el) => {
      const k = el.dataset.editableLink;
      if (profile[k]) el.setAttribute("href", profile[k]);
    });
    document.title = profile.name || "苹果气泡美式";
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

  // ------------------------------------------------------------------------
  // Friend Links (Shuiyuan Icon Entry + Modal + Owner Add/Delete)
  // ------------------------------------------------------------------------
  function normalizeFriendUrl(raw) {
    const s = String(raw || "").trim();
    if (!s) return "";
    return /^https?:\/\//i.test(s) ? s : `https://${s}`;
  }
  function getFriendHost(url) {
    try { return new URL(url).hostname.replace(/^www\./i, ""); } catch { return url; }
  }
  function loadFriendLinks() {
    const saved = loadStore(FRIEND_LINKS_KEY, null);
    if (Array.isArray(saved)) return saved;
    return DEFAULT_FRIEND_LINKS.map((item) => ({ ...item }));
  }
  function saveFriendLinks(list) {
    saveStore(FRIEND_LINKS_KEY, list);
  }
  function renderFriendLinks() {
    const links = loadFriendLinks();
    if (friendsCountLabel) {
      friendsCountLabel.textContent = links.length ? `${links.length} 位朋友的站点` : "朋友的个人网站";
    }
    if (sidebarFriendsList) {
      sidebarFriendsList.innerHTML = "";
      sidebarFriendsList.hidden = links.length === 0;
      links.forEach((item) => {
        const a = document.createElement("a");
        a.className = "friends-inline-chip";
        a.href = item.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.title = item.note ? `${item.name} · ${item.note}` : item.url;
        const labelSpan = document.createElement("span");
        labelSpan.textContent = item.name;
        const arrow = document.createElement("i");
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = "↗";
        a.append(labelSpan, arrow);
        sidebarFriendsList.appendChild(a);
      });
    }
    if (friendsModalList && friendsModalEmpty) {
      friendsModalList.innerHTML = "";
      friendsModalEmpty.hidden = links.length > 0;
      friendsModalList.hidden = links.length === 0;
      links.forEach((item) => {
        const card = document.createElement("div");
        card.className = "friend-card";

        const link = document.createElement("a");
        link.className = "friend-card-link";
        link.href = item.url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        const badge = document.createElement("span");
        badge.className = "friend-card-badge";
        badge.setAttribute("aria-hidden", "true");
        badge.textContent = (item.name || "F").slice(0, 1).toUpperCase();

        const body = document.createElement("span");
        body.className = "friend-card-body";
        const nameEl = document.createElement("strong");
        nameEl.className = "friend-card-name";
        nameEl.textContent = item.name;
        body.appendChild(nameEl);
        if (item.note) {
          const noteEl = document.createElement("span");
          noteEl.className = "friend-card-note";
          noteEl.textContent = item.note;
          body.appendChild(noteEl);
        }
        const hostEl = document.createElement("span");
        hostEl.className = "friend-card-host";
        hostEl.textContent = getFriendHost(item.url);
        body.appendChild(hostEl);

        const ext = document.createElement("i");
        ext.className = "friend-card-ext";
        ext.setAttribute("aria-hidden", "true");
        ext.textContent = "↗";

        link.append(badge, body, ext);
        card.appendChild(link);

        const delBtn = document.createElement("button");
        delBtn.type = "button";
        delBtn.className = "friend-card-del owner-only";
        delBtn.textContent = "移除";
        delBtn.addEventListener("click", () => {
          if (!isOwnerMode) return;
          const next = loadFriendLinks().filter((x) => x.id !== item.id);
          saveFriendLinks(next);
          renderFriendLinks();
          showToast(`已移除友链：${item.name}`);
        });
        card.appendChild(delBtn);

        friendsModalList.appendChild(card);
      });
    }
  }
  if (openFriendsModalBtn && friendsModal) {
    openFriendsModalBtn.addEventListener("click", () => {
      renderFriendLinks();
      friendsModal.hidden = false;
    });
  }
  if (addFriendForm) {
    addFriendForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!isOwnerMode) return;
      const fd = new FormData(addFriendForm);
      const name = String(fd.get("name") || "").trim();
      const url = normalizeFriendUrl(fd.get("url"));
      const note = String(fd.get("note") || "").trim();
      if (!name || !url) return;
      const next = loadFriendLinks();
      next.push({ id: `fl-${Date.now()}`, name, url, note });
      saveFriendLinks(next);
      addFriendForm.reset();
      renderFriendLinks();
      showToast(`已添加友链：${name}`);
    });
  }

  document.addEventListener("keydown", (e) => {
    if (document.getElementById("t9Viewer")?.open) return;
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
    if(currentRoom && !document.querySelector(".modal-backdrop:not([hidden])")){
      if(e.key==="Escape")switchRoom(sculptures.find(s=>s.room===currentRoom),false);
      if(!e.target.closest("input,textarea")&&(e.key==="ArrowRight"||e.key==="ArrowLeft")){
        e.preventDefault();
        const step=e.key==="ArrowRight"?1:-1;
        if(currentRoom===libraryRoom)positionBook(selectedBook+step);
        else (step>0?wheelNextBtn:wheelPrevBtn).click();
      }
      return;
    }
    if (!photoLightbox.hidden) {
      if (e.key === "Escape") closePhotoLightbox();
      if (e.key === "ArrowLeft") openPhotoLightbox(currentLightboxIdx - 1, -1);
      if (e.key === "ArrowRight") openPhotoLightbox(currentLightboxIdx + 1, 1);
    } else if (!detailView.hidden) {
      if (!e.target.closest("input, textarea, select") && activeSubAlbumId) {
        if (e.key === "ArrowLeft") { e.preventDefault(); stepAlbumCarousel(-1); }
        if (e.key === "ArrowRight") { e.preventDefault(); stepAlbumCarousel(1); }
      }
      if (e.key === "Escape") {
        [addAlbumModal, viewAlbumModal, addBookModal, viewBookModal, profileModal, friendsModal, lrcModal].forEach((m) => { if (m) m.hidden = true; });
      }
    } else if (!flowerSpotlight.hidden) {
      if (e.key === "Escape") flowerSpotlight.hidden = true;
      if (e.key === "ArrowLeft") openFlowerSpotlight(spotlightIdx - 1);
      if (e.key === "ArrowRight") openFlowerSpotlight(spotlightIdx + 1);
    } else if (e.key === "Escape") {
      [addAlbumModal, viewAlbumModal, addBookModal, viewBookModal, profileModal, friendsModal, lrcModal].forEach((m) => { if (m) m.hidden = true; });
      if (lilyOpenState && !transitionBusy) flowerBackHomeBtn.click();
    }
  });

  // ------------------------------------------------------------------------
  // 11.5 Album Header Illustration — Interactive 60fps Code-Wave Tech Overlay
  // ------------------------------------------------------------------------
  let heroArtFxEnabled = true;
  let heroArtConfig = {
    accent: [138, 182, 255],
    spark: [255, 82, 104],
    glyphs: "01/\\[]::+·Δƒ",
  };
  let heroArtMouse = { x: -999, y: -999, active: false, nx: 0.5, ny: 0.5 };
  let heroArtPulse = { x: 0.5, y: 0.5, start: -9999 };
  let heroArtRaf = 0;

  function syncHeroArtCodeWave(album) {
    const meta = (album && album.artMeta) || {};
    heroArtConfig = {
      accent: Array.isArray(meta.accent) ? meta.accent : [30, 91, 255],
      spark: Array.isArray(meta.spark) ? meta.spark : [230, 0, 35],
      glyphs: meta.glyphs || "01/\\[]::+·Δƒ",
    };
    heroArtPulse = { x: 0.5, y: 0.5, start: performance.now() };
    resizeHeroArtCanvas();
  }

  function resizeHeroArtCanvas() {
    if (!heroArtCanvas || !heroArtStage) return;
    const rect = heroArtStage.getBoundingClientRect();
    if (rect.width < 10 || rect.height < 10) return;
    const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth <= 768 ? 1.5 : 2);
    const w = Math.round(rect.width * dpr);
    const h = Math.round(rect.height * dpr);
    if (heroArtCanvas.width !== w || heroArtCanvas.height !== h) {
      heroArtCanvas.width = w;
      heroArtCanvas.height = h;
    }
  }

  function initHeroArtCodeWave() {
    if (!heroArtCanvas || !heroArtStage || !heroArtCol) return;
    const ctx = heroArtCanvas.getContext("2d");
    if (!ctx) return;

    if (heroArtFxBtn) {
      heroArtFxBtn.addEventListener("click", () => {
        heroArtFxEnabled = !heroArtFxEnabled;
        heroArtFxBtn.setAttribute("aria-pressed", String(heroArtFxEnabled));
        heroArtFxBtn.textContent = heroArtFxEnabled ? "CODE WAVE · ON" : "CODE WAVE · OFF";
        heroArtCol.classList.toggle("fx-off", !heroArtFxEnabled);
        if (heroArtFxEnabled) heroArtPulse = { x: 0.5, y: 0.5, start: performance.now() };
      });
    }

    heroArtStage.addEventListener("pointerenter", () => { heroArtMouse.active = true; });
    heroArtStage.addEventListener("pointerleave", () => {
      heroArtMouse.active = false;
      if (heroArtMetaRight) heroArtMetaRight.textContent = "HOVER TO MODULATE";
    });
    heroArtStage.addEventListener("pointermove", (e) => {
      const rect = heroArtStage.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const rx = clamp(e.clientX - rect.left, 0, rect.width);
      const ry = clamp(e.clientY - rect.top, 0, rect.height);
      heroArtMouse.x = rx;
      heroArtMouse.y = ry;
      heroArtMouse.nx = rx / rect.width;
      heroArtMouse.ny = ry / rect.height;
      heroArtMouse.active = true;
      if (heroArtMetaRight) {
        heroArtMetaRight.textContent = `X:${String(Math.round(rx)).padStart(3, "0")} · Y:${String(Math.round(ry)).padStart(3, "0")}`;
      }
    });
    heroArtStage.addEventListener("click", (e) => {
      const rect = heroArtStage.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      heroArtPulse = {
        x: clamp((e.clientX - rect.left) / rect.width, 0, 1),
        y: clamp((e.clientY - rect.top) / rect.height, 0, 1),
        start: performance.now(),
      };
    });

    if (typeof ResizeObserver !== "undefined") {
      new ResizeObserver(resizeHeroArtCanvas).observe(heroArtStage);
    }
    window.addEventListener("resize", resizeHeroArtCanvas);

    function drawFrame(ts) {
      heroArtRaf = requestAnimationFrame(drawFrame);
      if (document.hidden || detailView.hidden || heroArtCol.hidden || !heroArtFxEnabled) return;
      resizeHeroArtCanvas();
      const cw = heroArtCanvas.width;
      const ch = heroArtCanvas.height;
      if (cw < 20 || ch < 20) return;

      const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth <= 768 ? 1.5 : 2);
      const w = cw / dpr;
      const h = ch / dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const t = ts * 0.001;
      const [ar, ag, ab] = heroArtConfig.accent;
      const [sr, sg, sb] = heroArtConfig.spark;
      const glyphs = heroArtConfig.glyphs;
      const gLen = glyphs.length;

      // 1. Subtle architectural precision corner ticks
      ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, 0.22)`;
      ctx.lineWidth = 0.85;
      const m = 6;
      const k = 9;
      ctx.beginPath();
      ctx.moveTo(m, m + k); ctx.lineTo(m, m); ctx.lineTo(m + k, m);
      ctx.moveTo(w - m - k, m); ctx.lineTo(w - m, m); ctx.lineTo(w - m, m + k);
      ctx.moveTo(m, h - m - k); ctx.lineTo(m, h - m); ctx.lineTo(m + k, h - m);
      ctx.moveTo(w - m - k, h - m); ctx.lineTo(w - m, h - m); ctx.lineTo(w - m, h - m - k);
      ctx.stroke();

      // 2. Sweeping diagonal code-scan wave + mouse magnetic ripple + click pulse
      const cellX = 15;
      const cellY = 14;
      const cols = Math.floor(w / cellX);
      const rows = Math.floor(h / cellY);
      const scanPos = ((t * 0.24) % 1.65) - 0.32;
      const pulseAge = (ts - heroArtPulse.start) * 0.001;
      const pulseActive = pulseAge >= 0 && pulseAge < 1.35;
      const pulseRad = pulseAge * Math.max(w, h) * 0.95;

      ctx.font = '600 9px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (let r = 0; r < rows; r++) {
        const y = (r + 0.5) * cellY;
        const ny = y / h;
        for (let c = 0; c < cols; c++) {
          const x = (c + 0.5) * cellX;
          const nx = x / w;

          // Ambient diagonal code scan band
          const diag = nx * 0.82 + ny * 0.36;
          const scanDist = Math.abs(diag - scanPos);
          let energy = scanDist < 0.13 ? (1 - scanDist / 0.13) * 0.58 : 0;

          // Subtle floating wave interference near edges
          const wave = Math.sin(nx * 9.5 - t * 1.9 + ny * 4.2) * Math.cos(ny * 7.5 + t * 1.1);
          if (wave > 0.72) energy = Math.max(energy, (wave - 0.72) * 0.95);

          let sparkMix = 0;

          // Mouse-reactive magnetic code wave ripple
          if (heroArtMouse.active) {
            const dx = x - heroArtMouse.x;
            const dy = y - heroArtMouse.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 126) {
              const falloff = 1 - dist / 126;
              const ring = 0.5 + 0.5 * Math.sin(dist * 0.095 - t * 6.8);
              const mouseBoost = falloff * (0.45 + 0.55 * ring);
              if (mouseBoost > energy) energy = mouseBoost;
              sparkMix = Math.max(sparkMix, falloff * ring * 0.75);
            }
          }

          // Click / album-switch sonar code pulse
          if (pulseActive) {
            const pdx = x - heroArtPulse.x * w;
            const pdy = y - heroArtPulse.y * h;
            const pdist = Math.hypot(pdx, pdy);
            const band = Math.abs(pdist - pulseRad);
            if (band < 38) {
              const pFade = (1 - pulseAge / 1.35) * (1 - band / 38);
              energy = Math.max(energy, pFade * 0.95);
              sparkMix = Math.max(sparkMix, pFade * 0.65);
            }
          }

          if (energy < 0.08) continue;

          // Sparse rhythmic mask so the fine-line blueprint underneath always stays crystal clear
          const hash = Math.sin(c * 12.9898 + r * 78.233 + Math.floor(t * 7.5) * 0.7) * 43758.5453;
          const frac = hash - Math.floor(hash);
          if (!heroArtMouse.active && !pulseActive && frac > 0.56) continue;

          const charIdx = Math.floor((frac * 97 + Math.floor(t * 6) + c + r) % gLen);
          const chStr = glyphs[charIdx];
          const cr = Math.round(ar + (sr - ar) * sparkMix);
          const cg = Math.round(ag + (sg - ag) * sparkMix);
          const cb = Math.round(ab + (sb - ab) * sparkMix);
          const alpha = clamp(energy * 0.68, 0, 0.78);
          ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${alpha.toFixed(3)})`;
          ctx.fillText(chStr, x, y);
        }
      }

      // 3. Hair-thin scanning beam & cursor targeting reticle
      if (scanPos > -0.15 && scanPos < 1.25) {
        const sx = scanPos * w * 1.15;
        const grad = ctx.createLinearGradient(sx - 28, 0, sx + 28, h * 0.35);
        grad.addColorStop(0, `rgba(${ar}, ${ag}, ${ab}, 0)`);
        grad.addColorStop(0.5, `rgba(${ar}, ${ag}, ${ab}, 0.09)`);
        grad.addColorStop(1, `rgba(${ar}, ${ag}, ${ab}, 0)`);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      if (heroArtMouse.active) {
        ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, 0.18)`;
        ctx.lineWidth = 0.75;
        ctx.beginPath();
        ctx.moveTo(heroArtMouse.x, 0); ctx.lineTo(heroArtMouse.x, h);
        ctx.moveTo(0, heroArtMouse.y); ctx.lineTo(w, heroArtMouse.y);
        ctx.stroke();

        ctx.strokeStyle = `rgba(${sr}, ${sg}, ${sb}, 0.52)`;
        ctx.beginPath();
        ctx.arc(heroArtMouse.x, heroArtMouse.y, 7 + Math.sin(t * 6) * 1.5, 0, Math.PI * 2);
        ctx.stroke();
      }
    }

    heroArtRaf = requestAnimationFrame(drawFrame);
  }

  // ------------------------------------------------------------------------
  // 12. Boot (Auto-Start Timeless BGM + Live ASCII Camera + 3D Photo Flower!)
  // ------------------------------------------------------------------------
  applyProfile(loadProfile());
  renderFriendLinks();
  applyOwnerMode(false);
  const initialAlbums = getShelfAlbums();
  const startIdx = Math.max(0, initialAlbums.findIndex((x) => x.id === "al-modusvivendi"));
  const startAlbum = initialAlbums[startIdx] || initialAlbums[0];
  if (initialAlbums.length) {
    const startAngle = -((360 / initialAlbums.length) * startIdx);
    wheelRotY = startAngle;
    targetRotY = startAngle;
  }
  document.getElementById("albumTotal").textContent=initialAlbums.length+" ALBUMS";
  document.getElementById("bookTotal").textContent=getShelfBooks().length+" BOOKS";
  if(startAlbum)activeShelfTrackId=startAlbum.id;
  setupObjects();
  initAsciiFilmCamera();
  initHeroArtCodeWave();
  initEmojiDrawer();
  syncBgmUI();
  // Immediately attempt to auto-start Timeless BGM on site load (with first-gesture fallback above)
  resumeTimelessIfAllowed();
  const camWrapEl = document.getElementById("asciiCanvasWrap");
  if (camWrapEl) {
    camWrapEl.addEventListener("pointerenter", warmAtlasAssets, { passive: true, once: true });
    camWrapEl.addEventListener("touchstart", warmAtlasAssets, { passive: true, once: true });
  }
  const scheduleIdleWarm = () => {
    warmBookCovers(12);
    warmAtlasAssets();
  };
  if (typeof requestIdleCallback === "function") {
    requestIdleCallback(scheduleIdleWarm, { timeout: 1400 });
  } else {
    setTimeout(scheduleIdleWarm, 900);
  }
})();
