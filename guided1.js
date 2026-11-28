class Pahlawan {
    constructor(nama, peran, level) {
        this.nama = nama;
        this.peran = peran;
        this.level = level;
        this.statusMisi = false;
    }

    berangkatMisi() {
        this.statusMisi = true;
    }

    selesaiMisi() {
        this.statusMisi = false;
    }

    getInfo() {
        const status = this.statusMisi
            ? "Sedang menjalankan misi"
            : "Tersedia";

        return `Nama: ${this.nama}
Peran: ${this.peran}
Level: ${this.level}
Status Misi: ${this.statusMisi}
Status Ketersediaan: ${status}`;
    }
}

const hero1 = new Pahlawan("Arthur", "Knight", 45);

console.log("=== DATA AWAL ===");
console.log(hero1.getInfo());

hero1.berangkatMisi();
console.log("\n=== SETELAH BERANGKAT MISI ===");
console.log(hero1.getInfo());

hero1.selesaiMisi();
console.log("\n=== SETELAH SELESAI MISI ===");
console.log(hero1.getInfo());