class ItemPesanan {
    constructor(nama, harga, jumlah) {
        this.nama = nama;
        this.harga = harga;
        this.jumlah = jumlah;
    }
}

class Pesanan {
    static totalPesanan = 0;
    constructor(kodePesanan) {
        this.kodePesanan = kodePesanan;
        this.daftarItem = [];
        Pesanan.totalPesanan++;
    }

    tambahItem(nama, harga, jumlah) {
        const itemBaru = new ItemPesanan(nama, harga, jumlah);
        this.daftarItem.push(itemBaru);
    }

    static hitungTotalHarga(pesanan) {
        let total = 0;

        for (const item of pesanan.daftarItem) {
            total += item.harga * item.jumlah;
        }

        return total;
    }

    static getTotalPesanan() {
        return Pesanan.totalPesanan;
    }
}

const pesanan1 = new Pesanan("PSN-001");
pesanan1.tambahItem("Nasi Goreng", 15000, 2);
pesanan1.tambahItem("Es Teh", 5000, 3);

const pesanan2 = new Pesanan("PSN-002");
pesanan2.tambahItem("Mie Ayam", 12000, 1);

console.log(pesanan1);
console.log("Total harga PSN-001: " + Pesanan.hitungTotalHarga(pesanan1));
console.log("Jumlah pesanan dibuat: " + Pesanan.getTotalPesanan());