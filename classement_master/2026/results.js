const qualifications2027 = new ClassementQualificatif();

qualifications2027.definirMasterEnTitre("Knurlnien");

qualifications2027.ajouter(
  EvenementQualificatif.nommé("Ork'N Snow")
    .surUnJour()
    .avecPourClassement()
    .enPremier("Knurlnien")
    .puis("El_chatardo")
    .puis("BOSS")
    .puis("Nabot")
    .puis("MaSeDrIm")
    .enDernier("Ysardul")
);
