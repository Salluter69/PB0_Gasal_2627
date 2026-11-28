class Pemain {
    constructor(nama, nomorPunggung, jumlahGol) {
        this.nama = nama;
        this.nomorPunggung = nomorPunggung;
        this.jumlahGol = jumlahGol;
    }
}

class Tim {
    constructor(namaTim) {
        this.namaTim = namaTim;
        this.daftarPemain = [];
    }

    tambahPemain(pemain) {
        this.daftarPemain.push(pemain);
    }

    static hitungTotalGol(tim) {
        let totalGol = 0;

        for (const pemain of tim.daftarPemain) {
            totalGol += pemain.jumlahGol;
        }

        return totalGol;
    }

    static cariTopSkor(tim) {
        let topSkor = tim.daftarPemain[0];

        for (const pemain of tim.daftarPemain) {
            if (pemain.jumlahGol > topSkor.jumlahGol) {
                topSkor = pemain;
            }
        }

        return topSkor;
    }
}

const tim1 = new Tim("Garuda FC");
const pemain1 = new Pemain("Budi", 10, 7);
const pemain2 = new Pemain("Andi", 7, 3);
const pemain3 = new Pemain("Rizky", 9, 2);

tim1.tambahPemain(pemain1);
tim1.tambahPemain(pemain2);
tim1.tambahPemain(pemain3);

const topSkor = Tim.cariTopSkor(tim1);

console.log("Tim : " + tim1.namaTim);
console.log("Total Goal tim : " + Tim.hitungTotalGol(tim1));
console.log("Top skor: " + topSkor.nama + " ( " + topSkor.jumlahGol + " gol )");