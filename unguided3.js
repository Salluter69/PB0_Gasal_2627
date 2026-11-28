class AkunNasabah {
    #pinRahasia;
    
    constructor(namaPemilik, nomorRekening, pinRahasia) {
        this.namaPemilik = namaPemilik;
        this.nomorRekening = nomorRekening;
        this.#pinRahasia = pinRahasia
        this._statusBlokir = "Aktif";
    }

    blokirAkun3551() {
        this._statusBlokir = "Diblokir Sementara";
        console.log(`[BANKING] Akun milik ${this.namaPemilik} telah diblokir.`);
    }

    bukaAkun3551() {
        this._statusBlokir = "Aktif";
        console.log(`[BANKING] Akun milik ${this.namaPemilik} telah dibuka kembali.`);
    }

    getPinRahasia3551() {
        return this.#pinRahasia;
    }

    infoAkunDasar3551() {
        console.log(`Pemilik       : ${this.namaPemilik}`);
        console.log(`No. Rekening  : ${this.nomorRekening}`);
        console.log(`Status Akun   : ${this._statusBlokir}`);
    }
}

class TabunganBerjangka extends AkunNasabah {
    constructor(namaPemilik, nomorRekening, pinRahasia, saldoMinimal) {
        super(namaPemilik, nomorRekening, pinRahasia);
        this.saldoMinimal = saldoMinimal;
    }

    hitungBungaTahunan3551() {
        return this.saldoMinimal * 0.05;
    }

    cetakLaporanAkun3551() {
        console.log("\n=== LAPORAN AKUN TABUNGAN BERJANGKA ===");
        console.log(`Pemilik       : ${this.namaPemilik}`);
        console.log(`No. Rekening  : ${this.nomorRekening}`);
        console.log(`Saldo Dasar   : Rp ${this.saldoMinimal.toLocaleString("id-ID")}`);
        console.log(
            `Estimasi Bunga: Rp ${this.hitungBungaTahunan3551().toLocaleString("id-ID")}`
        );
        console.log(`Status Akun   : ${this._statusBlokir}`);
        console.log(`PIN Transaksi : ${this.getPinRahasia3551()}`);
    }
}

const akun3551 = new TabunganBerjangka(
    "Siti Rahma",
    "882109384",
    "9988",
    50000000
);

akun3551.blokirAkun3551();
akun3551.cetakLaporanAkun3551();
akun3551.getPinRahasia3551();