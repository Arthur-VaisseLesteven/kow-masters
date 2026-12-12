/**
 * Un événement qualificatif.
 */
class EvenementQualificatif {
  constructor(donnees) {
    this.donnees = donnees;
  }

  resultats() {
    let resultatsIndividuels = [];

    for (let i = 0; i < this.donnees.classement.length; i++) {
      resultatsIndividuels.push({
        pseudonyme: this.donnees.classement[i],
        classementIndividuel: {
          nom: this.donnees.nom,
          type: this.donnees.type,
          format: this.donnees.format,
          score: this.score(
            i + 1,
            this.donnees.classement.length,
            this.donnees.format
          ),
          rang: i + 1,
          totalParticipants: this.donnees.classement.length,
        },
      });
    }

    return resultatsIndividuels;
  }

  score(rang, nombreDeParticipants, format) {
    // Base : (Nombre de participants / 2) arrondi au supérieur - (Rang - 1)
    const base = Math.max(
      0,
      Math.ceil(nombreDeParticipants / 2) - (rang - 1)
    );

    const bonus = this.bonusPoints(rang, nombreDeParticipants, format);

    return base + bonus;
  }

  bonusPoints(rang, nombreDeParticipants, format) {
    // Bonus uniquement pour les tournois sur week-end
    if (format !== FormatEvenement.WEEKEND) return 0;

    if (nombreDeParticipants >= 11) {
      if (rang === 1) return 6;
      if (rang === 2) return 3;
      if (rang === 3) return 1;
      return 0;
    } else {
      // 10 joueurs ou moins
      if (rang === 1) return 4;
      if (rang === 2) return 2;
      return 0;
    }
  }

  static nommé(nom) {
    return new EvenementQualificatifBuilder(nom);
  }
}

class EvenementQualificatifBuilder {
  constructor(nom) {
    this.nom = nom;
    this.format = FormatEvenement.JOUR;
    this.type = TypeEvenement.PRESENTIEL;
    this.classement = [];
  }

  surUnJour() {
    this.format = FormatEvenement.JOUR;
    return this;
  }

  surUnWeekEnd() {
    this.format = FormatEvenement.WEEKEND;
    return this;
  }

  digital() {
    this.type = TypeEvenement.DIGITAL;
    return this;
  }

  ligue() {
    this.type = TypeEvenement.LIGUE;
    return this;
  }

  avecPourClassement() {
    return new ClassementBuilder(this);
  }

  construire() {
    return new EvenementQualificatif({
      nom: this.nom,
      format: this.format,
      type: this.type,
      classement: this.classement,
    });
  }
}

class ClassementBuilder {
  constructor(evenementBuilder) {
    this.evenementBuilder = evenementBuilder;
  }

  enPremier(joueur) {
    this.evenementBuilder.classement.push(joueur);
    return this;
  }

  puis(joueur) {
    this.evenementBuilder.classement.push(joueur);
    return this;
  }

  enDernier(joueur) {
    this.evenementBuilder.classement.push(joueur);
    return this.evenementBuilder.construire();
  }
}
