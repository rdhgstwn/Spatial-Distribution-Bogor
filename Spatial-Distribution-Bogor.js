// =============================================================================
// Spatial Distribution Analysis of Bogor City (2004, 2014, 2024) — v2.0 UI
// Author  : Ridho Gustiawan (https://rdhgstwn.vercel.app | https://github.com/rdhgstwn)
// Journal : Jurnal Penelitian Geografi (JPG), Vol. 13, No. 2, pp. 187-206 (2025)
// DOI     : https://doi.org/10.23960/jpg.v13.i2.33610
// License : MIT
//
// Companion Google Earth Engine WebGIS for the published Bogor City study on
// Land Use, LST, Air Temperature (Ta), Relative Humidity (RH), THI, and NDVI
// across 2004, 2014, and 2024. All published assets, classes, and equations
// are preserved 100% intact with the rdhgstwn Graphite Pro 3-pane card UI.
// =============================================================================

// -----------------------------------------------------------------------------
// 1. PUBLISHED STUDY ASSETS, STATE & GRAPHITE PRO TOKENS
// -----------------------------------------------------------------------------
var ROI = ee.FeatureCollection('projects/ee-rdhgstwnn18/assets/Spatial-Distribution-Bogor/Batas_Kota_Bogor');

var STATE = {
  lang: 'EN',
  lastYear: null,
  lastParamKey: null,
  opacity: 0.90,
  mapLayer: null,
  roiLayer: null,
  rightPanelShown: true,
  activeTrendBtn: null,
  activeTrendHint: null
};

// Graphite Pro + Deep Pine GIS tokens (1:1 rdhgstwn GEE Design System)
var THEME = {
  canvasBg:      '#F5F5F7',
  cardBg:        '#FFFFFF',
  subtleBg:      '#F5F5F7',
  headerBg:      '#1D1D1F',
  border:        '#E5E5EA',
  borderStrong:  '#D2D2D7',
  textPrimary:   '#1D1D1F',
  textSecondary: '#515154',
  textMuted:     '#6E6E73',
  textInverse:   '#FFFFFF',
  accent:        '#047857',
  accentDark:    '#065F46',
  accentSoft:    '#ECFDF5',
  accentPill:    '#DCFCE7',
  accentLink:    '#34D399',
  successBg:     '#ECFDF5',
  successBorder: '#A7F3D0',
  successText:   '#065F46',
  warnBg:        '#FFFBEB',
  warnBorder:    '#FDE68A',
  warnText:      '#92400E',
  dangerBg:      '#FEF2F2',
  dangerBorder:  '#FECACA',
  dangerText:    '#B91C1C'
};

// Published Spatial Parameter Assets & Classes (100% faithful to JPG 2025 paper)
var DATA_DICT = {
  'Penggunaan Lahan': {
    en_key: 'Land Use',
    shortEN: 'Land Use',
    shortID: 'Penggunaan Lahan',
    assets: {
      '2004': 'projects/ee-rdhgstwnn18/assets/Spatial-Distribution-Bogor/Lu_Kota_Bogor_2004',
      '2014': 'projects/ee-rdhgstwnn18/assets/Spatial-Distribution-Bogor/Lu_Kota_Bogor_2014',
      '2024': 'projects/ee-rdhgstwnn18/assets/Spatial-Distribution-Bogor/Lu_Kota_Bogor_2024'
    },
    xProp: 'Nama_kelas',
    min: 0,
    max: 6,
    palette: ['0000FF', 'FF0000', 'ADFF2F', 'FFFF00', '006400', 'FFA500', '800080'],
    classes: {
      ID: ['Badan Air', 'Lahan Terbangun', 'Kebun', 'Sawah', 'Hutan', 'Lahan Terbuka', 'Semak Belukar'],
      EN: ['Water Body', 'Built-up Area', 'Plantation', 'Paddy Field', 'Forest', 'Open Land', 'Shrub']
    }
  },
  'Land Surface Temperature (LST)': {
    en_key: 'Land Surface Temperature (LST)',
    shortEN: 'LST (°C)',
    shortID: 'LST (°C)',
    assets: {
      '2004': 'projects/ee-rdhgstwnn18/assets/Spatial-Distribution-Bogor/Lst_Kota_Bogor_2004',
      '2014': 'projects/ee-rdhgstwnn18/assets/Spatial-Distribution-Bogor/Lst_Kota_Bogor_2014',
      '2024': 'projects/ee-rdhgstwnn18/assets/Spatial-Distribution-Bogor/Lst_Kota_Bogor_2024'
    },
    xProp: 'Suhu_°C',
    min: 1,
    max: 5,
    palette: ['008000', '90EE90', 'FFFF00', 'FFA500', 'FF8C00'],
    classes: {
      ID: ['< 24°C', '24°C - 26°C', '26°C - 28°C', '28°C - 30°C', '> 30°C'],
      EN: ['< 24°C', '24°C - 26°C', '26°C - 28°C', '28°C - 30°C', '> 30°C']
    }
  },
  'Suhu Udara (Ta)': {
    en_key: 'Air Temperature (Ta)',
    shortEN: 'Air Temp (Ta)',
    shortID: 'Suhu Udara (Ta)',
    assets: {
      '2004': 'projects/ee-rdhgstwnn18/assets/Spatial-Distribution-Bogor/Ta_Kota_Bogor_2004',
      '2014': 'projects/ee-rdhgstwnn18/assets/Spatial-Distribution-Bogor/Ta_Kota_Bogor_2014',
      '2024': 'projects/ee-rdhgstwnn18/assets/Spatial-Distribution-Bogor/Ta_Kota_Bogor_2024'
    },
    xProp: 'Suhu_°C',
    min: 1,
    max: 6,
    palette: ['008000', '90EE90', 'FFFF00', 'FFA500', 'FF8C00', 'FF0000'],
    classes: {
      ID: ['< 22°C', '22°C - 24°C', '24°C - 26°C', '26°C - 28°C', '28°C - 30°C', '> 30°C'],
      EN: ['< 22°C', '22°C - 24°C', '24°C - 26°C', '26°C - 28°C', '28°C - 30°C', '> 30°C']
    }
  },
  'Kelembapan Relatif (RH)': {
    en_key: 'Relative Humidity (RH)',
    shortEN: 'Humidity (RH)',
    shortID: 'Kelembapan (RH)',
    assets: {
      '2004': 'projects/ee-rdhgstwnn18/assets/Spatial-Distribution-Bogor/Rh_Kota_Bogor_2004',
      '2014': 'projects/ee-rdhgstwnn18/assets/Spatial-Distribution-Bogor/Rh_Kota_Bogor_2014',
      '2024': 'projects/ee-rdhgstwnn18/assets/Spatial-Distribution-Bogor/Rh_Kota_Bogor_2024'
    },
    xProp: 'Persen',
    min: 1,
    max: 5,
    palette: ['A52A2A', 'FFFFFF', '90EE90', '008000', '006400'],
    classes: {
      ID: ['< 20%', '20% - 40%', '40% - 60%', '73% - 80%', '> 80%'],
      EN: ['< 20%', '20% - 40%', '40% - 60%', '73% - 80%', '> 80%']
    }
  },
  'Temperature Humidity Index (THI)': {
    en_key: 'Temperature Humidity Index (THI)',
    shortEN: 'THI Index',
    shortID: 'Indeks THI',
    assets: {
      '2004': 'projects/ee-rdhgstwnn18/assets/Spatial-Distribution-Bogor/Thi_Kota_Bogor_2004',
      '2014': 'projects/ee-rdhgstwnn18/assets/Spatial-Distribution-Bogor/Thi_Kota_Bogor_2014',
      '2024': 'projects/ee-rdhgstwnn18/assets/Spatial-Distribution-Bogor/Thi_Kota_Bogor_2024'
    },
    xProp: 'THI',
    min: 1,
    max: 4,
    palette: ['030FFC', '03FC0B', 'FCF003', 'FC0303'],
    classes: {
      ID: ['Tdk Nyaman (Sejuk)', 'Nyaman', 'Cukup Nyaman', 'Tdk Nyaman (Panas)'],
      EN: ['Uncomfortable (Cold)', 'Comfortable', 'Moderately Comfortable', 'Uncomfortable (Hot)']
    }
  },
  'Normalized Difference Vegetation Index (NDVI)': {
    en_key: 'Normalized Difference Veg. Index (NDVI)',
    shortEN: 'NDVI',
    shortID: 'NDVI',
    assets: {
      '2004': 'projects/ee-rdhgstwnn18/assets/Spatial-Distribution-Bogor/Ndvi_Kota_Bogor_2004',
      '2014': 'projects/ee-rdhgstwnn18/assets/Spatial-Distribution-Bogor/Ndvi_Kota_Bogor_2014',
      '2024': 'projects/ee-rdhgstwnn18/assets/Spatial-Distribution-Bogor/Ndvi_Kota_Bogor_2024'
    },
    xProp: 'NDVI',
    min: 1,
    max: 3,
    palette: ['FFFFFF', '90EE90', '008000'],
    classes: {
      ID: ['Vegetasi Jarang', 'Vegetasi Sedang', 'Vegetasi Lebat'],
      EN: ['Sparse Vegetation', 'Moderate Vegetation', 'Dense Vegetation']
    }
  }
};

