class KomoditasImpor {
    constructor(namaBarang, nilaiBarang) {
        this.namaBarang = namaBarang;
        this.nilaiBarang = nilaiBarang;
    }

    hitungBeaMasuk() {
        throw new Error("Method 'hitungBeaMasuk' wajib diimplementasikan!");
    }
}

class KomoditasPangan extends KomoditasImpor {
    hitungBeaMasuk() {
        return this.nilaiBarang * 0.05;
    }
}

class KomoditasElektronik extends KomoditasImpor {
    hitungBeaMasuk() {
        return this.nilaiBarang * 0.15;
    }
}

class KomoditasKendaraanMewah extends KomoditasImpor {
    hitungBeaMasuk() {
        return (this.nilaiBarang * 0.40) + 5000000;
    }
}

class KomoditasAlatKesehatan extends KomoditasImpor {
    hitungBeaMasuk() {
        return 0;
    }
}

class ProsesorBeaCukai {
    prosesDaftarKontainer(daftarKomoditas) {
        let totalKeseluruhan = 0;

        console.log("==========================================");
        console.log("       SISTEM KEPABEANAN PELABUHAN");
        console.log("==========================================");

        daftarKomoditas.forEach((komoditas, index) => {
            const beaMasuk = komoditas.hitungBeaMasuk();

            totalKeseluruhan += beaMasuk;

            console.log(`\nKontainer ${index + 1}`);
            console.log(`Nama Barang  : ${komoditas.namaBarang}`);
            console.log(`Nilai Barang : Rp ${komoditas.nilaiBarang.toLocaleString("id-ID")}`);
            console.log(`Bea Masuk    : Rp ${beaMasuk.toLocaleString("id-ID")}`);
        });

        console.log("\n==========================================");
        console.log(`Total Keseluruhan Bea Masuk: Rp ${totalKeseluruhan.toLocaleString("id-ID")}`);
        console.log("==========================================");
    }
}

const daftarKontainer = [
    new KomoditasPangan("Beras Premium", 10000000),

    new KomoditasElektronik("Server Rack", 50000000),

    new KomoditasKendaraanMewah("Mobil Sport", 200000000),

    new KomoditasAlatKesehatan("Mesin MRI", 150000000)
];

const prosesor = new ProsesorBeaCukai();
prosesor.prosesDaftarKontainer(daftarKontainer);