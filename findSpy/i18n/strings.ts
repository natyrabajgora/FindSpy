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

  // Rregullimi i lojes
  gameSetup: { sq: "Rregullo lojen", en: "Game setup" },
  players: { sq: "Lojtaret", en: "Players" },
  spies: { sq: "Spiunat", en: "Spies" },
  duration: { sq: "Koha", en: "Time" },
  minutes: { sq: "{count} min", en: "{count} min" },
  category: { sq: "Kategoria", en: "Category" },
  places: { sq: "Vende", en: "Places" },
  food: { sq: "Ushqime", en: "Food" },
  sports: { sq: "Sporte", en: "Sports" },
  more: { sq: "Shto: {name}", en: "More: {name}" },
  less: { sq: "Hiq: {name}", en: "Fewer: {name}" },
  namesAndPhotos: { sq: "Emrat dhe fotot (nese doni)", en: "Names and photos (optional)" },
  playerNumber: { sq: "Lojtari {number}", en: "Player {number}" },
  takePhoto: { sq: "Bane nje foto", en: "Take a photo" },
  choosePhoto: { sq: "Zgjidhe nje foto", en: "Choose a photo" },
  cameraDenied: {
    sq: "Lejo kameren te cilesimet e telefonit qe me ba foto.",
    en: "Allow camera access in your phone settings to take photos.",
  },
  photoFailed: { sq: "Fotoja nuk u hap. Provo prap.", en: "Couldn't open the photo. Try again." },
  startGame: { sq: "Fillo lojen", en: "Start game" },
  saveSetup: { sq: "Rujte kete loje", en: "Save this setup" },
  savedSetups: { sq: "Lojnat e rujtuna", en: "Saved setups" },

  // Kartat dhe koha
  takePhone: { sq: "Merre telefonin", en: "Take the phone" },
  tapToSee: { sq: "Preke karten kur je vetem ti tu e pa", en: "Tap when only you can see the screen" },
  showCard: { sq: "Shihe karten", en: "Show card" },
  secretWord: { sq: "Fjala sekrete", en: "Secret word" },
  secretWordHint: { sq: "Gjeje kush asht spiuni.", en: "Find out who the spy is." },
  youAreSpy: { sq: "Ti je spiuni", en: "You are the spy" },
  youAreSpyHint: {
    sq: "Merre vesh fjalen pa u hetu.",
    en: "Work out the word without getting caught.",
  },
  hideAndPass: { sq: "Mshefe dhe jepja tjetrit", en: "Hide and pass on" },
  hideAndStart: { sq: "Mshefe dhe nise kohen", en: "Hide and start the timer" },
  discussionHint: {
    sq: "Pyetni njeni-tjetrin dhe gjejeni spiunin.",
    en: "Question each other and find the spy.",
  },
  leaveTitle: { sq: "Me e nderpre lojen?", en: "Leave this game?" },
  leaveMessage: { sq: "Kjo loje nuk rujtet.", en: "This round will be lost." },
  leave: { sq: "Nderpreje", en: "Leave" },

  // Fundi i lojes
  gameOver: { sq: "Loja u kry", en: "Game over" },
  theSpy: { sq: "Spiuni", en: "The spy" },
  theSpies: { sq: "Spiunat", en: "The spies" },
  revealSpy: { sq: "Tregoje spiunin", en: "Reveal the spy" },
  playAgain: { sq: "Edhe nje here", en: "Play again" },
  changeSetup: { sq: "Nderro lojen", en: "Change setup" },
  home: { sq: "Ballina", en: "Home" },

  // Lojnat e rujtuna
  saved: { sq: "U rujt.", en: "Saved." },
  savePending: {
    sq: "Nuk ka internet. Rujtet sapo te lidhesh.",
    en: "You're offline. It will be saved once you're connected.",
  },
  saveFailed: { sq: "Nuk u rujt. Provo prap.", en: "Couldn't save. Try again." },
  loginToSaveTitle: { sq: "Kyqu per me rujt", en: "Log in to save" },
  loginToSave: {
    sq: "Lojnat e rujtuna i sheh veq ti, prandaj duhet llogari.",
    en: "Saved setups are private to you, so you need an account.",
  },
  noSetups: { sq: "Hala nuk ke rujt asnje loje.", en: "You haven't saved any setups yet." },
  setupsFailed: { sq: "Lojnat nuk u hapen. Provo prap.", en: "Couldn't load your setups. Try again." },
  retry: { sq: "Provo prap", en: "Try again" },
  setupSummary: {
    sq: "Lojtare: {players} · Spiuna: {spies} · {duration} min",
    en: "Players: {players} · Spies: {spies} · {duration} min",
  },
  useSetup: { sq: "Luj me kete", en: "Use this setup" },
  edit: { sq: "Ndrysho", en: "Edit" },
  delete: { sq: "Fshije", en: "Delete" },
  deleteTitle: { sq: "Me e fshi kete loje?", en: "Delete this setup?" },
  deleteFailed: { sq: "Nuk u fshi. Provo prap.", en: "Couldn't delete it. Try again." },
  editSetup: { sq: "Ndrysho lojen", en: "Edit setup" },
  saveChanges: { sq: "Rujti ndryshimet", en: "Save changes" },
} satisfies Record<string, Record<Language, string>>;

export type StringKey = keyof typeof strings;