var PARAM_KEYS_ID = Object.keys(DATA_DICT);

// -----------------------------------------------------------------------------
// 2. BILINGUAL DICTIONARY (EN / ID)
// -----------------------------------------------------------------------------
var langElems = [];

var TXT = {
  EN: {
    appTitle:       'Spatial Distribution Bogor',
    appSub:         'Bogor City Study (2004, 2014, 2024) · JPG Vol. 13 No. 2',
    authorPrefix:   'Author:',
    secControls:    'Study Year & Parameter',
    lblYear:        'Analysis Year',
    lblParam:       'Spatial Parameter',
    lblOpacity:     'Layer Opacity',
    btnRun:         'Render Map & Dashboard',
    hintRun:        'Loads published GEE FeatureCollection assets for Bogor City and updates charts.',
    secPaper:       'Publication & Methodology',
    paperVenue:     'Jurnal Penelitian Geografi (JPG), Vol. 13 No. 2 (Sep 2025)',
    paperSummary:   'Random Forest accuracy: 89.53% (vs SVM 74.07%). Built-up area grew +2,074 Ha (2004–2024), Mean LST rose 26.16°C → 27.13°C, and Mean THI rose 24.30 → 24.90.',
    btnInfo:        'View Background & Formulas',
    btnDoi:         'Read Published Paper (DOI)',
    btnToggleHide:  'Hide Dashboard',
    btnToggleShow:  'Show Dashboard',
    dashTitle:      'Analysis Dashboard',
    dashSub:        'Class legend, area distribution & 2004–2024 trend',
    kpiYear:        'Selected Year',
    kpiParam:       'Active Parameter',
    kpiMetaLbl:     'Benchmark:',
    kpiMetaVal:     'RF 89.53% · Bogor City',
    secLegend:      'Class Legend',
    secCharts:      'Area Distribution & Trend',
    chartLoading:   'Calculating area chart...',
    chartTitle:     'Area Distribution (Ha) — ',
    hAxisClass:     'Class',
    vAxisHa:        'Area (Hectares)',
    btnTrend:       'Calculate Historical Trend (2004–2024)',
    trendLoading:   'Computing mean trend from raw Landsat 5, 8 & 9 + SRTM DEM...',
    hintTrend:      'Computes multi-year mean directly from Landsat 5 (2004), Landsat 8 (2014), and Landsat 9 (2024).',
    trendTitle:     'Historical Mean Trend (2004–2024)',
    hAxisYear:      'Year',
    vAxisMean:      'Mean Value',
    btnClose:       'Close',
    modalTitle:     'SPATIAL DISTRIBUTION ANALYSIS OF LAND USE, LAND SURFACE TEMPERATURE, AND TEMPERATURE-HUMIDITY INDEX IN BOGOR CITY (2004, 2014, 2024)',
    modP1:          '• Context: Rapid population growth and urbanization in Bogor City drive significant residential expansion, reducing agricultural land and vegetation cover.',
    modP2:          '• Problem: Declining vegetation lowers Relative Humidity (RH) and raises Land Surface Temperature (LST), elevating the Temperature-Humidity Index (THI) and Urban Heat Island (UHI) risk.',
    modP3:          '• Method: Google Earth Engine (GEE) with Random Forest (RF) classification, achieving 89.53% accuracy compared to SVM (74.07%).',
    modFormTitle:   'Algorithm Formulations:',
    modForm1:       '1. LST = (K2 / ln(K1 / L + 1)) - 273.15',
    modForm2:       '2. NDVI = (NIR - Red) / (NIR + Red)',
    modForm3:       '3. Air Temp (Ta) = 2.5701 + (0.9147 * LST) - (0.0047 * DEM)',
    modForm4:       '4. Humidity (RH) = 112.4677 - (1.3478 * LST) + (23.1877 * NDVI)',
    modForm5:       '5. THI = Ta - ((0.55 - 0.0055 * RH) * (Ta - 14.5))',
    modP4:          '• Objective: Map long-term spatial dynamics of land conversion and surface warming to support urban climate mitigation planning.',
    modSource:      'Open Published Journal Article (DOI: 10.23960/jpg.v13.i2.33610)',
    modFooter1:     'Ridho Gustiawan, Erwin Hermawan, Nurul Kamilah, Dewi Primasari',
    modFooter2:     'Geospatial Information Technology | Universitas Ibn Khaldun Bogor',
    statusReady:    'Ready — Bogor City 2024 Land Use loaded.'
  },
  ID: {
    appTitle:       'Dinamika Spasial Bogor',
    appSub:         'Studi Kota Bogor (2004, 2014, 2024) · JPG Vol. 13 No. 2',
    authorPrefix:   'Peneliti:',
    secControls:    'Tahun & Parameter Spasial',
    lblYear:        'Tahun Analisis',
    lblParam:       'Parameter Spasial',
    lblOpacity:     'Transparansi Layer',
    btnRun:         'Tampilkan Peta & Dashboard',
    hintRun:        'Memuat aset FeatureCollection publikasi Kota Bogor dan memperbarui grafik luas.',
    secPaper:       'Publikasi & Metodologi',
    paperVenue:     'Jurnal Penelitian Geografi (JPG), Vol. 13 No. 2 (Sep 2025)',
    paperSummary:   'Akurasi Random Forest: 89,53% (vs SVM 74,07%). Lahan terbangun bertambah +2.074 Ha (2004–2024), rata-rata LST naik 26,16°C → 27,13°C, dan rata-rata THI naik 24,30 → 24,90.',
    btnInfo:        'Baca Latar Belakang & Rumus',
    btnDoi:         'Baca Jurnal Publikasi (DOI)',
    btnToggleHide:  'Tutup Dashboard',
    btnToggleShow:  'Buka Dashboard',
    dashTitle:      'Dashboard Analisis',
    dashSub:        'Legenda kelas, distribusi luas & tren 2004–2024',
    kpiYear:        'Tahun Terpilih',
    kpiParam:       'Parameter Aktif',
    kpiMetaLbl:     'Acuan:',
    kpiMetaVal:     'RF 89,53% · Kota Bogor',
    secLegend:      'Legenda Kelas',
    secCharts:      'Distribusi Luas & Tren',
    chartLoading:   'Menghitung grafik luas...',
    chartTitle:     'Distribusi Area (Ha) — ',
    hAxisClass:     'Kelas',
    vAxisHa:        'Luas (Hektar)',
    btnTrend:       'Hitung Tren Rerata Historis (2004–2024)',
    trendLoading:   'Memproses tren rerata dari citra mentah Landsat 5, 8 & 9 + SRTM DEM...',
    hintTrend:      'Menghitung nilai rerata lintas tahun langsung dari Landsat 5 (2004), Landsat 8 (2014), dan Landsat 9 (2024).',
    trendTitle:     'Tren Rerata Historis (2004–2024)',
    hAxisYear:      'Tahun',
    vAxisMean:      'Nilai Rerata',
    btnClose:       'Tutup',
    modalTitle:     'ANALISIS POLA DISTRIBUSI SPASIAL PERUBAHAN PENGGUNAAN LAHAN, LAND SURFACE TEMPERATURE, DAN TEMPERATURE-HUMIDITY INDEX DI KOTA BOGOR TAHUN 2004, 2014, 2024',
    modP1:          '• Konteks: Pertumbuhan penduduk dan urbanisasi pesat di Kota Bogor mendorong perluasan permukiman secara masif, mengurangi lahan pertanian dan tutupan vegetasi.',
    modP2:          '• Masalah: Penurunan vegetasi (NDVI) menurunkan kelembapan (RH) dan menaikkan suhu permukaan (LST), sehingga meningkatkan indeks ketidaknyamanan termal (THI) dan risiko Urban Heat Island (UHI).',
    modP3:          '• Metode: Google Earth Engine (GEE) dengan algoritma machine learning Random Forest (RF) berakurasi 89,53% dibandingkan SVM (74,07%).',
    modFormTitle:   'Formulasi Algoritma:',
    modForm1:       '1. LST = (K2 / ln(K1 / L + 1)) - 273.15',
    modForm2:       '2. NDVI = (NIR - Red) / (NIR + Red)',
    modForm3:       '3. Suhu Udara (Ta) = 2.5701 + (0.9147 * LST) - (0.0047 * DEM)',
    modForm4:       '4. Kelembapan (RH) = 112.4677 - (1.3478 * LST) + (23.1877 * NDVI)',
    modForm5:       '5. THI = Ta - ((0.55 - 0.0055 * RH) * (Ta - 14.5))',
    modP4:          '• Tujuan: Memetakan dinamika jangka panjang alih fungsi lahan dan kenaikan suhu sebagai dasar strategi mitigasi iklim perkotaan.',
    modSource:      'Buka Artikel Jurnal Publikasi (DOI: 10.23960/jpg.v13.i2.33610)',
    modFooter1:     'Ridho Gustiawan, Erwin Hermawan, Nurul Kamilah, Dewi Primasari',
    modFooter2:     'Teknologi Informasi Geospasial | Universitas Ibn Khaldun Bogor',
    statusReady:    'Siap — Penggunaan Lahan Kota Bogor 2024 dimuat.'
  }
};

