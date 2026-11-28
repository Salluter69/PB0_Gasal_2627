const IBisaDicetak3551 = {
    cetak3551() {
        throw new Error("Metode cetak() harus diimplementasikan!");
    }
};

const IBisaDikirim3551 = {
    kirim3551(tujuan) {
        throw new Error("Metode kirim() harus diimplementasikan!");
    }
};

class Dokumen3551 {
    constructor(judul, penulis) {
        if (new.target === Dokumen3551) {
            throw new Error("Dokumen adalah kelas abstrak!");
        }
        this.judul3551 = judul;
        this.penulis3551 = penulis;
    }

    isi3551() {
        throw new Error("Metode isi() harus diimplementasikan!");
    }

    ringkasan3551() {
        console.log(`Ringkasan: ${this.judul3551} oleh ${this.penulis3551}`);
    }
}

class Invoice3551 extends Dokumen3551 {
    constructor(judul, penulis, totalTagihan) {
        super(judul, penulis);
        this.totalTagihan3551 = totalTagihan;
    }

    isi3551() {
        console.log(`Isi invoice: total tagihan Rp${this.totalTagihan3551}`);
    }

    cetak3551() {
        console.log(`Mencetak ${this.judul3551}...`);
    }

    kirim3551(tujuan) {
        console.log(`Mengirim Invoice ${this.judul3551} ke ${tujuan}`);
    }
}

class Laporan3551 extends Dokumen3551 {
    isi3551() {
        console.log(`Isi laporan: ${this.judul3551}`);
    }

    cetak3551() {
        console.log(`Mencetak ${this.judul3551}...`);
    }
}

Object.assign(Laporan3551.prototype, IBisaDikirim3551);

try {
    const dokumen3551 = new Dokumen3551("Dokumen Umum", "Admin");
} catch (error) {
    console.log(`Error: ${error.message}`);
}

const invoice3551 = new Invoice3551("INV-001","Toko Maju","1.500.000");

invoice3551.ringkasan3551();
invoice3551.isi3551();
invoice3551.cetak3551();
invoice3551.kirim3551("hansellchristyanto@gmail.com");

const laporan3551 = new Laporan3551("Laporan Q3", "Tim Data");
laporan3551.ringkasan3551();
laporan3551.cetak3551();

try {
    laporan3551.kirim3551("hansellchristyanto@gmail.com");
} catch (error) {
    console.log(`Error: ${error.message}`);
}
