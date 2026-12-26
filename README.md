# 🎮 FindSpy

**FindSpy** asht loje per shoqni me **React Native** dhe **Expo**. Luhet me nje telefon qe kalon prej dore ne dore, me 3 deri 8 lojtare. Krejt e shohin fjalen sekrete perveq spiunit, dhe grupi duhet me e gjete kush asht.

---

## 🎯 Qellimet

- Aplikacion mobil per Android dhe iOS me **React Native** dhe **Expo**.
- **State management** me React Hooks dhe Context.
- **Navigim** me `expo-router`.
- **CRUD** dhe **autentikim** me Firebase.

---

## 🧭 Si shkon loja

1. **Hyrja:** kyqu, krijo llogari, ose vazhdo si mysafir.
2. **Rregullimi:** zgjidhen lojtaret (3-8), spiunat (1-3), koha (1-10 min) dhe kategoria. Emrat dhe fotot jane me deshire.
3. **Kartat:** secili e merr telefonin dhe e sheh veq karten e vet.
4. **Koha:** lojtaret i bajne pytje njeni-tjetrit. Kur kryhet koha, hapet votimi. Mundet me u votu edhe ma heret.
5. **Votimi:** grupi merret vesh dhe akuzon aq lojtare sa ka spiuna. Nese e ka gabim, fitojne spiunat.
6. **Shansi i fundit:** spiuni i zane e zgjedh nje fjale. Nese e qellon, prap fiton. Nese jo, fiton grupi.
7. **Edhe nje here:** loja e re nis me te njejtit emra dhe me fjale tjeter.

| Numri i lojtareve | Ma se shumti spiuna |
|---|---|
| 3-4 | 1 |
| 5-6 | 2 |
| 7-8 | 3 |

---

## ⚙️ Qka ka aplikacioni

| Funksionaliteti | Ku asht ne kod |
|---|---|
| Ballina, me nderrim te gjuhes dhe dalje prej llogarise | `app/index.tsx` |
| Kyqja, krijimi i llogarise dhe hyrja si mysafir | `app/login.tsx`, `context/AuthContext.tsx` |
| Rregullimi i lojes, emrat dhe fotot | `app/setup.tsx` |
| Kartat dhe koha | `app/cards.tsx` |
| Votimi, shansi i fundit dhe fituesi | `app/vote.tsx`, `app/guess.tsx`, `app/reveal.tsx` |
| Lojnat e rujtuna (CRUD) | `app/saved-setups.tsx`, `app/edit.tsx`, `lib/setups.ts` |
| Shqip dhe anglisht | `i18n/strings.ts`, `context/LanguageContext.tsx` |
| Njoftimi ditor | `app/_layout.tsx` |

Pershkrimi i kodit asht te [findSpy/README.md](findSpy/README.md).

---

## 🔐 Firebase

Lojnat e rujtuna jane ne koleksionin `setups` te Firestore, dhe secila e ka `ownerId` te perdoruesit qe e ka rujt.

- **CREATE:** `addDoc()` te ekrani i rregullimit
- **READ:** `onSnapshot()`, veq lojnat e perdoruesit te kyqun
- **UPDATE:** `updateDoc()` te ekrani i ndryshimit
- **DELETE:** `deleteDoc()` te lojnat e rujtuna

**Rregullat duhet me u publiku me dore.** Pa to, privatesia nuk garantohet prej databazes:

1. Hape projektin `findspy-app` te [Firebase Console](https://console.firebase.google.com).
2. Shko te **Firestore Database > Rules**.
3. Ngjite permbajtjen e [`findSpy/firestore.rules`](findSpy/firestore.rules) dhe kliko **Publish**.

Lojnat e vjetra nuk kane `ownerId`, prandaj nuk shihen ma ne aplikacion, po nuk jane fshi.

Hyrja me Google asht e fshehun derisa te konfigurohet per telefon (`components/GoogleSignInButton.tsx`).

---

## 🚀 Instalimi

Duhet **Node.js** dhe aplikacioni **Expo Go** ne telefon. Projekti perdor **Expo SDK 58**, prandaj edhe Expo Go duhet me kane per SDK 58 (App Store, ose [expo.dev/go](https://expo.dev/go) per Android). Per Node.js duhet versioni 22.13 e nalt, 24.3 e nalt, ose 26 e nalt.

```bash
git clone https://github.com/natyrabajgora/FindSpy.git
cd FindSpy/findSpy
npm install
npm run start
```

Ne iPhone duhet me u kyq me te njejten llogari te Expo ne Expo Go dhe ne kompjuter (`npx expo login`).

Pastaj skanoje QR kodin me Expo Go. Telefoni dhe kompjuteri duhet me kane ne te njejtin Wi-Fi.

---

## 👥 Ekipi

- Vesa Hadergjonaj
- Natyra Bajgora
- Leon Troni
- Erion Troni