// -----------------------------------------------------------------------------
// 3. UI PRIMITIVES (1:1 GRAPHITE PRO GEE DESIGN ENGINE)
// -----------------------------------------------------------------------------
function T(id, type, w) {
  langElems.push({ id: id, type: type, w: w });
  return w;
}

function lbl(id, sz, col, bold, margin) {
  return T(id, 'label', ui.Label(TXT[STATE.lang][id] || id, {
    fontSize: sz || '11px',
    color: col || THEME.textPrimary,
    fontWeight: bold ? 'bold' : 'normal',
    margin: margin || '4px 0 2px 0',
    backgroundColor: '#00000000'
  }));
}

function lblD(text, sz, col, bold, margin) {
  return ui.Label(text, {
    fontSize: sz || '11px',
    color: col || THEME.textPrimary,
    fontWeight: bold ? 'bold' : 'normal',
    margin: margin || '2px 0',
    backgroundColor: '#00000000'
  });
}

function fieldLbl(id) {
  return lbl(id, '10.5px', THEME.textSecondary, true, '7px 0 2px 0');
}

function btn(id, fn, variant) {
  var style = {
    stretch: 'horizontal',
    margin: '4px 0 2px 0',
    fontSize: '11px',
    fontWeight: 'bold',
    color: THEME.textPrimary
  };
  if (variant === 'primary') {
    style.color = THEME.accentDark;
    style.backgroundColor = THEME.accentSoft;
    style.border = '1px solid ' + THEME.accent;
    style.borderRadius = '5px';
    style.margin = '7px 0 2px 0';
  } else if (variant === 'danger') {
    style.color = THEME.dangerText;
    style.backgroundColor = THEME.dangerBg;
    style.border = '1px solid ' + THEME.dangerBorder;
    style.borderRadius = '5px';
    style.margin = '4px 0 8px 0';
  } else {
    style.fontWeight = 'bold';
    style.color = THEME.textPrimary;
  }
  return T(id, 'button', ui.Button({
    label: TXT[STATE.lang][id] || id,
    style: style,
    onClick: fn
  }));
}

