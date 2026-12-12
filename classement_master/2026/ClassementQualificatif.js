class ClassementQualificatif {
    constructor() {
      this.joueurs = {};
      this.masterEnTitre = null;
    }

  definirMasterEnTitre(pseudonyme) {
    this.masterEnTitre = pseudonyme;
  }

    ajouter(evenementQualificatif) {
        for (let resultat of evenementQualificatif.resultats()) {
            if (!this.joueurs[resultat.pseudonyme]) {
                this.joueurs[resultat.pseudonyme] = [];
            }

            this.joueurs[resultat.pseudonyme].push(resultat.classementIndividuel);
        }
    }

// Calcule les 4 meilleures performances en respectant les quotas
    #calculerTop4(participations) {
        const triees = [...participations].sort((a, b) => b.score - a.score);
        const retenues = [];
        let digitalUtilise = false;
        let ligueUtilisee = false;

        for (const p of triees) {
            if (retenues.length === 4) break;

            if (p.type === TypeEvenement.DIGITAL) {
                if (digitalUtilise) continue; // Ignore si on a déjà pris un digital
                digitalUtilise = true;
            }

            if (p.type === TypeEvenement.LIGUE) {
                if (ligueUtilisee) continue; // Ignore si on a déjà pris une ligue
                ligueUtilisee = true;
            }

            retenues.push(p);
        }

        return retenues;
    }
    classement() {
            let classement = [];

            // Calcul des points pour chaque joueur
            for (const [pseudonyme, participations] of Object.entries(this.joueurs)) {
                const top4 = this.#calculerTop4(participations);
                const pointsTotal = top4.reduce((sum, p) => sum + p.score, 0);

                classement.push({
                    Joueur: pseudonyme,
                    Evenements: participations.length, // Total des participations (pour l'égalité)
                    Points: pointsTotal,
                    Region: JoueursEtRegions[pseudonyme] || Regions.INCONNUE,
                    Details: participations,
                    Top4: top4,
                    Qualification: "Aucune" // Par défaut
                });
            }

            // Tri national
            classement.sort((c1, c2) => {
                if (c2.Points !== c1.Points) {
                    return c2.Points - c1.Points;
                }
                if (c1.Evenements !== c2.Evenements) {
                    return c1.Evenements - c2.Evenements;
                }
                return c1.Joueur.localeCompare(c2.Joueur); // tie break alphabétique à la con car j'ai pas l'âge
            });

            let placesNationalesAttribuees = 0;
            for (let i = 0; i < classement.length; i++) {
                classement[i]["Classement"] = i + 1;

                //titre et national
                if (classement[i].Joueur === this.masterEnTitre) {
                    classement[i]["Qualification"] = "Champion";
                } else if (placesNationalesAttribuees < 15 && classement[i].Points >= 1) {
                  classement[i]["Qualification"] = "Nationale";
                  placesNationalesAttribuees++;
                }
            }

          //classement région
          const regionsQualifiees = new Set();

          for (let i = 0; i < classement.length; i++) {
              const joueur = classement[i];

              // Si le joueur est déjà qualifié (Titre ou National), on passe
              if (joueur.Qualification !== "Aucune") {
                  continue;
              }

              // Un joueur doit avoir au moins 1 point pour se qualifier au régional
              if (joueur.Points < 1) {
                  continue;
              }

              // Si sa région n'a pas encore de qualifié, il prend la place
              if (!regionsQualifiees.has(joueur.Region)) {
                  joueur.Qualification = "Régionale";
                  regionsQualifiees.add(joueur.Region);
              }
          }

            return classement;
        }
    }
