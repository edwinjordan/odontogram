# Odontogram - Sistem Grafik Gigi Digital

[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow.svg)](https://www.javascript.com/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

Sistem odontogram digital yang lengkap dan interaktif untuk pencatatan kondisi gigi. Dibangun dengan JavaScript murni tanpa dependensi eksternal.

![Odontogram Preview](screenshot.png)

## Fitur Utama

### 🦷 Diagram Gigi Lengkap
- **Gigi Dewasa**: 32 gigi dengan penomoran FDI/ISO (11-18, 21-28, 31-38, 41-48)
- **Gigi Susu**: 20 gigi dengan penomoran FDI/ISO (51-55, 61-65, 71-75, 81-85)
- Tampilan visual yang akurat untuk setiap jenis gigi (seri, taring, premolar, geraham)

### 🎨 Kondisi Gigi yang Didukung
- **Normal** - Gigi sehat
- **Karies** - Lubang gigi
- **Tambalan Amalgam** - Tambalan perak
- **Tambalan Komposit** - Tambalan sewarna gigi
- **Tambalan GIC** - Glass Ionomer Cement
- **Mahkota/Crown** - Mahkota gigi
- **Bridge** - Jembatan gigi
- **Perawatan Saluran Akar** - PSA/Root Canal Treatment
- **Ekstraksi** - Gigi dicabut
- **Tidak Ada** - Gigi hilang
- **Impaksi** - Gigi impaksi
- **Fraktur** - Gigi patah
- **Sealant** - Pelapis gigi
- **Veneer** - Veneer gigi
- **Implan** - Implan gigi
- **Gigi Tiruan** - Gigi palsu

### 📍 Permukaan Gigi Detail
- **Oklusal/Insisal** - Permukaan kunyah/tepi potong
- **Mesial** - Sisi ke arah garis tengah
- **Distal** - Sisi menjauhi garis tengah
- **Bukal/Labial** - Sisi pipi/bibir
- **Lingual/Palatal** - Sisi lidah/langit-langit

### 💻 Fitur Aplikasi
- ✅ Interaktif dengan klik per permukaan gigi
- ✅ Undo/Redo dengan Ctrl+Z/Ctrl+Y
- ✅ Export data ke JSON
- ✅ Import data dari JSON
- ✅ Print odontogram
- ✅ Info panel saat hover
- ✅ Legend kondisi yang interaktif
- ✅ Desain responsif (mobile, tablet, desktop)
- ✅ Dark mode support
- ✅ Tanpa dependensi eksternal

## Cara Penggunaan

### Instalasi Sederhana

1. Clone atau download repository ini
2. Buka file `index.html` di browser

### Sebagai Library

```html
<!-- Include CSS -->
<link rel="stylesheet" href="css/odontogram.css">

<!-- Include JavaScript -->
<script src="js/odontogram.js"></script>

<!-- Container -->
<div id="odontogram-app"></div>

<!-- Initialize -->
<script>
    const odontogram = new Odontogram('#odontogram-app', {
        mode: 'adult',           // 'adult' atau 'deciduous'
        toothSize: 60,           // Ukuran gigi dalam pixel
        showLabels: true,        // Tampilkan nomor gigi
        showLegend: true,        // Tampilkan legend
        editable: true,          // Izinkan edit
        onConditionChange: function(toothNumber, surface, condition) {
            console.log('Kondisi berubah:', toothNumber, surface, condition);
        }
    });
</script>
```

### API Reference

#### Constructor Options

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `mode` | string | `'adult'` | Mode gigi: `'adult'` atau `'deciduous'` |
| `toothSize` | number | `60` | Ukuran gigi dalam pixel |
| `showLabels` | boolean | `true` | Tampilkan nomor gigi |
| `showLegend` | boolean | `true` | Tampilkan legend kondisi |
| `editable` | boolean | `true` | Izinkan edit |
| `onConditionChange` | function | `null` | Callback saat kondisi berubah |
| `onToothClick` | function | `null` | Callback saat gigi diklik |

#### Methods

```javascript
// Get data gigi
const data = odontogram.getData();

// Set data gigi
odontogram.setData(data);

// Get ringkasan kondisi
const summary = odontogram.getSummary();

// Undo
odontogram.undo();

// Redo
odontogram.redo();

// Clear semua kondisi
odontogram.clearAll();

// Export ke JSON file
odontogram.exportData();

// Import dari JSON
odontogram.importData(data);

// Print odontogram
odontogram.print();

// Destroy instance
odontogram.destroy();
```

#### Global Objects

```javascript
// Daftar kondisi yang tersedia
console.log(OdontogramConditions);

// Daftar permukaan gigi
console.log(OdontogramSurfaces);
```

## Struktur Proyek

```
odontogram/
├── index.html          # Demo page
├── css/
│   └── odontogram.css  # Styling
├── js/
│   └── odontogram.js   # Main JavaScript library
└── README.md           # Dokumentasi
```

## Penomoran Gigi (FDI/ISO)

### Gigi Dewasa (Permanent Teeth)
```
        Kuadran 1 (Kanan Atas)  |  Kuadran 2 (Kiri Atas)
        18 17 16 15 14 13 12 11 | 21 22 23 24 25 26 27 28
        ─────────────────────────────────────────────────
        48 47 46 45 44 43 42 41 | 31 32 33 34 35 36 37 38
        Kuadran 4 (Kanan Bawah) |  Kuadran 3 (Kiri Bawah)
```

### Gigi Susu (Deciduous Teeth)
```
        Kuadran 5 (Kanan Atas)  |  Kuadran 6 (Kiri Atas)
              55 54 53 52 51    |    61 62 63 64 65
        ─────────────────────────────────────────────────
              85 84 83 82 81    |    71 72 73 74 75
        Kuadran 8 (Kanan Bawah) |  Kuadran 7 (Kiri Bawah)
```

## Browser Support

- ✅ Chrome (terbaru)
- ✅ Firefox (terbaru)
- ✅ Safari (terbaru)
- ✅ Edge (terbaru)
- ✅ Opera (terbaru)

## Lisensi

MIT License - Bebas digunakan untuk keperluan pribadi maupun komersial.

## Kontribusi

Kontribusi sangat diterima! Silakan buat issue atau pull request.

## Author

Dibuat dengan ❤️ untuk komunitas kesehatan gigi Indonesia