function sep(margin) {
  return ui.Label('', {
    backgroundColor: THEME.border,
    height: '1px',
    margin: margin || '8px 0',
    stretch: 'horizontal',
    padding: '0'
  });
}

function selBox(items, val) {
  return ui.Select({
    items: items,
    value: val,
    style: { stretch: 'horizontal', fontSize: '11px', margin: '2px 0' }
  });
}

function row2(a, b) {
  a.style().set('margin', '2px 4px 2px 0');
  b.style().set('margin', '2px 0 2px 4px');
  return ui.Panel([a, b], ui.Panel.Layout.flow('horizontal'), {
    stretch: 'horizontal',
    margin: '0',
    backgroundColor: '#00000000'
  });
}

function makeCard(stepNum, titleId) {
  var card = ui.Panel({
    layout: ui.Panel.Layout.flow('vertical'),
    style: {
      backgroundColor: THEME.cardBg,
      border: '1px solid ' + THEME.border,
      borderRadius: '8px',
      padding: '11px 12px',
      margin: '0 0 10px 0',
      stretch: 'horizontal'
    }
  });
  if (titleId) {
    var headerRow = ui.Panel({
      layout: ui.Panel.Layout.flow('horizontal'),
      style: { margin: '0 0 6px 0', backgroundColor: '#00000000' }
    });
    if (stepNum) {
      headerRow.add(ui.Label(String(stepNum), {
        fontSize: '10px',
        fontWeight: 'bold',
        color: THEME.accentDark,
        backgroundColor: THEME.accentPill,
        padding: '2px 7px',
        borderRadius: '10px',
        margin: '1px 7px 0 0'
      }));
    }
    headerRow.add(lbl(titleId, '12px', THEME.textPrimary, true, '1px 0 0 0'));
    card.add(headerRow);
  }
  return card;
}

function buildParamItems() {
  return PARAM_KEYS_ID.map(function(k) {
    return { label: STATE.lang === 'EN' ? DATA_DICT[k].en_key : k, value: k };
  });
}

// -----------------------------------------------------------------------------
// 4. ROOT 3-PANE LAYOUT, MAP HUD & METHODOLOGY MODAL
// -----------------------------------------------------------------------------
var mainMap = ui.root.widgets().get(0);
ui.root.clear();
ui.root.setLayout(ui.Panel.Layout.flow('horizontal'));

var leftPanel = ui.Panel({
  layout: ui.Panel.Layout.flow('vertical'),
  style: {
    width: '340px',
    padding: '12px',
    backgroundColor: THEME.canvasBg,
    border: '1px solid ' + THEME.border
  }
});

var rightPanel = ui.Panel({
  layout: ui.Panel.Layout.flow('vertical'),
  style: {
    width: '345px',
    padding: '12px',
    backgroundColor: THEME.canvasBg,
    border: '1px solid ' + THEME.border
  }
});

ui.root.add(leftPanel);
ui.root.add(mainMap);
ui.root.add(rightPanel);

mainMap.setControlVisibility({
  all: false,
  layerList: true,
  zoomControl: true,
  scaleControl: true,
  mapTypeControl: true,
  fullscreenControl: true,
  drawingToolsControl: false
});
mainMap.style().set({ cursor: 'crosshair' });
mainMap.setOptions('HYBRID');
mainMap.setCenter(106.7955, -6.5950, 12);

// Floating Map Status Pill (Top-Left)
var statusLabel = ui.Label(TXT[STATE.lang].statusReady, {
  fontSize: '11px',
  fontWeight: 'bold',
  color: THEME.textPrimary,
  margin: '0',
  padding: '4px 8px',
  backgroundColor: '#00000000'
});

var statusPanel = ui.Panel({
  widgets: [statusLabel],
  style: {
    position: 'top-left',
    padding: '2px 4px',
    backgroundColor: 'rgba(255, 255, 255, 0.96)',
    border: '1px solid ' + THEME.borderStrong,
    borderRadius: '8px',
    shown: true
  }
});
mainMap.add(statusPanel);

function statusBox(msg, level) {
  statusLabel.setValue(String(msg));
  if (level === 'error') {
    statusPanel.style().set('backgroundColor', THEME.dangerBg);
    statusPanel.style().set('border', '1px solid ' + THEME.dangerBorder);
    statusLabel.style().set('color', THEME.dangerText);
  } else if (level === 'success') {
    statusPanel.style().set('backgroundColor', THEME.successBg);
    statusPanel.style().set('border', '1px solid ' + THEME.successBorder);
    statusLabel.style().set('color', THEME.successText);
  } else if (level === 'warn') {
    statusPanel.style().set('backgroundColor', THEME.warnBg);
    statusPanel.style().set('border', '1px solid ' + THEME.warnBorder);
    statusLabel.style().set('color', THEME.warnText);
  } else {
    statusPanel.style().set('backgroundColor', 'rgba(255, 255, 255, 0.96)');
    statusPanel.style().set('border', '1px solid ' + THEME.borderStrong);
    statusLabel.style().set('color', THEME.textPrimary);
  }
}

