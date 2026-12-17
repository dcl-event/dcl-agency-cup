/* ══════════════════════════════════════════════════════════════
   UNITE supported by DCL ─ 共有データ
   ここだけ直せば、ライバー向け(index.html)とリスナー向け山割り(bracket.html)が両方変わります。
   形は PRIDE 12月版（pride5-data.js）と同じ。違うのは entrants の agency（所属事務所）だけ。
   ⚠️ ダイヤの実数はこのファイルに書かない（ページに出る可能性があるため）。
   ⚠️ 日付・人数はすべて仮。決まったら書き換える。
   ══════════════════════════════════════════════════════════════ */
window.CUP = {
  status: "entry",                                  // entry → set(対戦カード発表) → live → done

  entryDeadline: "2027-01-10T23:59:00+09:00",
  announceDate: "1/12(火)",

  finalDate:  "2027-01-31T22:00:00+09:00",
  finalLabel: "1/31(日)",
  nights: ["1/17(日)", "1/21(木)", "1/24(日)", "1/31(日)"],
  consecutive: false,
  intervalNote: "中2〜3日",

  bestOfFinalOnly: true,
  bestOfNote: "3回勝負は決勝と3位決定戦だけ。2回勝った方が勝ち。それ以外の試合は一本勝負",
  thirdPlace: true,
  trophies: 3,

  hideSeeds: true,                                  // 強さの順番（＝先月のダイヤ順）はページに出さない

  champion: "",
  runnerUp: "",
  thirdPlaceWinner: "",

  agencies: [
    { name: "DCL", contact: "" }
    // { name: "事務所B", contact: "" },
  ],

  format: [
    { n: "2名",     br: "決勝のみ",    bye: "—",    nights: "1/31" },
    { n: "3〜4名",  br: "4枠・2回戦",  bye: "4−N",  nights: "1/24 → 1/31" },
    { n: "5〜8名",  br: "8枠・3回戦",  bye: "8−N",  nights: "1/21 → 1/24 → 1/31" },
    { n: "9〜16名", br: "16枠・4回戦", bye: "16−N", nights: "1/17 → 1/21 → 1/24 → 1/31" }
  ],

  skeleton: [
    { name: "1回戦", n: 8 }, { name: "準々決勝", n: 4 }, { name: "準決勝", n: 2 }, { name: "決勝・3位決定戦", n: 2 }
  ],

  /* 出場者。user は TikTok のユーザー名(@なし)。顔写真は assets/avatars/<user>.webp
     組み合わせは tools/draw.html で作って、出てきたものを貼る */
  entrants: [
    // { seed: 1, name: "表示名", user: "tiktok_id", agency: "DCL" },
  ],

  rounds: []
};
