class PesananRestoran {
    constructor(namaPelanggan, totalHarga) {
        this.namaPelanggan = namaPelanggan;
        this.totalHarga = totalHarga;
    }

    hitungPajak() {
        return this.totalHarga * 0.11;
    }
}

class StrukPrinter {
    cetakStruk(pesanan) {
        console.log('=== STRUK PEMBAYARAN ===');
        console.log(`Pelanggan : ${pesanan.namaPelanggan}`);
        console.log(`Total     : Rp ${pesanan.totalHarga}`);
        console.log(`Pajak 11% : Rp ${pesanan.hitungPajak()}`);
    }
}

class PesananRepository {
    simpanKeDatabase(pesanan) {
        console.log(`[DB] Menyimpan data pesanan milik ${pesanan.namaPelanggan} ke database...`);
    }
}

const pesanan1 = new PesananRestoran("Rina", 100000);
const printer = new StrukPrinter();
const repository = new PesananRepository();

printer.cetakStruk(pesanan1);
repository.simpanKeDatabase(pesanan1);