// Floating Map Toolbar (Top-Right: EN | ID | Hide Dashboard)
var btnEN = ui.Button({
  label: 'EN',
  style: { margin: '0 2px', padding: '0', fontSize: '11px', fontWeight: 'bold', color: THEME.accentDark },
  onClick: function() { switchLang('EN'); }
});
var btnID = ui.Button({
  label: 'ID',
  style: { margin: '0 4px 0 2px', padding: '0', fontSize: '11px', fontWeight: 'normal', color: THEME.textSecondary },
  onClick: function() { switchLang('ID'); }
});
var btnToggleResults = ui.Button({
  label: TXT[STATE.lang].btnToggleHide,
  style: { margin: '0 2px', padding: '0', fontSize: '11px', fontWeight: 'bold', color: THEME.textPrimary },
  onClick: function() {
    STATE.rightPanelShown = !STATE.rightPanelShown;
    rightPanel.style().set('shown', STATE.rightPanelShown);
    btnToggleResults.setLabel(STATE.rightPanelShown ? TXT[STATE.lang].btnToggleHide : TXT[STATE.lang].btnToggleShow);
  }
});

var mapToolbar = ui.Panel({
  widgets: [btnEN, btnID, btnToggleResults],
  layout: ui.Panel.Layout.flow('horizontal'),
  style: {
    position: 'top-right',
    padding: '4px 6px',
    backgroundColor: 'rgba(255, 255, 255, 0.96)',
    borderRadius: '8px',
    border: '1px solid ' + THEME.borderStrong
  }
});
mainMap.add(mapToolbar);

// Methodology & Formulas Modal (Bottom-Center Overlay on Map)
var infoModal = ui.Panel({
  layout: ui.Panel.Layout.flow('vertical'),
  style: {
    position: 'bottom-center',
    width: '430px',
    maxHeight: '85%',
    padding: '14px 16px',
    backgroundColor: 'rgba(255, 255, 255, 0.98)',
    border: '1px solid ' + THEME.borderStrong,
    borderRadius: '10px',
    shown: false
  }
});

infoModal.add(btn('btnClose', function() { infoModal.style().set('shown', false); }, 'danger'));
infoModal.add(lbl('modalTitle', '11.5px', THEME.textPrimary, true, '0 0 6px 0'));
infoModal.add(sep('4px 0 8px 0'));
infoModal.add(lbl('modP1', '10.5px', THEME.textSecondary, false, '2px 0'));
infoModal.add(lbl('modP2', '10.5px', THEME.textSecondary, false, '2px 0'));
infoModal.add(lbl('modP3', '10.5px', THEME.textSecondary, false, '2px 0 6px 0'));

var formulaBox = ui.Panel({
  layout: ui.Panel.Layout.flow('vertical'),
  style: {
    backgroundColor: THEME.subtleBg,
    border: '1px solid ' + THEME.border,
    borderRadius: '6px',
    padding: '8px 10px',
    margin: '2px 0 6px 0',
    stretch: 'horizontal'
  }
});
formulaBox.add(lbl('modFormTitle', '10.5px', THEME.textPrimary, true, '0 0 4px 0'));
['modForm1', 'modForm2', 'modForm3', 'modForm4', 'modForm5'].forEach(function(k) {
  var fl = lbl(k, '10px', THEME.textPrimary, false, '1px 0');
  fl.style().set('fontFamily', 'monospace');
  formulaBox.add(fl);
});
infoModal.add(formulaBox);

infoModal.add(lbl('modP4', '10.5px', THEME.textSecondary, false, '2px 0 6px 0'));
var modalDoiLink = T('modSource', 'label', ui.Label(
  TXT[STATE.lang].modSource,
  {
    fontSize: '10.5px',
    color: THEME.accentDark,
    fontWeight: 'bold',
    textDecoration: 'underline',
    margin: '4px 0 6px 0',
    backgroundColor: '#00000000'
  },
  'https://doi.org/10.23960/jpg.v13.i2.33610'
));
infoModal.add(modalDoiLink);
infoModal.add(sep('6px 0'));
infoModal.add(lbl('modFooter1', '10px', THEME.textPrimary, true, '0'));
infoModal.add(lbl('modFooter2', '10px', THEME.textMuted, false, '1px 0 0 0'));
mainMap.add(infoModal);

// -----------------------------------------------------------------------------
// 5. LEFT PANEL — BRAND HEADER & STEP CARDS 1..2
// -----------------------------------------------------------------------------
var brandHeader = ui.Panel({
  layout: ui.Panel.Layout.flow('vertical'),
  style: {
    backgroundColor: THEME.headerBg,
    borderRadius: '8px',
    padding: '13px 14px',
    margin: '0 0 10px 0',
    stretch: 'horizontal'
  }
});
brandHeader.add(lbl('appTitle', '14px', THEME.textInverse, true, '0 0 2px 0'));
brandHeader.add(lbl('appSub', '10.5px', '#D2D2D7', false, '0 0 6px 0'));

var authorRow = ui.Panel([
  lbl('authorPrefix', '10px', '#A1A1A6', false, '0 4px 0 0'),
  ui.Label(
    'Ridho Gustiawan',
    {
      fontSize: '10px',
      color: THEME.accentLink,
      fontWeight: 'bold',
      textDecoration: 'underline',
      margin: '0 8px 0 0',
      backgroundColor: '#00000000'
    },
    'https://rdhgstwn.vercel.app'
  ),
  ui.Label(
    'DOI Paper',
    {
      fontSize: '10px',
      color: '#D2D2D7',
      textDecoration: 'underline',
      margin: '0 8px 0 0',
      backgroundColor: '#00000000'
    },
    'https://doi.org/10.23960/jpg.v13.i2.33610'
  ),
  ui.Label(
    'GitHub',
    {
      fontSize: '10px',
      color: '#D2D2D7',
      textDecoration: 'underline',
      margin: '0',
      backgroundColor: '#00000000'
    },
    'https://github.com/rdhgstwn/Spatial-Distribution-Bogor'
  )
], ui.Panel.Layout.flow('horizontal'), { margin: '0', backgroundColor: '#00000000' });
brandHeader.add(authorRow);
leftPanel.add(brandHeader);

// --- CARD 1: STUDY YEAR & PARAMETER ---
var cardControls = makeCard(1, 'secControls');
cardControls.add(fieldLbl('lblYear'));
var selYear = selBox(['2024', '2014', '2004'], '2024');
cardControls.add(selYear);

