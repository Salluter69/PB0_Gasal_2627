class Obat {
    constructor(nama, harga, stok) {
        this.nama = nama;
        this.harga = harga;
        this.stok = stok;
    }
}

class Apotek {
    static totalTransaksi = 0;
    constructor(nama) {
        this.nama = nama;
        this.daftarObat = [];
    }

    tambahObat(obat) {
        if (!(obat instanceof Obat)) {
            throw new Error("Hanya objek Obat yang dapat ditambahkan!");
        }
        this.daftarObat.push(obat);
    }

    jual(nama, jumlah) {
        const obat = this.daftarObat.find(
            (item) => item.nama === nama
        );

        if (!obat) {
            throw new Error(`Obat ${nama} tidak ditemukan!`);
        }

        if (obat.stok < jumlah) {
            throw new Error(`Stok ${nama} tidak mencukupi!`);
        }
        obat.stok -= jumlah;
        Apotek.totalTransaksi++;

        console.log(`[TERJUAL] ${jumlah} ${nama} seharga Rp ${obat.harga * jumlah}.`);
    }

    static hitungNilaiStok(apotek) {
        return apotek.daftarObat.reduce(
            (total, obat) => total + (obat.harga * obat.stok), 0
        );
    }
}
console.log("=== PHARMACY STOCK CONTROLLER ===");

const apotek = new Apotek("Apotek Waras");
const paracetamol = new Obat("Paracetamol", 5000, 20);
const amoxicillin = new Obat("Amoxicillin", 12000, 10);

apotek.tambahObat(paracetamol);
apotek.tambahObat(amoxicillin);

try {
    apotek.jual("Paracetamol", 3);
} catch (error) {
    console.log("[GAGAL] " + error.message);
}

try {
    apotek.jual("Amoxicillin", 15);
} catch (error) {
    console.log("[GAGAL] " + error.message);
}

try {
    apotek.jual("Vitamin C", 1);
} catch (error) {
    console.log("[GAGAL] " + error.message);
}

try {
    apotek.tambahObat({ nama: "Obat Palsu" });
} catch (error) {
    console.log("[GAGAL] " + error.message);
}

console.log(`Nilai Stok Akhir: Rp ${Apotek.hitungNilaiStok(apotek)}`);
console.log(`Total Transaksi Berhasil: ${Apotek.totalTransaksi}`);