# Penjelasan Kode `unguided7.1.js`

## 1. Tujuan Program

Program ini menyimulasikan sistem pembayaran dengan beberapa metode pembayaran. Program menunjukkan penggunaan:

- **Class dan object** untuk merepresentasikan gateway pembayaran.
- **Duck typing dan polimorfisme** untuk memproses gateway berbeda melalui method yang sama.
- **Konversi dan validasi input** untuk memeriksa nominal transaksi.
- **`try...catch...finally`** untuk menangani error dan menjalankan pembersihan.

> Seluruh operasi pembayaran dan koneksi bank dalam program ini hanya simulasi. `console.log()` menampilkan pesan, bukan benar-benar memotong saldo, membuka koneksi TLS, atau menyimpan audit log.

## 2. Class Metode Pembayaran

### 2.1 `GatewayQRIS`

```js
class GatewayQRIS {
    otorisasi(transaksi) {
        console.log(`[QRIS] Berhasil memotong saldo Rp ${transaksi.jumlah} untuk merchant ${transaksi.merchant} via scan QR.`);
    }
}
```

Class ini merepresentasikan pembayaran melalui QRIS. Method `otorisasi(transaksi)` menerima objek dengan properti:

| Properti | Kegunaan |
| --- | --- |
| `jumlah` | Menyimpan nominal pembayaran |
| `merchant` | Menyimpan nama toko atau penerima pembayaran |

Penulisan `${transaksi.jumlah}` dan `${transaksi.merchant}` memasukkan nilai ke dalam string. Sintaks ini disebut **template literal**, menggunakan tanda backtick.

### 2.2 `GatewayVirtualAccount`

```js
class GatewayVirtualAccount {
    otorisasi(transaksi) {
        console.log(`[VA] Berhasil verifikasi transfer VA Rp ${transaksi.jumlah} untuk merchant ${transaksi.merchant} via jaringan ATM.`);
    }
}
```

Class ini merepresentasikan pembayaran melalui virtual account. Method-nya juga bernama `otorisasi()`, tetapi pesan yang ditampilkan berbeda dari QRIS.

Kesamaan nama method memungkinkan kedua objek diproses oleh fungsi pembayaran yang sama.

### 2.3 `KartuKedaluwarsa`

```js
class KartuKedaluwarsa {
    gesekKartu(transaksi) {
        console.log(`[SWIPE] Kartu digesek untuk Rp ${transaksi.jumlah}`);
    }
}
```

Class ini hanya memiliki method `gesekKartu()`, bukan `otorisasi()`. Karena fungsi pembayaran membutuhkan `otorisasi()`, penggunaan objek ini akan menimbulkan error.

> Nama class tidak berarti program memeriksa masa berlaku kartu. Tidak ada pemeriksaan tanggal kedaluwarsa; kegagalan terjadi karena method yang dibutuhkan tidak tersedia.

## 3. Fungsi `jalankanPembayaran()`

```js
function jalankanPembayaran(gateway, dataInput, merchant)
```

Fungsi ini mengatur proses pembayaran dari awal hingga akhir.

| Parameter | Keterangan | Contoh |
| --- | --- | --- |
| `gateway` | Objek metode pembayaran | `qris` atau `va` |
| `dataInput` | Nominal yang akan divalidasi | `75000` atau `"250000"` |
| `merchant` | Nama penerima pembayaran | `"Tokopedia"` |

### 3.1 Menyiapkan status koneksi

```js
let koneksiBankTerbuka = false;
```

Variabel ini mencatat status koneksi dalam simulasi. Nilai `false` berarti koneksi belum terbuka. Variabel diletakkan sebelum `try` agar juga dapat diakses oleh `finally`.

### 3.2 Memulai proses dalam `try`

```js
try {
    koneksiBankTerbuka = true;
    console.log("[BANK API] Koneksi TLS terenkripsi berhasil dibuka ke pusat kliring.");
```

Blok `try` berisi proses yang mungkin menghasilkan error. Status koneksi diubah menjadi `true`, kemudian pesan pembukaan koneksi ditampilkan.

Jika ada error di dalam `try`, sisa perintah dalam blok tersebut dilewati dan eksekusi berpindah ke `catch`.

### 3.3 Mengonversi nominal berbentuk string

