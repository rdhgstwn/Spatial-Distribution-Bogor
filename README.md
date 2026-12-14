# Spatial Distribution Analysis of Bogor City (2004, 2014, 2024)

<p>
  <img src="https://img.shields.io/badge/Google_Earth_Engine-4285F4?style=flat&logo=googleearthengine&logoColor=FFFFFF" alt="Google Earth Engine" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=1D1D1F" alt="JavaScript" />
  <img src="https://img.shields.io/badge/Landsat_5_%7C_8_%7C_9-047857?style=flat" alt="Landsat 5 8 9" />
  <a href="https://doi.org/10.23960/jpg.v13.i2.33610"><img src="https://img.shields.io/badge/DOI-10.23960%2Fjpg.v13.i2.33610-1D4ED8?style=flat" alt="DOI 10.23960/jpg.v13.i2.33610" /></a>
  <img src="https://img.shields.io/badge/Bilingual-EN_%2F_ID-B45309?style=flat" alt="Bilingual EN/ID" />
  <img src="https://img.shields.io/badge/License-MIT-334155?style=flat" alt="MIT License" />
</p>

Interactive **Google Earth Engine (GEE)** WebGIS application accompanying the peer-reviewed study on land use change, Land Surface Temperature (LST), Air Temperature (Ta), Relative Humidity (RH), Temperature-Humidity Index (THI), and NDVI dynamics in Bogor City across **2004**, **2014**, and **2024**.

