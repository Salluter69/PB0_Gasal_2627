class Produk {
    #idProduk;

    constructor(idProduk, nama, harga) {
        this.#idProduk = idProduk;
        this.nama = nama;
        this.harga = harga;
    }

    cekInfo() {
        console.log("Ini adalah produk umum di AftaMart.");
    }
}

class Elektronik extends Produk {
    constructor(idProduk, nama, harga) {
        super(idProduk, nama, harga);
    }

    cekInfo() {
        console.log("Barang Elektronik: " + this.nama +" harganya Rp" + this.harga +". Aman dengan garansi!");
    }
}

class Pakaian extends Produk {
    constructor(idProduk, nama, harga) {
        super(idProduk, nama, harga);
    }

    cekInfo() {
        console.log("Pakaian trendi: " + this.nama +" harganya Rp" + this.harga +". Sangat nyaman dipakai!");
    }
}

const elektronik = new Elektronik("EL001","Smart TV Samsung",5000000);
const pakaian = new Pakaian("PK001","Kaos Polos Oversize",125000);

console.log("=== BAGIAN 2: HIERARKI PRODUK ===");

elektronik.cekInfo();
pakaian.cekInfo();