```js
let nominalValid = dataInput;

if (typeof nominalValid === "string") {
    nominalValid = Number(nominalValid);
}
```

Input disimpan dalam variabel lokal. Jika tipenya string, `Number()` mencoba mengubahnya menjadi angka.

Contoh:

```js
Number("250000"); // 250000
Number("abc");    // NaN
```

`NaN` berarti *Not-a-Number*, yaitu nilai yang menunjukkan hasil konversi atau operasi bukan angka yang valid.

### 3.4 Memvalidasi tipe data

```js
if (typeof nominalValid !== "number" || Number.isNaN(nominalValid)) {
    throw new Error("Tipe data nominal pembayaran tidak dapat diproses!");
}
```

Input ditolak jika salah satu kondisi berikut terpenuhi:

1. Tipenya bukan `number`.
2. Nilainya `NaN`.

Operator `||` berarti **atau**. Pemeriksaan `Number.isNaN()` diperlukan karena `typeof NaN` menghasilkan `"number"`.

`throw new Error(...)` melempar error dengan pesan tertentu agar ditangani oleh `catch`.

### 3.5 Memvalidasi besar nominal

```js
if (nominalValid <= 0) {
    throw new Error("Jumlah transaksi harus lebih besar dari 0!");
}
```

Nominal harus lebih besar dari nol. Nilai `0` dan angka negatif akan ditolak.

### 3.6 Membuat objek transaksi

```js
let transaksi = {jumlah: nominalValid, merchant: merchant};
```

Objek ini menggabungkan nominal yang telah diperiksa dan nama merchant. Contohnya:

```js
{
    jumlah: 75000,
    merchant: "Kopi Kenangan"
}
```

### 3.7 Menjalankan otorisasi

```js
gateway.otorisasi(transaksi);
```

Method yang dijalankan bergantung pada objek `gateway`:

- Objek QRIS menjalankan `GatewayQRIS.otorisasi()`.
- Objek VA menjalankan `GatewayVirtualAccount.otorisasi()`.
- Objek tanpa method `otorisasi()` menyebabkan `TypeError`.

Pola ini menggunakan **duck typing**: fungsi tidak memeriksa asal class objek, tetapi langsung menggunakan method yang diharapkan tersedia.

Pola tersebut juga menunjukkan **polimorfisme**, yaitu satu pemanggilan method dapat menghasilkan perilaku berbeda sesuai objeknya. Kedua class gateway tidak perlu memiliki hubungan pewarisan untuk digunakan dengan cara ini.

### 3.8 Menampilkan keberhasilan

```js
console.log("[SUKSES] Transaksi berhasil diselesaikan.");
```

Pesan ini hanya muncul jika validasi dan pemanggilan `otorisasi()` selesai tanpa melempar error.

## 4. Penanganan Error dengan `catch`

```js
catch (error) {
    console.log("[TRANSAKSI BATAL] Terjadi kesalahan: " + error.message);
}
```

Blok `catch` menangani error yang muncul di dalam `try`, baik error yang dibuat melalui `throw` maupun error bawaan JavaScript.

`error.message` berisi pesan kesalahan. Karena error ditangani tanpa dilempar ulang, program dapat melanjutkan pemanggilan transaksi berikutnya.

## 5. Pembersihan dengan `finally`

```js
finally {
    if (koneksiBankTerbuka === true) {
        koneksiBankTerbuka = false;
        console.log("[FINALLY CLEANUP] Menutup sesi soket koneksi bank, merilis memori enkripsi, dan menyimpan audit trail log.");
    }

    console.log("------------------------------------------------------------\n");
}
```

Blok `finally` dijalankan setelah `try` atau `catch`, baik transaksi berhasil maupun gagal.

Pada program ini, blok tersebut:

1. Memeriksa status koneksi.
2. Mengubah status koneksi menjadi tertutup jika sebelumnya terbuka.
3. Menampilkan pesan pembersihan.
4. Mencetak garis pemisah dan baris baru melalui `\n`.

Dalam aplikasi nyata, pola ini berguna untuk memastikan sumber daya tetap dibersihkan saat proses gagal. Pada kode ini, pembersihan hanya disimulasikan melalui perubahan variabel dan pesan console.

## 6. Pembuatan Objek

```js
const qris = new GatewayQRIS();
const va = new GatewayVirtualAccount();
const kartuBasi = new KartuKedaluwarsa();
```

