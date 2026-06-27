class Pojistenec {

    constructor(jmeno, prijmeni, telefon, vek) {
        this.jmeno = jmeno;
        this.prijmeni = prijmeni;
        this.telefon = telefon;
        this.vek = vek;
    }

    toString() {
        return `
            <tr>
                <td>${this.jmeno} ${this.prijmeni}</td>
                <td>${this.telefon}</td>
                <td>${this.vek}</td>
            </tr>
            `;
    }
}

