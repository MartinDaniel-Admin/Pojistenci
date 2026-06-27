class SpravcePojistencu {
  #pojistenci;
  #button = document.getElementById("odeslat");
  #radekPojistence = document.getElementById("seznamPojistencu");
  #jmenoInput = document.getElementById("jmeno");
  #prijmeniInput = document.getElementById("prijmeni");
  #vekInput = document.getElementById("vek");
  #telefonInput = document.getElementById("telefon");


  constructor() {
    const pojistenciZeStorage = localStorage.getItem("pojistenci");
    this.#pojistenci = pojistenciZeStorage ? JSON.parse(pojistenciZeStorage) : [];
    this.vytvorPojistence();
  }

  /**
   * Zkontroluje input hodnoty, vytvoří pojištěnce, uloží do localStorage a vypíše
   * jsonPojistenci - obsahuje JSON s pojistenci
   */
  vytvorPojistence() {
    this.#button.addEventListener("click", (e) => {
      e.preventDefault();

      const jmeno = this.#jmenoInput.value.trim();
      const prijmeni = this.#prijmeniInput.value.trim();
      const vek = this.#vekInput.value.trim();
      const telefon = this.#telefonInput.value.trim();

      const validace = new Validace(jmeno, prijmeni, vek, telefon);
      [this.#jmenoInput, this.#prijmeniInput, this.#vekInput, this.#telefonInput].forEach(input => {
        input.classList.remove("chyba");
        input.classList.remove("uspech");
      })

      if (validace.zkontrolujInputy() === false) {
        return false;
      }
      [this.#jmenoInput, this.#prijmeniInput, this.#vekInput, this.#telefonInput].forEach(input => {
        input.classList.add("uspech");
      })


      const pojistenec = new Pojistenec(jmeno, prijmeni, telefon, vek);
      this.#pojistenci.push(pojistenec) //uloží pojištěnec na konec do pole v this.#pojistenci

      const jsonPojistenci = JSON.stringify(this.#pojistenci);
      localStorage.setItem("pojistenci", jsonPojistenci);

      this.vypisPojistence();
    })
  };


  /**
   * Zajistí vytvoření pojištěnce po odeslání formuláře,
   */
  vypisPojistence() {
    this.#radekPojistence.innerHTML = ""; //vymaže předchozí tabulku kvůli duplicitě

    this.#pojistenci.forEach(pojistenec => {
      this.#radekPojistence.innerHTML += pojistenec.toString();
    });
  };
};