cardControls.add(fieldLbl('lblParam'));
var selParam = selBox(buildParamItems(), PARAM_KEYS_ID[0]);
cardControls.add(selParam);

var opacitySlider = ui.Slider({
  min: 20,
  max: 100,
  value: 90,
  step: 5,
  style: { stretch: 'horizontal', margin: '1px 0 4px 0', backgroundColor: '#00000000' }
});
var opacityValLbl = ui.Label('90%', {
  fontSize: '10.5px',
  fontWeight: 'bold',
  color: THEME.accentDark,
  margin: '0',
  backgroundColor: '#00000000'
});
opacitySlider.onChange(function(v) {
  STATE.opacity = v / 100;
  opacityValLbl.setValue(Math.round(v) + '%');
  if (STATE.mapLayer) {
    STATE.mapLayer.setOpacity(STATE.opacity);
  }
});
cardControls.add(ui.Panel([
  lbl('lblOpacity', '10.5px', THEME.textSecondary, true, '6px 6px 0 0'),
  opacityValLbl
], ui.Panel.Layout.flow('horizontal'), { margin: '0', backgroundColor: '#00000000' }));
cardControls.add(opacitySlider);

cardControls.add(btn('btnRun', runDashboard, 'primary'));
cardControls.add(lbl('hintRun', '10px', THEME.textMuted, false, '6px 0 0 0'));
leftPanel.add(cardControls);

// --- CARD 2: PUBLICATION & METHODOLOGY ---
var cardPaper = makeCard(2, 'secPaper');
cardPaper.add(lbl('paperVenue', '10.5px', THEME.accentDark, true, '0 0 4px 0'));
cardPaper.add(lbl('paperSummary', '10.5px', THEME.textSecondary, false, '0 0 8px 0'));
cardPaper.add(btn('btnInfo', function() {
  infoModal.style().set('shown', !infoModal.style().get('shown'));
}, 'default'));
cardPaper.add(T('btnDoi', 'label', ui.Label(
  TXT[STATE.lang].btnDoi,
  {
    fontSize: '10.5px',
    color: THEME.accentDark,
    fontWeight: 'bold',
    textDecoration: 'underline',
    margin: '6px 0 0 0',
    backgroundColor: '#00000000'
  },
  'https://doi.org/10.23960/jpg.v13.i2.33610'
)));
leftPanel.add(cardPaper);

// -----------------------------------------------------------------------------
// 6. RIGHT PANEL — DASHBOARD HEADER, KPIs, LEGEND & CHARTS
// -----------------------------------------------------------------------------
var rightHeaderCard = ui.Panel({
  layout: ui.Panel.Layout.flow('vertical'),
  style: {
    backgroundColor: THEME.cardBg,
    border: '1px solid ' + THEME.border,
    borderRadius: '8px',
    padding: '11px 12px',
    margin: '0 0 10px 0',
    stretch: 'horizontal'
  }
});
rightHeaderCard.add(lbl('dashTitle', '13px', THEME.textPrimary, true, '0 0 2px 0'));
rightHeaderCard.add(lbl('dashSub', '10.5px', THEME.textMuted, false, '0'));
rightPanel.add(rightHeaderCard);

// KPI Summary Card
var kpiCard = ui.Panel({
  layout: ui.Panel.Layout.flow('vertical'),
  style: {
    backgroundColor: THEME.cardBg,
    border: '1px solid ' + THEME.border,
    borderRadius: '8px',
    padding: '10px 12px',
    margin: '0 0 10px 0',
    stretch: 'horizontal'
  }
});

function makeKpiTile(labelKey) {
  var tile = ui.Panel({
    layout: ui.Panel.Layout.flow('vertical'),
    style: {
      backgroundColor: THEME.subtleBg,
      border: '1px solid ' + THEME.border,
      borderRadius: '6px',
      padding: '8px',
      stretch: 'horizontal'
    }
  });
  var title = lbl(labelKey, '9.5px', THEME.textMuted, true, '0 0 2px 0');
  var val = ui.Label('—', {
    fontSize: '13.5px',
    fontWeight: 'bold',
    color: THEME.textPrimary,
    margin: '0',
    backgroundColor: '#00000000'
  });
  tile.add(title);
  tile.add(val);
  return { panel: tile, valueLabel: val };
}

var kpiYearTile  = makeKpiTile('kpiYear');
var kpiParamTile = makeKpiTile('kpiParam');
kpiCard.add(row2(kpiYearTile.panel, kpiParamTile.panel));
kpiCard.add(ui.Panel([
  lbl('kpiMetaLbl', '10px', THEME.textSecondary, true, '8px 5px 0 0'),
  lbl('kpiMetaVal', '10px', THEME.accentDark, true, '8px 0 0 0')
], ui.Panel.Layout.flow('horizontal'), { margin: '0', backgroundColor: '#00000000' }));
rightPanel.add(kpiCard);

// Legend Card
var legendCard = makeCard(null, 'secLegend');
var legendContainer = ui.Panel({
  layout: ui.Panel.Layout.flow('vertical'),
  style: { margin: '0', backgroundColor: '#00000000' }
});
legendCard.add(legendContainer);
rightPanel.add(legendCard);

// Charts & Historical Trend Card
var chartCard = makeCard(null, 'secCharts');
var chartContainer = ui.Panel({
  layout: ui.Panel.Layout.flow('vertical'),
  style: { margin: '0', backgroundColor: '#00000000' }
});
var trendContainer = ui.Panel({
  layout: ui.Panel.Layout.flow('vertical'),
  style: { margin: '0', backgroundColor: '#00000000' }
});
chartCard.add(chartContainer);
chartCard.add(trendContainer);
rightPanel.add(chartCard);

// -----------------------------------------------------------------------------
// 7. LEGEND, LANGUAGE SWITCHER & CORE DASHBOARD ENGINE
// -----------------------------------------------------------------------------
function renderLegend(config) {
  legendContainer.clear();
  var activeClasses = config.classes[STATE.lang];
  for (var i = 0; i < activeClasses.length; i++) {
    var swatch = ui.Label('', {
      backgroundColor: '#' + config.palette[i],
      width: '13px',
      height: '13px',
      borderRadius: '3px',
      margin: '2px 8px 2px 0',
      padding: '0',
      border: '1px solid rgba(0, 0, 0, 0.16)'
    });
    var desc = lblD(activeClasses[i], '11px', THEME.textPrimary, false, '1px 0');
    legendContainer.add(ui.Panel([swatch, desc], ui.Panel.Layout.flow('horizontal'), {
      backgroundColor: '#00000000',
      margin: '1px 0'
    }));
  }
}