Kata kunci `new` membuat objek dari masing-masing class.

| Objek | Class | Method yang tersedia |
| --- | --- | --- |
| `qris` | `GatewayQRIS` | `otorisasi()` |
| `va` | `GatewayVirtualAccount` | `otorisasi()` |
| `kartuBasi` | `KartuKedaluwarsa` | `gesekKartu()` |

## 7. Analisis Empat Pemanggilan

### 7.1 QRIS dengan nominal angka

```js
jalankanPembayaran(qris, 75000, "Kopi Kenangan");
```

- `75000` sudah bertipe angka dan lebih besar dari nol.
- Objek transaksi dibuat.
- `qris.otorisasi()` dijalankan.
- Pesan sukses ditampilkan.
- `finally` dijalankan.

**Hasil: transaksi berhasil.**

### 7.2 Virtual account dengan nominal string

```js
jalankanPembayaran(va, "250000", "Tokopedia");
```

- String `"250000"` dikonversi menjadi angka `250000`.
- Nominal lolos validasi.
- `va.otorisasi()` dijalankan.
- Pesan sukses ditampilkan.
- `finally` dijalankan.

**Hasil: transaksi berhasil setelah konversi tipe.**

### 7.3 QRIS dengan input array

```js
jalankanPembayaran(qris, [10000, 20000], "Shopee");
```

- Input berupa array, sehingga tidak masuk ke konversi khusus string.
- `typeof` pada array menghasilkan `"object"`, bukan `"number"`.
- Validasi melempar error sebelum otorisasi dijalankan.
- `catch` menampilkan pesan berikut:

```text
[TRANSAKSI BATAL] Terjadi kesalahan: Tipe data nominal pembayaran tidak dapat diproses!
```

- `finally` tetap dijalankan.

**Hasil: transaksi gagal pada validasi tipe data.**

### 7.4 Gateway tanpa method `otorisasi()`

```js
jalankanPembayaran(kartuBasi, 100000, "Indomaret");
```

- Nominal `100000` lolos validasi.
- Objek transaksi dibuat.
- Fungsi mencoba memanggil `gateway.otorisasi(transaksi)`.
- Objek `kartuBasi` tidak memiliki method tersebut sehingga terjadi `TypeError`.
- `catch` menangani error. Pesannya umumnya:

```text
[TRANSAKSI BATAL] Terjadi kesalahan: gateway.otorisasi is not a function
```

- `finally` tetap dijalankan.

**Hasil: transaksi gagal pada pemanggilan otorisasi, bukan karena pemeriksaan tanggal kedaluwarsa.**

## 8. Ringkasan Hasil

| Merchant | Input nominal | Gateway | Hasil |
| --- | --- | --- | --- |
| Kopi Kenangan | `75000` | QRIS | Berhasil |
| Tokopedia | `"250000"` | Virtual account | Berhasil setelah konversi |
| Shopee | `[10000, 20000]` | QRIS | Gagal karena tipe input |
| Indomaret | `100000` | Kartu Kedaluwarsa | Gagal karena tidak memiliki `otorisasi()` |

Semua pemanggilan menampilkan pesan pembukaan koneksi terlebih dahulu dan menjalankan `finally` di akhir.

## 9. Batasan Program

- Pembayaran, koneksi bank, dan audit log hanya berupa simulasi.
- Tidak ada pemeriksaan nama merchant maupun tanggal kedaluwarsa kartu.
- Validasi nominal belum menolak `Infinity`, karena nilai tersebut bertipe `number`, bukan `NaN`, dan lebih besar dari nol. Sistem nyata sebaiknya juga memeriksa `Number.isFinite()` dan aturan nominal yang berlaku.
- Kode berjalan secara sinkron; tidak ada permintaan jaringan atau proses pembayaran asinkron.

## 10. Kesimpulan

Program memisahkan perilaku metode pembayaran ke dalam class, sedangkan fungsi `jalankanPembayaran()` menangani alur bersama: membuka status koneksi, memvalidasi nominal, menjalankan otorisasi, menangani error, dan melakukan pembersihan.

Pelajaran utamanya adalah bahwa objek dengan method yang sesuai dapat diproses oleh fungsi yang sama, sedangkan `try...catch...finally` membantu mengelola keberhasilan, kegagalan, dan pembersihan secara terstruktur.
