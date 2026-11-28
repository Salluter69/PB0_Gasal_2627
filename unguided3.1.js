class ProdukGlobal {
    #tokenSupplier;
    
    constructor(namaProduk, kategoriProduk, tokenSupplier) {
        this.namaProduk = namaProduk;
        this.kategoriProduk = kategoriProduk;
        this.#tokenSupplier = tokenSupplier;
        this._statusStok = "Tersedia";
    }

    tandaiHabis3551() {
        this._statusStok = "Habis";
        console.log(`[E-COMMERCE] Produk ${this.namaProduk} stoknya telah habis.`);
    }

    restockProduk3551() {
        this._statusStok = "Tersedia";
        console.log(`[E-COMMERCE] Produk ${this.namaProduk} berhasil di-restock.`);
    }

    getToken3551() {
        return this.#tokenSupplier;
    }

    infoProdukDasar3551() {
        console.log(`Produk: ${this.namaProduk} | Kategori: ${this.kategoriProduk}`);
        console.log(`Status Stok: ${this._statusStok}`);
    }
}

class Elektronik extends ProdukGlobal {
    constructor(namaProduk, kategoriProduk, tokenSupplier, garansiBulan) {
        super(namaProduk, kategoriProduk, tokenSupplier);
        this.garansiBulan = garansiBulan;
    }

    cekGaransi3551() {
        console.log(`Masa Garansi Resmi: ${this.garansiBulan} Bulan`);
    }
}

class Fashion extends ProdukGlobal {
    constructor(namaProduk, kategoriProduk, tokenSupplier, ukuranBaju) {
        super(namaProduk, kategoriProduk, tokenSupplier);
        this.ukuranBaju = ukuranBaju;
    }

    cekUkuran3551() {
        console.log(`Ukuran Tersedia: ${this.ukuranBaju}`);
    }
}

class LaptopGaming extends Elektronik {
    constructor(namaProduk,kategoriProduk,tokenSupplier,garansiBulan,spesifikasiVGA) {

        super(namaProduk,kategoriProduk,tokenSupplier,garansiBulan);
        this.spesifikasiVGA = spesifikasiVGA;
    }

    analisisPerforma3551() {
        console.log(`Kelas Performa: High-End Gaming`);
        console.log(`VGA: ${this.spesifikasiVGA}`);
    }

    infoLengkap3551() {
        console.log("\n--- KATALOG LAPTOP GAMING ---");
        this.infoProdukDasar3551();
        this.cekGaransi3551();
        this.analisisPerforma3551();
        console.log(`Token Supplier: ${this.getToken3551()}`);
    }
}

class JaketWinter extends Fashion {
    constructor(namaProduk,kategoriProduk,tokenSupplier,ukuranBaju,ketahananSuhu) {
        super(namaProduk,kategoriProduk,tokenSupplier,ukuranBaju);
        this.ketahananSuhu = ketahananSuhu;
    }

    analisisCuaca3551() {
        console.log(`Ketahanan Suhu Ekstrem: hingga ${this.ketahananSuhu}`);
        console.log(`Bahan: Bulu Angsa Waterproof`);
    }

    infoLengkap3551() {
        console.log("\n--- KATALOG JAKET WINTER ---");
        this.infoProdukDasar3551();
        this.cekUkuran3551();
        this.analisisCuaca3551();
        console.log(`Token Supplier: ${this.getToken3551()}`);
    }
}

const laptop3551 = new LaptopGaming("ROG Strix G16","Komputer","SUPP#9921",24,"NVIDIA RTX 4070 8GB");
const jaket3551 = new JaketWinter("Polaris Mountain","Pakaian Musim Dingin","SUPP#8832","XL","-20°C");

laptop3551.tandaiHabis3551();
jaket3551.restockProduk3551();

laptop3551.infoLengkap3551();
jaket3551.infoLengkap3551();