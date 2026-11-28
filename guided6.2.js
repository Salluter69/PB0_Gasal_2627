class AlatMusik {
    mainkan() {
        console.log("Alat musik sedang dimainkan.");
    }
}

class Gitar extends AlatMusik {
    mainkan() {
        console.log("Gitar dimainkan dengan dipetik: jreng jreng!");
    }
}

class Drum extends AlatMusik {
    mainkan() {
        console.log("Drum dipukul: dum tak dum tak!");
    }
}

function mainkanAlatMusik(alat) {
    alat.mainkan();
}

const alatGitar = new Gitar();
const alatDrum = new Drum();

mainkanAlatMusik(alatGitar);
mainkanAlatMusik(alatDrum);
