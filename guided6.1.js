class Restoran {
    pesanMenu(...args) {
        var pesan1 = function (nama, menu) {
            return console.log(`${nama} memesan "${menu}".`);
        };
        var pesan2 = function (nama, menu, nomorMeja) {
            return console.log(`${nama} memesan "${menu}" di meja nomor ${nomorMeja}.`);
        };
        var pesan3 = function (nama, menu, nomorMeja, catatan) {
            return console.log(`${nama} memesan "${menu}" di meja nomor ${nomorMeja} dengan catatan ${catatan}.`);
        };
        if (args.length === 2) {
            return pesan1(args[0], args[1]);
        } else if (args.length === 3) {
            return pesan2(args[0], args[1], args[2]);
        } else if (args.length === 4) {
            return pesan3(args[0], args[1], args[2], args[3]);
        }
    }
}
const pelanggan = new Restoran();
pelanggan.pesanMenu("Budi", "Mie Ayam", 5, "tidak pedas");
