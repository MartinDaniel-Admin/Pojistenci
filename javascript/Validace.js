class Validace {

    constructor(jmeno, prijmeni, vek, telefon) {
        this.jmenoInput = jmeno;
        this.prijmeniInput = prijmeni;
        this.vekInput = vek;
        this.telefonInput = telefon;
    }

    /**
     * Ověří, že hodnoty formuláře splňují požadavky pro vytvoření nového pojištěnce.
     * Při neplatném vstupu označí chybné pole.
     */
    zkontrolujInputy() {

        if (this.jmenoInput.length <= 0 || /\d/.test(this.jmenoInput)) {
            document.getElementById("jmeno").classList.add("chyba");
            return false;
        }

        if (this.prijmeniInput.length <= 0 || /\d/.test(this.prijmeniInput)) {
            document.getElementById("prijmeni").classList.add("chyba");
            return false;
        }

        if (this.telefonInput.length <= 0 || this.telefonInput.length >= 15) {
            document.getElementById("telefon").classList.add("chyba");
            return false;
        }

        if (this.vekInput.length <= 1 || this.vekInput.length >= 4 || isNaN(this.vekInput)) {
            document.getElementById("vek").classList.add("chyba");
            return false;
        }
    };
};