class Senjata {
    constructor(nama, jenis, power) {
        this.nama = nama;
        this.jenis = jenis;
        this.power = power;
        this.statusEquip = "Tersimpan";
    }

    pakaiSenjata() {
        this.statusEquip = "Dipakai";
        console.log('Senjata "Staff of Homa" berhasil dipakai');        
    }

    simpanSenjata() {
        this.statusEquip = "Tersimpan";
    }

    infoSenjata() {
        console.log(
            `Nama: ${this.nama} | Jenis: ${this.jenis} | Power: ${this.power}`
        );
    }

    statusEquipSenjata() {
        console.log(`Status "${this.nama}": ${this.statusEquip}`);
    }
}


const senjata1 = new Senjata("Excalibur", "Sword", 95);
const senjata2 = new Senjata("Staff of Homa", "Polearm", 88);
const senjata3 = new Senjata("Amos Bow", "Bow", 82);

console.log("=== PEMAKAIAN SENJATA ===");

senjata1.pakaiSenjata();
console.log('Senjata "Excalibur" berhasil dipakai');

senjata2.pakaiSenjata();
console.log('Senjata "Staff of Homa" berhasil dipakai');

console.log("\n=== PENYIMPANAN SENJATA ===");

senjata1.simpanSenjata();
console.log('Senjata "Excalibur" berhasil disimpan');

console.log("\n=== INFORMASI SENJATA ===");

senjata1.infoSenjata();
senjata2.infoSenjata();
senjata3.infoSenjata();

console.log("\n=== STATUS SENJATA ===");

senjata1.statusEquipSenjata();
senjata2.statusEquipSenjata();
senjata3.statusEquipSenjata();