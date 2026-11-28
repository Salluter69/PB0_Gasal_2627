class PrinterLaser {
    tampilkanKonten(pesan) {
        console.log("Mencetak dokumen ke kertas: " + pesan);
    }
}

class SmartTV {
    tampilkanKonten(pesan) {
        console.log("Menampilkan tayangan di layar TV: " + pesan);
    }
}

function jalankanTampilan(perangkat, pesan) {
    perangkat.tampilkanKonten(pesan);
}

let printer = new PrinterLaser();
let tv = new SmartTV();

jalankanTampilan(printer, "Laporan Praktikum PBO");
jalankanTampilan(tv, "Video Pembelajaran JavaScript");
