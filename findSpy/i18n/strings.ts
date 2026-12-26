export type Language = "sq" | "en";

// Shqipja asht ne gegnisht te thjeshte, pa shkronjat e veqanta.
export const strings = {
  // Te perbashketa
  back: { sq: "Kthehu", en: "Back" },
  cancel: { sq: "Anulo", en: "Cancel" },
  switchLanguage: { sq: "Nderro gjuhen", en: "Change language" },

  // Ballina
  tagline: { sq: "Loje per 3 deri 8 lojtare", en: "A party game for 3 to 8 players" },
  newGame: { sq: "Loje e re", en: "New game" },
  howToPlay: { sq: "Qysh luhet", en: "How to play" },
  logIn: { sq: "Kyqu", en: "Log in" },

  // Qysh luhet
  howTo1: {
    sq: "Merreni telefonin me radhe dhe secili e shef veq karten e vet.",
    en: "Pass the phone around. Each player looks only at their own card.",
  },
  howTo2: {
    sq: "Krejt e shohin fjalen sekrete, perveq spiunit.",
    en: "Everyone sees the secret word, except the spy.",
  },
  howTo3: {
    sq: "Bani pytje njeni-tjetrit, po mos e tregoni fjalen.",
    en: "Ask each other questions without giving the word away.",
  },
  howTo4: {
    sq: "Kur te kryhet koha, merruni vesh bashke kush asht spiuni.",
    en: "When time runs out, agree together on who the spy is.",
  },
  howTo5: {
    sq: "Nese e keni gabim, fiton spiuni.",
    en: "If you accuse the wrong player, the spy wins.",
  },
  howTo6: {
    sq: "Nese e zini, spiuni e ka edhe nje shans: nese e qellon fjalen, fiton prap.",
    en: "If you catch the spy, they get one last chance: guess the word and they still win.",
  },

  // Njoftimi ditor
  reminderBody: {
    sq: "Hajde luj FindSpy dhe gjeje spiunin!",
    en: "Come play FindSpy and find the spy!",
  },

  // Kyqja
  loginIntro: {
    sq: "Kyqu qe me i rujt lojnat e tua, ose lun si mysafir.",
    en: "Log in to save your setups, or just play as a guest.",
  },
  email: { sq: "Email", en: "Email" },
  password: { sq: "Fjalekalimi", en: "Password" },
  register: { sq: "Krijo llogari", en: "Create account" },
  continueAsGuest: { sq: "Vazhdo si mysafir", en: "Continue as guest" },
  playingAsGuest: { sq: "Po lun si mysafir", en: "Playing as guest" },
  logOut: { sq: "Dil prej llogarise", en: "Log out" },
  logOutTitle: { sq: "Me dal prej llogarise?", en: "Log out?" },
  emailRequired: { sq: "Shkruje emailin.", en: "Enter your email." },
  emailInvalid: { sq: "Ky email nuk asht ne rregull.", en: "This email doesn't look right." },
  passwordRequired: { sq: "Shkruje fjalekalimin.", en: "Enter your password." },
  passwordShort: {
    sq: "Fjalekalimi duhet me i pas se paku 6 shkronja ose numra.",
    en: "Use at least 6 characters for the password.",
  },
  authWrong: {
    sq: "Emaili ose fjalekalimi asht gabim.",
    en: "The email or password is wrong.",
  },
  authEmailUsed: {
    sq: "Ky email e ka nje llogari. Provo me u kyq.",
    en: "This email already has an account. Try logging in.",
  },
  authNetwork: {
    sq: "Nuk ka lidhje me internet. Provo prap.",
    en: "No internet connection. Try again.",
  },
  authTooMany: {
    sq: "Ke provu shume here. Prit pak edhe provo prap.",
    en: "Too many attempts. Wait a moment and try again.",
  },
  authFailed: {
    sq: "Kyqja nuk shkoi. Provo prap.",
    en: "That didn't work. Try again.",
  },
} satisfies Record<string, Record<Language, string>>;

export type StringKey = keyof typeof strings;
