class GatewayQRIS {
    otorisasi(transaksi) {
        console.log(`[QRIS] Berhasil memotong saldo Rp ${transaksi.jumlah} untuk merchant ${transaksi.merchant} via scan QR.`);
    }
}

class GatewayVirtualAccount {
    otorisasi(transaksi) {
        console.log(`[VA] Berhasil verifikasi transfer VA Rp ${transaksi.jumlah} untuk merchant ${transaksi.merchant} via jaringan ATM.`);
    }
}

class KartuKedaluwarsa {
    gesekKartu(transaksi) {
        console.log(`[SWIPE] Kartu digesek untuk Rp ${transaksi.jumlah}`);
    }
}

function jalankanPembayaran(gateway, dataInput, merchant) {
    let koneksiBankTerbuka = false;
    try {
        koneksiBankTerbuka = true;
        console.log("[BANK API] Koneksi TLS terenkripsi berhasil dibuka ke pusat kliring.");

        let nominalValid = dataInput;

        if (typeof nominalValid === "string") {
            nominalValid = Number(nominalValid);
        }

        if (typeof nominalValid !== "number" || Number.isNaN(nominalValid)) {
            throw new Error("Tipe data nominal pembayaran tidak dapat diproses!");
        }

        if (nominalValid <= 0) {
            throw new Error("Jumlah transaksi harus lebih besar dari 0!");
        }

        let transaksi = {jumlah: nominalValid,merchant: merchant};

        gateway.otorisasi(transaksi);

        console.log("[SUKSES] Transaksi berhasil diselesaikan.");

    } catch (error) {
        console.log("[TRANSAKSI BATAL] Terjadi kesalahan: " + error.message);

    } finally {
        if (koneksiBankTerbuka === true) {
            koneksiBankTerbuka = false;
            console.log("[FINALLY CLEANUP] Menutup sesi soket koneksi bank, merilis memori enkripsi, dan menyimpan audit trail log.");
        }

        console.log("------------------------------------------------------------\n");
    }
}

const qris = new GatewayQRIS();
const va = new GatewayVirtualAccount();
const kartuBasi = new KartuKedaluwarsa();

jalankanPembayaran(qris, 75000, "Kopi Kenangan");
jalankanPembayaran(va, "250000", "Tokopedia");
jalankanPembayaran(qris, [10000, 20000], "Shopee");
jalankanPembayaran(kartuBasi, 100000, "Indomaret");
