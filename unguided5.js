class ItemPerpustakaan {
    constructor(judul, tahun) {
        if (new.target === ItemPerpustakaan) {
            throw new Error("ItemPerpustakaan adalah kelas abstrak!");
        }
        this.judul = judul;
        this.tahun = tahun;
    }

    hitungDenda3551(hariTerlambat) {
        throw new Error("Metode hitungDenda belum diimplementasikan!");
    }

    info3551() {
        console.log(`${this.jenis}: ${this.judul} (${this.tahun})`);
    }

    laporanDenda3551(hariTerlambat) {
        const denda3551 = this.hitungDenda3551(hariTerlambat);

        console.log(
            `${this.judul} terlambat ${hariTerlambat} hari, denda Rp${denda3551.toLocaleString("id-ID")}`
        );
    }
}

class Buku extends ItemPerpustakaan {
    constructor(judul, tahun) {
        super(judul, tahun);
        this.jenis = "Buku";
    }

    hitungDenda3551(hariTerlambat) {
        return Math.max(0, hariTerlambat) * 1000;
    }
}

class DVD extends ItemPerpustakaan {
    constructor(judul, tahun) {
        super(judul, tahun);
        this.jenis = "DVD";
    }

    hitungDenda3551(hariTerlambat) {
        const hari3551 = Math.max(0, hariTerlambat);

        if (hari3551 === 0) {
            return 0;
        }

        return Math.max(hari3551 * 2500, 5000);
    }
}

try {
    const item = new ItemPerpustakaan("Contoh Item", 2024);
} catch (error) {
    console.log("Error:", error.message);
}

const buku3551_1 = new Buku("Algoritma Dasar", 2020);
const buku3551_2 = new Buku("Pemrograman Web", 2022);
const dvd3551_1 = new DVD("Dokumenter Alam", 2019);

buku3551_1.info3551();
buku3551_2.info3551();
dvd3551_1.info3551();

buku3551_1.laporanDenda3551(3);
buku3551_2.laporanDenda3551(0);
dvd3551_1.laporanDenda3551(1);
