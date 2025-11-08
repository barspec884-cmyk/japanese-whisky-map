// Jav/* Amber Palette - World Whisky Index
   共通ローダー: amber-map-loader.js
   -----------------------------------
   各国ページから loadAmberMap("JP") のように呼び出すだけで、
   /map/data/distilleries.json と coordinates.json を読み込み、
   自動的にマーカーを地図に描画します。
*/

function loadAmberMap(countryCode) {

  // 🗺️ Leafletマップ生成
  const map = L.map('map', { zoomControl: false });

  // 世界地図タイル（OpenStreetMap）
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    minZoom: 2,
    maxZoom: 12,
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

  // 各国の初期表示位置とズーム
  const viewSettings = {
    WORLD: [25, 10, 2],
    JP: [36.2, 138.2, 5],
    UK: [57.0, -4.5, 6],
    IE: [53.5, -8.0, 6],
    US: [38.0, -85.0, 5],
    CA: [55.0, -106.0, 4.5],
    OTHERS: [20.0, 90.0, 3.8]
  };
  const vs = viewSettings[countryCode] || viewSettings.WORLD;
  map.setView([vs[0], vs[1]], vs[2]);

  // Amberピンデザイン
  function amberIcon(color) {
    return L.divIcon({
      className: "amber-pin",
      html: `<svg xmlns='http://www.w3.org/2000/svg' width='20' height='20'>
               <circle cx='10' cy='10' r='7' fill='${color}' stroke='${color}' stroke-width='2'/>
             </svg>`,
      iconAnchor: [10, 10],
      popupAnchor: [0, -8]
    });
  }

  // 📦 JSONファイルを読み込む
  Promise.all([
    fetch('../data/distilleries.json').then(r => r.json()),
    fetch('../data/coordinates.json').then(r => r.json())
  ])
  .then(([distilleries, coords]) => {

    // 国コードでフィルタ
    const filtered = (countryCode === "WORLD")
      ? distilleries  // Worldページは全件
      : distilleries.filter(d => d.code.startsWith(countryCode));

    if (filtered.length === 0) {
      console.warn("No data found for:", countryCode);
      return;
    }

    // ピンを配置
    filtered.forEach(d => {
      const latlng = coords[d.code];
      if (!latlng) return; // 座標が無ければスキップ

      const color = d.url ? "#c7a97a" : "#4a90e2"; // URL有無で色
      const marker = L.marker(latlng, { icon: amberIcon(color) }).addTo(map);

      const noteHTML = d.note ? `<em>${d.note}</em><br>` : "";
      const linkHTML = d.url
        ? `<a href="${d.url}" target="_blank" style="color:var(--amber);">→ Official</a>`
        : "<i>no link</i>";

      marker.bindPopup(`
        <b>${d.name}</b><br>
        <small>${d.area}</small><br>
        ${noteHTML}${linkHTML}
      `);
    });
  })
  .catch(err => {
    console.error("JSON読み込みエラー:", err);
  });
}
aScript Document