function roundFeatureCollection(fc) {
  return fc.map(function(f) {
    var luas = ee.Number(f.get('Luas_Ha'));
    var rounded = ee.Algorithms.If(luas.gte(100), luas.round(), luas.multiply(1000).round().divide(1000));
    return f.set('Luas_Ha', rounded);
  });
}

function runDashboard() {
  var year = selYear.getValue() || '2024';
  var paramKey = selParam.getValue() || PARAM_KEYS_ID[0];
  var config = DATA_DICT[paramKey];
  var displayName = STATE.lang === 'EN' ? config.en_key : paramKey;
  var shortName = STATE.lang === 'EN' ? config.shortEN : config.shortID;

  STATE.lastYear = year;
  STATE.lastParamKey = paramKey;
  STATE.activeTrendBtn = null;
  STATE.activeTrendHint = null;

  kpiYearTile.valueLabel.setValue(year);
  kpiParamTile.valueLabel.setValue(shortName);

  statusBox(
    (STATE.lang === 'EN' ? 'Rendering ' : 'Memuat ') + shortName + ' (' + year + ')...',
    'info'
  );

  // 1. Render Published Asset Layer
  var assetId = config.assets[year];
  var fc = ee.FeatureCollection(assetId);
  var img = fc.reduceToImage({ properties: ['gridcode'], reducer: ee.Reducer.first() }).clip(ROI);
  var vis = { min: config.min, max: config.max, palette: config.palette };

  mainMap.layers().reset();
  STATE.mapLayer = mainMap.addLayer(img, vis, displayName + ' ' + year, true, STATE.opacity);
  STATE.roiLayer = mainMap.addLayer(
    ROI.style({ color: '#1D1D1F', fillColor: '#00000000', width: 2 }),
    {},
    'Bogor City Boundary',
    true
  );

  // 2. Render Legend
  renderLegend(config);

  // 3. Render Area Bar Chart
  chartContainer.clear();
  trendContainer.clear();
  chartContainer.add(lblD(TXT[STATE.lang].chartLoading, '10.5px', THEME.textMuted, false, '2px 0'));

  var roundedFC = roundFeatureCollection(fc);
  var barChart = ui.Chart.feature.byFeature({
    features: roundedFC,
    xProperty: config.xProp,
    yProperties: ['Luas_Ha']
  }).setChartType('ColumnChart').setOptions({
    title: TXT[STATE.lang].chartTitle + year,
    titleTextStyle: { color: THEME.textPrimary, fontSize: 11, bold: true },
    hAxis: {
      title: TXT[STATE.lang].hAxisClass,
      textStyle: { color: THEME.textSecondary, fontSize: 9.5 },
      titleTextStyle: { color: THEME.textSecondary, fontSize: 10 }
    },
    vAxis: {
      title: TXT[STATE.lang].vAxisHa,
      textStyle: { color: THEME.textSecondary, fontSize: 10 },
      titleTextStyle: { color: THEME.textSecondary, fontSize: 10 },
      gridlines: { color: THEME.border }
    },
    colors: [THEME.accent],
    legend: { position: 'none' },
    backgroundColor: THEME.cardBg,
    chartArea: { backgroundColor: THEME.cardBg, width: '76%', height: '64%' }
  });
  barChart.style().set({
    stretch: 'horizontal',
    height: '215px',
    margin: '2px 0',
    border: '1px solid ' + THEME.border,
    borderRadius: '6px'
  });

  chartContainer.clear();
  chartContainer.add(barChart);

  // 4. On-demand 2004-2024 Mean Trend (LST, Ta, RH, THI, NDVI)
  if (paramKey !== 'Penggunaan Lahan') {
    trendContainer.add(sep('8px 0 6px 0'));
    STATE.activeTrendBtn = ui.Button({
      label: TXT[STATE.lang].btnTrend,
      style: {
        stretch: 'horizontal',
        fontSize: '11px',
        fontWeight: 'bold',
        color: THEME.accentDark,
        backgroundColor: THEME.accentSoft,
        border: '1px solid ' + THEME.accent,
        borderRadius: '5px',
        margin: '2px 0'
      },
      onClick: function() { loadTrendChart(paramKey); }
    });
    STATE.activeTrendHint = lblD(TXT[STATE.lang].hintTrend, '10px', THEME.textMuted, false, '4px 0 0 0');
    trendContainer.add(STATE.activeTrendBtn);
    trendContainer.add(STATE.activeTrendHint);
  }

  if (!STATE.rightPanelShown) {
    STATE.rightPanelShown = true;
    rightPanel.style().set('shown', true);
    btnToggleResults.setLabel(TXT[STATE.lang].btnToggleHide);
  }

  statusBox(
    (STATE.lang === 'EN' ? 'Loaded: ' : 'Dimuat: ') + shortName + ' (' + year + ') — Bogor City.',
    'success'
  );
}

