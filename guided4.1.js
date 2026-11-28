class Kendaraan {
    constructor(merk, jenis) {
        this.merk = merk;
        this.jenis = jenis;
    }

    nyalakanMesin() {
        console.log("Mesin kendaraan dinyalakan.");
    }

    berjalan() {
        console.log("Kendaraan sedang berjalan.");
    }
}

class Mobil extends Kendaraan {
    nyalakanMesin() {
        console.log(`Mesin ${this.merk} dinyalakan.`);
    }

    berjalan() {
        console.log(`Mobil ${this.merk} melaju dengan 4 roda.`);
    }
}

class Motor extends Kendaraan {
    nyalakanMesin() {
        console.log(`Mesin ${this.merk} dinyalakan.`);
    }

    berjalan() {
        console.log(`Motor ${this.merk} melaju gesit di jalanan.`);
    }
}

const kendaraan = new Kendaraan("Umum", "Kendaraan");
const mobil = new Mobil("Toyota", "Roda Empat");
const motor = new Motor("Honda", "Roda Dua");

kendaraan.nyalakanMesin();
kendaraan.berjalan();

console.log("");

mobil.nyalakanMesin();
mobil.berjalan();

console.log("");

motor.nyalakanMesin();
motor.berjalan();