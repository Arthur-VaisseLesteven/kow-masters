class VisualisationClassementQualificatif extends HTMLElement {
    constructor() {
        super();
        this._classementQualificatif = null;
        this.sortColumn = 'Classement';
        this.sortAscending = true;
    }


    set data(classementQualificatif) {
        this._classementQualificatif = classementQualificatif;
        this.render();
    }

    connectedCallback() {
        if (this._classementQualificatif) {
            this.render();
        }
    }

    sortClassement(classement) {
        const sorted = [...classement].sort((a, b) => {
            const aValue = a[this.sortColumn];
            const bValue = b[this.sortColumn];

            let compareValue = (typeof aValue === 'string') ? aValue.localeCompare(bValue) : aValue - bValue;

            // Use rank as tie breaker
            if (compareValue === 0) {
                compareValue = a.Classement - b.Classement;
            }

            return this.sortAscending ? compareValue : -compareValue;
        });

        return sorted;
    }

    handleHeaderClick(column) {
        if (this.sortColumn === column) {
            this.sortAscending = !this.sortAscending;
        } else {
            this.sortColumn = column;
            this.sortAscending = true;
        }
        this.render();
    }

    render() {
        if (!this._classementQualificatif) return;


        const sortedClassement = this.sortClassement(this._classementQualificatif.classement());

        this.innerHTML = `
            <div class="header-line">
                <span class="col-rank" data-column="Classement" style="cursor: pointer;">Rang ${this.getSortIndicator('Classement')}</span>
                <span class="col-username" data-column="Joueur" style="cursor: pointer;">Pseudo ${this.getSortIndicator('Joueur')}</span>
                <span class="col-events" data-column="Evenements" style="cursor: pointer;">Evenements ${this.getSortIndicator('Evenements')}</span>
                <span class="col-points" data-column="Points" style="cursor: pointer;">Points ${this.getSortIndicator('Points')}</span>
                <span class="col-region" data-column="Region" style="cursor: pointer;">Région ${this.getSortIndicator('Region')}</span>
                <span class="col-qualif" data-column="Qualification" style="cursor: pointer;">Qualification ${this.getSortIndicator('Qualification')}</span>
            </div>
            <div class="players"></div>
        `;

        const playersContainer = this.querySelector('.players');
        sortedClassement.forEach(joueurData => {
            const playerElement = document.createElement('classement-individuel');
            playerElement.joueur = joueurData; // On passe l'objet complet
            playersContainer.appendChild(playerElement);
        });

        // Attach click event listeners to header cells
        this.querySelectorAll('.header-line span[data-column]').forEach(span => {
            span.addEventListener('click', () => {
                this.handleHeaderClick(span.dataset.column);
            });
        });
    }

    getSortIndicator(sortColumn) {
        if (this.sortColumn === sortColumn) {
            return this.sortAscending ? '▲' : '▼';
        }
        return '';
    }
}

class ClassementIndividuel extends HTMLElement {
  constructor() {
    super();
    this._joueur = null;
  }

  set joueur(data) {
    this._joueur = data;
    this.render();
  }

  connectedCallback() {
    if (this._joueur){
      this.render();
    }
  }

  render() {
    if (!this._joueur) return;
    const j = this._joueur;

    let badgeHtml = '';

    if (j.Qualification === "Champion") {
        badgeHtml = `<span class="badge qualif-titre">Champion</span>`;
    } else if (j.Qualification === "Nationale") {
        badgeHtml = `<span class="badge qualif-national">Nationale</span>`;
    } else if (j.Qualification === "Régionale") {
        badgeHtml = `<span class="badge qualif-regional">Régionale</span>`;
    }

    this.innerHTML = `
        <div class="player-card">
            <span class="col-rank">#${j.Classement}</span>
            <span class="col-username">${j.Joueur}</span>
            <span class="col-events">${j.Evenements}</span>
            <span class="col-points clickable">${j.Points}</span>
            <span class="col-region">${j.Region}</span>
            <span class="col-qualif">${badgeHtml}</span>
        </div>
    `;

    this.querySelector('.col-points').addEventListener('click', () => this.showDetailsPopin());
}

  showDetailsPopin() {
    const popin = document.createElement('details-popin');
    popin.pseudonyme = this._joueur.Joueur;
    popin.details = this._joueur.Details;
    popin.top4 = this._joueur.Top4;
    document.body.appendChild(popin);
  }
}

class DetailsPopin extends HTMLElement {
    constructor() {
      super();
      this.pseudonyme = "";
      this.details = [];
      this.top4 = [];
    }

    close() {
        this.remove();
    }

    connectedCallback() {
        this.render();
    }

    render() {
      // On vérifie si l'événement fait partie du top 4 (qui a rapporté des points)
      const estDansLeTop4 = (detail) => this.top4.includes(detail);

      this.innerHTML = `
          <div class="popin-overlay">
              <div class="popin-content">
                  <div class="popin-header">
                      <h3>Détails des points - ${this.pseudonyme}</h3>
                      <button class="popin-close">&times;</button>
                  </div>
                  <div class="popin-body">
                      ${this.details.map((detail) => {
                          const compteDansLeTop4 = estDansLeTop4(detail);

                          // Petit indicateur pour le type d'événement
                          let badgeType = '';
                          if (detail.type === TypeEvenement.DIGITAL) badgeType = ' [Digital]';
                          if (detail.type === TypeEvenement.LIGUE) badgeType = ' [Ligue]';

                          return `
                          <div class="event-detail ${compteDansLeTop4 ? 'top-event' : 'bottom-event'}">
                              <span class="event-name">${detail.nom}${badgeType} (${detail.rang}/${detail.totalParticipants})</span>
                              <span class="event-points">${detail.score} pts</span>
                          </div>
                      `}).join('')}
                  </div>
              </div>
          </div>
      `;

      // Fermeture
      this.querySelector('.popin-close').addEventListener('click', () => this.close());

      const overlay = this.querySelector('.popin-overlay');
      overlay.addEventListener('click', (e) => {
          if (e.target === overlay) this.close();
      });
  }
}

customElements.define('details-popin', DetailsPopin);
customElements.define('classement-individuel', ClassementIndividuel);
customElements.define('visualisation-classement-qualificatif', VisualisationClassementQualificatif);
