class MahasiswaKRS {
    constructor(namaMahasiswa, npm, jumlahSks, hargaPerSks) {
        this.namaMahasiswa = namaMahasiswa;
        this.npm = npm;
        this.jumlahSks = jumlahSks;
        this.hargaPerSks = hargaPerSks;
    }
}

class ValidatorKRS {
    validasi(krs) {
        if (krs.jumlahSks > 24 || krs.jumlahSks < 1) {
            throw new Error(
                `Jumlah SKS (${krs.jumlahSks}) tidak valid! Maksimal 24 SKS.`);
        }
        return true;
    }
}

class KalkulatorSPP {
    hitungTotal(krs) {
        return 1500000 + (krs.jumlahSks * krs.hargaPerSks);
    }
}

class KRSPrinter {
    cetak(krs, totalTagihan) {
        console.log("======================================");
        console.log("KARTU RENCANA STUDI (KRS)");
        console.log(`Nama    : ${krs.namaMahasiswa} (${krs.npm})`);
        console.log(`SKS     : ${krs.jumlahSks} SKS`);
        console.log(`Tagihan SPP : Rp ${totalTagihan}`);
        console.log("======================================");
    }
}

class KRSRepository {
    simpan(krs) {
        console.log(`[DB AKADEMIK] Menyimpan data KRS NPM ${krs.npm} ke tabel tb_krs...`);
    }
}

function prosesPengisianKRS(krs) {
    try {
        const validator = new ValidatorKRS();
        const kalkulator = new KalkulatorSPP();
        const printer = new KRSPrinter();
        const repository = new KRSRepository();

        validator.validasi(krs);

        const totalTagihan = kalkulator.hitungTotal(krs);

        printer.cetak(krs, totalTagihan);

        repository.simpan(krs);

    } catch (error) {
        console.log(`[ERROR] ${error.message}`);
    }
}

console.log("===== UJI 1: SUKSES =====");
const mahasiswa1 = new MahasiswaKRS("Afreeza","241712884",20,250000);
prosesPengisianKRS(mahasiswa1);

console.log("");

console.log("===== UJI 2: GAGAL VALIDASI =====");
const mahasiswa2 = new MahasiswaKRS("Budi","241712999",26,250000);
prosesPengisianKRS(mahasiswa2);