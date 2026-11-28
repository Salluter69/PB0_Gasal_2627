class Kendaraan_3551 {
    constructor(Merk_3551, Tahun_3551) {
        this.Merk_3551 = Merk_3551;
        this.Tahun_3551 = Tahun_3551;
    }

    Info_3551() {
        console.log(
            `${this.Merk_3551} diproduksi tahun ${this.Tahun_3551}`
        );
    }
}

class Mobil_3551 extends Kendaraan_3551 {
    constructor(Merk_3551, Tahun_3551, Tipe_3551) {
        super(Merk_3551, Tahun_3551);
        this.Tipe_3551 = Tipe_3551;
    }

    berjalan_3551() {
        console.log(
            `${this.Merk_3551} merupakan mobil tipe ${this.Tipe_3551} yang sedang berjalan.`
        );
    }
}

class MobilListrik_3551 extends Mobil_3551 {
    constructor(Merk_3551, Tahun_3551, Tipe_3551, KapasitasBaterai_3551) {
        super(Merk_3551, Tahun_3551, Tipe_3551);
        this.KapasitasBaterai_3551 = KapasitasBaterai_3551;
    }

    mengisiDaya_3551() {
        console.log(
            `Mobil listrik ${this.Merk_3551} memiliki kapasitas baterai ${this.KapasitasBaterai_3551} kWh.`
        );
    }
}

const mobil1 = new Mobil_3551("Toyota", 2024, "SUV");
const mobil2 = new Mobil_3551("Honda", 2023, "Sedan");

console.log("=== Objek Mobil ===");

mobil1.Info_3551();
mobil1.berjalan_3551();

console.log("");

mobil2.Info_3551();
mobil2.berjalan_3551();

const mobilListrik1 = new MobilListrik_3551("Tesla",2025,"Electric",100);
const mobilListrik2 = new MobilListrik_3551("Hyundai",2024,"Electric SUV",80);

console.log("");
console.log("=== Objek Mobil Listrik ===");

mobilListrik1.Info_3551();
mobilListrik1.berjalan_3551();
mobilListrik1.mengisiDaya_3551();

console.log("");

mobilListrik2.Info_3551();
mobilListrik2.berjalan_3551();
mobilListrik2.mengisiDaya_3551();