// -----------------------------------------------------------------------------
// 8. ON-DEMAND HISTORICAL LANDSAT TREND (EXACT PUBLISHED STUDY FORMULAS)
// -----------------------------------------------------------------------------
function processLandsat(collectionId, bands, dateRange, cloudCover) {
  var landsat = ee.ImageCollection(collectionId)
    .filterBounds(ROI)
    .filterDate(dateRange[0], dateRange[1])
    .filter(ee.Filter.lt('CLOUD_COVER', cloudCover))
    .select(bands);
  var landsat_metadata = landsat.first();

  var AL = ee.Number(landsat_metadata.get('RADIANCE_ADD_BAND_' + bands[0].slice(1)));
  var ML = ee.Number(landsat_metadata.get('RADIANCE_MULT_BAND_' + bands[0].slice(1)));
  var K1 = ee.Number(landsat_metadata.get('K1_CONSTANT_BAND_' + bands[0].slice(1)));
  var K2 = ee.Number(landsat_metadata.get('K2_CONSTANT_BAND_' + bands[0].slice(1)));

  var landsat_lst = landsat.map(function(image) {
    var radiance = image.select(bands[0]).multiply(ML).add(AL);
    return image.expression('((K2 / log((K1 / L) + 1)) - 273.15)', {
      'L': radiance,
      'K1': K1,
      'K2': K2
    }).rename('LST').copyProperties(image, ['system:time_start']);
  });
  var lst_mean = landsat_lst.mean().clip(ROI);

  var landsat_ndvi = landsat.map(function(image) {
    return image.normalizedDifference([bands[2], bands[1]]).rename('NDVI');
  });
  var ndvi_mean = landsat_ndvi.mean().clip(ROI);

  var dem = ee.Image('USGS/SRTMGL1_003').clip(ROI);
  var Ta = lst_mean.expression('2.5701 + (0.9147 * lst) + (-0.0047 * dem)', {
    'lst': lst_mean,
    'dem': dem
  }).rename('Ta');
  var RH = lst_mean.expression('112.4677 + (-1.3478 * lst) + (23.1877 * ndvi)', {
    'lst': lst_mean,
    'ndvi': ndvi_mean
  }).rename('RH');
  var THI = Ta.expression('Ta - ((0.55 - 0.0055 * RH) * (Ta - 14.5))', {
    'Ta': Ta,
    'RH': RH
  }).rename('THI');

  return {
    'Land Surface Temperature (LST)': lst_mean.reduceRegion({ reducer: ee.Reducer.mean(), geometry: ROI, scale: 30 }).get('LST'),
    'Normalized Difference Vegetation Index (NDVI)': ndvi_mean.reduceRegion({ reducer: ee.Reducer.mean(), geometry: ROI, scale: 30 }).get('NDVI'),
    'Kelembapan Relatif (RH)': RH.reduceRegion({ reducer: ee.Reducer.mean(), geometry: ROI, scale: 30 }).get('RH'),
    'Suhu Udara (Ta)': Ta.reduceRegion({ reducer: ee.Reducer.mean(), geometry: ROI, scale: 30 }).get('Ta'),
    'Temperature Humidity Index (THI)': THI.reduceRegion({ reducer: ee.Reducer.mean(), geometry: ROI, scale: 30 }).get('THI')
  };
}

function loadTrendChart(paramKey) {
  STATE.activeTrendBtn = null;
  STATE.activeTrendHint = null;
  trendContainer.clear();
  trendContainer.add(sep('8px 0 6px 0'));
  trendContainer.add(lblD(TXT[STATE.lang].trendLoading, '10.5px', THEME.warnText, true, '2px 0'));
  statusBox(TXT[STATE.lang].trendLoading, 'warn');

  var data_2004 = processLandsat('LANDSAT/LT05/C02/T1', ['B6', 'B3', 'B4'], ['2004-01-01', '2004-12-31'], 10);
  var data_2014 = processLandsat('LANDSAT/LC08/C02/T1', ['B10', 'B4', 'B5'], ['2014-01-01', '2014-12-31'], 25);
  var data_2024 = processLandsat('LANDSAT/LC09/C02/T1', ['B10', 'B4', 'B5'], ['2024-01-01', '2024-12-31'], 10);

  var chart = ui.Chart.array.values({
    array: ee.Array([data_2004[paramKey], data_2014[paramKey], data_2024[paramKey]]),
    axis: 0,
    xLabels: ['2004', '2014', '2024']
  }).setOptions({
    title: TXT[STATE.lang].trendTitle,
    titleTextStyle: { color: THEME.textPrimary, fontSize: 11, bold: true },
    hAxis: {
      title: TXT[STATE.lang].hAxisYear,
      textStyle: { color: THEME.textSecondary, fontSize: 10 },
      titleTextStyle: { color: THEME.textSecondary, fontSize: 10 }
    },
    vAxis: {
      title: TXT[STATE.lang].vAxisMean,
      textStyle: { color: THEME.textSecondary, fontSize: 10 },
      titleTextStyle: { color: THEME.textSecondary, fontSize: 10 },
      gridlines: { color: THEME.border }
    },
    colors: ['#B91C1C'],
    legend: { position: 'none' },
    lineWidth: 2,
    pointSize: 5,
    backgroundColor: THEME.cardBg,
    chartArea: { backgroundColor: THEME.cardBg, width: '76%', height: '62%' }
  });
  chart.style().set({
    stretch: 'horizontal',
    height: '190px',
    margin: '4px 0 0 0',
    border: '1px solid ' + THEME.border,
    borderRadius: '6px'
  });

  trendContainer.clear();
  trendContainer.add(sep('8px 0 6px 0'));
  trendContainer.add(chart);
  statusBox(
    (STATE.lang === 'EN' ? 'Historical trend (2004–2024) ready.' : 'Tren historis (2004–2024) siap.'),
    'success'
  );
}

// -----------------------------------------------------------------------------
// 9. LANGUAGE SWITCHER & INITIAL AUTO-RENDER
// -----------------------------------------------------------------------------
function switchLang(nextLang) {
  STATE.lang = nextLang;
  btnEN.style().set('fontWeight', nextLang === 'EN' ? 'bold' : 'normal');
  btnEN.style().set('color', nextLang === 'EN' ? THEME.accentDark : THEME.textSecondary);
  btnID.style().set('fontWeight', nextLang === 'ID' ? 'bold' : 'normal');
  btnID.style().set('color', nextLang === 'ID' ? THEME.accentDark : THEME.textSecondary);
  btnToggleResults.setLabel(STATE.rightPanelShown ? TXT[STATE.lang].btnToggleHide : TXT[STATE.lang].btnToggleShow);

  langElems.forEach(function(e) {
    var text = TXT[STATE.lang][e.id];
    if (!text) return;
    if (e.type === 'label') { e.w.setValue(text); }
    else if (e.type === 'button') { e.w.setLabel(text); }
  });

  var curParam = selParam.getValue() || PARAM_KEYS_ID[0];
  selParam.setValue(null, false);
  selParam.items().reset(buildParamItems());
  selParam.setValue(curParam, false);

  if (STATE.lastParamKey) {
    var cfg = DATA_DICT[STATE.lastParamKey];
    kpiParamTile.valueLabel.setValue(STATE.lang === 'EN' ? cfg.shortEN : cfg.shortID);
    renderLegend(cfg);
  }
  if (STATE.activeTrendBtn) { STATE.activeTrendBtn.setLabel(TXT[STATE.lang].btnTrend); }
  if (STATE.activeTrendHint) { STATE.activeTrendHint.setValue(TXT[STATE.lang].hintTrend); }
}

// Initialize UI and auto-render 2024 Land Use on startup
switchLang('EN');
runDashboard();
