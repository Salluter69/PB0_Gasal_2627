class Kalkulator3551 {
    hitung3551(...angka) {
        if (angka.length === 1) {
            let hasil = angka[0] * angka[0];
            console.log(`Kuadrat dari ${angka[0]} adalah ${hasil}.`);
        } else if (angka.length === 2) {
            let hasil = angka[0] + angka[1];
            console.log(`Hasil penjumlahan ${angka[0]} dan ${angka[1]} adalah ${hasil}.`);
        } else {
            console.log("Jumlah argumen tidak didukung.");
        }
    }
}

const kalkulator3551 = new Kalkulator3551();
kalkulator3551.hitung3551(4);
kalkulator3551.hitung3551(4, 5);
kalkulator3551.hitung3551(4, 5, 6);
 