**[Open Live GEE App](https://ee-rdhgstwnn18.projects.earthengine.app/view/perubahan-land-use-lst-dan-thi-kota-bogor-2014-2014-2024)** · **[Read Journal Paper (DOI)](https://doi.org/10.23960/jpg.v13.i2.33610)** · **[Portfolio (rdhgstwn.vercel.app)](https://rdhgstwn.vercel.app)**

![Bogor City 2024 Land Use Map and Area Distribution Dashboard](assets/preview.png)

## Published Journal Article

This repository provides the visualization source code for the following peer-reviewed paper:

> **Spatial Distribution Analysis of Land Use, Land Surface Temperature, and Temperature-Humidity Index in Bogor City in 2004, 2014, and 2024**  
> Ridho Gustiawan, Erwin Hermawan, Nurul Kamilah, Dewi Primasari  
> *Jurnal Penelitian Geografi (JPG)*, Vol. 13, No. 2, pp. 187-206, September 2025  
> DOI: [10.23960/jpg.v13.i2.33610](https://doi.org/10.23960/jpg.v13.i2.33610) | [Journal Page](https://jpips.fkip.unila.ac.id/index.php/jpg/article/view/21)

## Research Summary & Key Findings

Urban growth in Bogor City between 2004 and 2024 replaced agricultural fields and vegetation with built-up areas, raising surface heat and lowering thermal comfort:

- **Land Use Classification:** Random Forest (RF) achieved **89.53%** accuracy compared to Support Vector Machine (SVM) at **74.07%**.
- **Built-up Expansion:** Built-up land grew by **2,074 ha**, rising from **4,371 ha** (2004) to **6,445 ha** (2024).
- **Surface Warming:** Mean Land Surface Temperature (LST) rose from **26.16°C** to **27.13°C**.
- **Thermal Comfort Shift:** Mean Temperature-Humidity Index (THI) rose from **24.30** to **24.90**, indicating expanding Urban Heat Island (UHI) pressure and a stronger need for green open space planning.

## Repository Scope & Features

[`Spatial-Distribution-Bogor.js`](Spatial-Distribution-Bogor.js) contains the **GEE web application interface and on-demand Landsat trend computation**. Pre-classified land use maps (from the Random Forest pipeline) and zonal parameter layers load from GEE FeatureCollection assets rather than running model training inside the browser UI.

Core capabilities in the app:

- **Multi-temporal Spatial Viewer:** Switch between **2004**, **2014**, and **2024** across six spatial parameters clipped to the Bogor City administrative boundary, with live layer opacity control and automatic 2024 Land Use rendering on startup.
- **Interactive Area Charts:** Generates column charts showing area distribution in hectares (`Luas_Ha`) per class.
- **On-Demand Historical Trend (2004–2024):** Computes mean parameter trends directly from Landsat 5, 8, and 9 imagery combined with SRTM DEM for LST, NDVI, Ta, RH, and THI.
- **Bilingual Graphite Pro UI (`EN` / `ID`):** Unified three-pane card workspace with an embedded publication methodology modal and DOI reference link.

### Spatial Parameters

| Parameter | Years | Classes / Range | Chart Property |
| :--- | :--- | :--- | :--- |
| Land Use | 2004, 2014, 2024 | Water Body, Built-up Area, Plantation, Paddy Field, Forest, Open Land, Shrub | `Nama_kelas` |
| Land Surface Temperature (LST) | 2004, 2014, 2024 | `< 24°C`, `24-26°C`, `26-28°C`, `28-30°C`, `> 30°C` | `Suhu_°C` |
| Air Temperature (Ta) | 2004, 2014, 2024 | `< 22°C`, `22-24°C`, `24-26°C`, `26-28°C`, `28-30°C`, `> 30°C` | `Suhu_°C` |
| Relative Humidity (RH) | 2004, 2014, 2024 | `< 20%`, `20-40%`, `40-60%`, `73-80%`, `> 80%` | `Persen` |
| Temperature-Humidity Index (THI) | 2004, 2014, 2024 | Uncomfortable (Cold), Comfortable, Moderately Comfortable, Uncomfortable (Hot) | `THI` |
| Normalized Difference Vegetation Index (NDVI) | 2004, 2014, 2024 | Sparse Vegetation, Moderate Vegetation, Dense Vegetation | `NDVI` |

## Data Sources & Algorithm Formulas

The on-demand historical trend module queries Google Earth Engine public collections:

- **2004:** `LANDSAT/LT05/C02/T1` (bands `B6`, `B3`, `B4`; `CLOUD_COVER < 10%`)
- **2014:** `LANDSAT/LC08/C02/T1` (bands `B10`, `B4`, `B5`; `CLOUD_COVER < 25%`)
- **2024:** `LANDSAT/LC09/C02/T1` (bands `B10`, `B4`, `B5`; `CLOUD_COVER < 10%`)
- **Elevation:** `USGS/SRTMGL1_003` (30 m resolution)

Parameter extraction formulas:

1. **LST (°C):** `LST = (K2 / ln(K1 / L + 1)) - 273.15`
2. **NDVI:** `NDVI = (NIR - Red) / (NIR + Red)`
3. **Air Temperature (°C):** `Ta = 2.5701 + (0.9147 * LST) - (0.0047 * DEM)`
4. **Relative Humidity (%):** `RH = 112.4677 - (1.3478 * LST) + (23.1877 * NDVI)`
5. **THI:** `THI = Ta - ((0.55 - 0.0055 * RH) * (Ta - 14.5))`

## Running in Google Earth Engine

1. Open the [Google Earth Engine Code Editor](https://code.earthengine.google.com/).
2. Create a new script and paste the contents of [`Spatial-Distribution-Bogor.js`](Spatial-Distribution-Bogor.js).
3. Click **Run** to launch the interactive interface in the map viewport.

> **Note on GEE Assets:** The script references 19 FeatureCollection assets under `projects/ee-rdhgstwnn18/assets/Spatial-Distribution-Bogor/` (the Bogor City boundary plus 6 parameters across 3 years). If you adapt this script for another study area, replace the paths in `ROI` and `DATA_DICT` with your own FeatureCollection assets containing `gridcode`, `Luas_Ha`, and the class label property listed in the table above.

## Repository Structure

```text
.
├── Spatial-Distribution-Bogor.js   # Google Earth Engine App source code
├── assets/
│   └── preview.png                 # GEE App interface screenshot
├── CITATION.cff                    # Machine-readable citation metadata
├── LICENSE                         # MIT License for source code
├── README.md                       # Project documentation
└── .gitignore                      # Git ignore rules
```

## Citation

If you use this application or code in your research, cite the published article:

**APA:**

> Gustiawan, R., Hermawan, E., Kamilah, N., & Primasari, D. (2025). Spatial Distribution Analysis of Land Use, Land Surface Temperature, and Temperature-Humidity Index in Bogor City in 2004, 2014, and 2024. *Jurnal Penelitian Geografi*, 13(2), 187-206. https://doi.org/10.23960/jpg.v13.i2.33610

**BibTeX:**

```bibtex
@article{gustiawan2025bogor,
  author  = {Gustiawan, Ridho and Hermawan, Erwin and Kamilah, Nurul and Primasari, Dewi},
  title   = {Spatial Distribution Analysis of Land Use, Land Surface Temperature, and Temperature-Humidity Index in Bogor City in 2004, 2014, and 2024},
  journal = {Jurnal Penelitian Geografi},
  year    = {2025},
  month   = sep,
  volume  = {13},
  number  = {2},
  pages   = {187--206},
  doi     = {10.23960/jpg.v13.i2.33610},
  url     = {https://jpips.fkip.unila.ac.id/index.php/jpg/article/view/21}
}
```

## License

The source code in this repository is released under the [MIT License](LICENSE). The accompanying journal article is published under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
