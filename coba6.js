class Member {
    hitungDiskon(totalBelanja) {
        throw new Error("Method 'hitungDiskon' harus diimplementasikan oleh kelas turunan!");
    }
}

class MemberReguler extends Member {
    hitungDiskon(totalBelanja) {
        return totalBelanja * 0.05;
    }
}

class MemberVIP extends Member {
    hitungDiskon(totalBelanja) {
        return totalBelanja * 0.20;
    }
}

class MemberSultan extends Member {
    hitungDiskon(totalBelanja) {
        return totalBelanja * 0.35;
    }
}

function prosesCheckout(member, totalBelanja) {
    const diskon = member.hitungDiskon(totalBelanja);
    const bayar = totalBelanja - diskon;

    console.log(`Total Belanja: Rp ${totalBelanja} | Diskon didapat: Rp ${diskon} | Bayar: Rp ${bayar}`);
}

const reguler = new MemberReguler();
const vip = new MemberVIP();
const sultan = new MemberSultan();

prosesCheckout(reguler, 200000);
prosesCheckout(vip, 200000);
prosesCheckout(sultan, 200000);
