class Kasir {
    hitungTotal(...args) {

        if (args.length === 1) {
            return args[0];
        }

        else if (args.length === 2) {
            const hargaNormal = args[0];
            const diskonPersen = args[1];
            return hargaNormal - (hargaNormal * diskonPersen / 100);
        }

        else if (args.length === 3) {
            const hargaNormal = args[0];
            const diskonPersen = args[1];
            const potonganVoucher = args[2];
            const hargaSetelahDiskon = hargaNormal - (hargaNormal * diskonPersen / 100);
            return hargaSetelahDiskon - potonganVoucher;
        }
    }
}

const kasir = new Kasir();

console.log("=== BAGIAN 1: SISTEM KASIR ===");
console.log("Bayar Normal\t\t: Rp" + kasir.hitungTotal(100000));
console.log("Bayar Diskon 20%\t: Rp" + kasir.hitungTotal(100000, 20));
console.log("Bayar Diskon + Voucher\t: Rp" + kasir.hitungTotal(100000, 20, 10000));