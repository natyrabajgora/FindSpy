# FindSpy

Një lojë e thjeshtë “Spy” me 🔍 React Native + Expo — zgjedh numrin e lojtarëve dhe spy, secili sheh rolin, pastaj zbulohet spy-i.


## 👥 Anëtarët e Grupit

- **Vesa Hadergjonaj**
- **Natyr Bajgora**
- **Leon Troni**
- **Erion Troni**


## 🎮 FLOW I LOJËS

###  1 **Home Screen** → `app/index.tsx`
Ekrani i parë kur hapet aplikacioni.

#### Çfarë bën:
- Shfaq ilustrimin (`spy.jpg`), titullin **SPY**, dhe përshkrimin.
- Ka tre butona:
  -  **NEW GAME** → hap modal me fade dhe pastaj çon te `/setup`
  -  **LOG IN** → çon te `/login`
  -  **HOW TO PLAY** → çon te `/howtoplay`
- Navigimi bëhet me `router.push()` nga `expo-router`.

#### Përdor:
`SafeAreaView`, `Image`, `TouchableOpacity` (me fade në `activeOpacity`), `Modal` (`animationType="fade"`), `StatusBar`, `router.push()`.

📂 **File:** `app/index.tsx`

---

### 2 **Setup Screen** (`app/setup.tsx`)
- Lojtari zgjedh:
  - Numrin e lojtarëve (**3 – 8**)
  - Numrin e spive (**1 – 3**, gjithmonë më pak se lojtarët)
  - Kategori
  - Kohëzgjatje.
- UI përbëhet nga karta me butona `+` dhe `-` për çdo opsion.
- Foto e lojtarëve merren me **expo-image-picker** (kamera ose galeria) dhe ruhen në profil.
- **Save Setup** ruan konfigurimin në Firestore dhe mund të hapet më vonë nga “Saved Setups”.
- Butoni **Start Game ▶** çon te `/cards`, duke kaluar parametrat (përfshirë profilet) me `Link`.

#### Përdor:
`SafeAreaView`, `TouchableOpacity`, `Text`, `View`, `useState`, `useEffect`, `useMemo`, `StyleSheet`, `Link`, `expo-image-picker`, `firebase/firestore`.

📂 **File:** `app/setup.tsx`

---

### 3 **Cards Screen** (`app/cards.tsx`)
- Thelbi i lojës ku secili lojtar prek kartën për të zbuluar rolin:
  - nëse është **Spy** → i del teksti **“Spy”** me të kuqe,
   - nëse **nuk është Spy** → i del një **fjalë e fshehtë** e përbashkët.
- Pas çdo “Reveal”, lojtari shtyp **Next Player**, dhe loja kalon te lojtari tjetër.
- Kur lojtari i fundit përfundon, del **ekrani TIMER** me butonin **Reveal Spy** që çon te `/reveal`.
- Fjalët përzgjidhen rastësisht nga `CATEGORY_WORDS` sipas kategorisë.
- Spies zgjidhen rastësisht me një `Set` të indeksit të lojtarëve.

#### Përdor:
`SafeAreaView`, `View`, `Text`, `Pressable`, `StyleSheet`, `useState`, `useMemo`, `useLocalSearchParams`, `Link`.

📂 **File:** `app/cards.tsx`

---

### 4 **Reveal Screen** (`app/reveal.tsx`)
- Hapet pasi përfundon loja (nga “Reveal Spy”).
- Shfaq listën e spive të zgjedhur, emrat/fotot (nëse janë dhënë), dhe një buton **Start New Game** për të nisur nga e para.

#### Përdor:
`SafeAreaView`, `View`, `Text`, `Pressable`, `StyleSheet`, `Link`.

📂 **File:** `app/reveal.tsx`

---

### 5 **Login Screen** → `app/login.tsx`
- Mock login (validon input-et dhe bën push në `/setup` për kredenciale demo).

#### Përdor:
`SafeAreaView`, `Text`, `TextInput`, `Pressable`, `Alert`, `View`, `StyleSheet`, `useState`, `useRouter`  

📂 **File:** `app/login.tsx`

---
### 6 **Saved Setups** → `app/saved-setups.tsx`
- Liston konfigurimet e ruajtura në Firestore dhe lejon t’i fshish ose t’i hapësh për editim/ri-përdorim.

#### Përdor:
`FlatList`, `TouchableOpacity`, `Link`, `onSnapshot`/`deleteDoc` nga `firebase/firestore`.

📂 **File:** `app/saved-setups.tsx`

---

### 7 **Root Layout** → `app/_layout.tsx`
- Inicializon kontekstin e autentikimit dhe stack-un e navigimit.
- Kërkon leje për notifikime lokale dhe planifikon një njoftim ditor.

#### Përdor:
`expo-notifications`, `expo-device`, `Stack` nga `expo-router`, `AuthProvider` nga `context/AuthContext`.

📂 **File:** `app/_layout.tsx`

---


##  Si funksionon

1. **Setup**
   - Përdor `useState` për të ruajtur `players` dhe `spy` (me limite të kontrolluara).
   - `useEffect` sinkronizon profilet kur ndryshon numri i lojtarëve.
   - `useMemo` serializon profilet për t’i kaluar në ekranet e tjera.
   - Foto merren me `expo-image-picker` (kamera ose galeria).
   - **Save Setup** ruan konfigurimin në Firestore për t’u ripërdorur.

2. **Cards**
   - `useLocalSearchParams()` i merr `players`, `spies`, `duration`, `category`, `playerProfiles` nga URL.
   - `pickRandom` zgjedh fjalën sekrete sipas kategorisë.
   - `spySet` krijon përzgjedhje rastësore të spive dhe ruhet me `useMemo`.
   - `useMemo` normalizon profilet për çdo lojtar.
   - Pas lojtarit të fundit kalon në ekranin e timer-it/reveal-it.

3. **Reveal**
   - Tregon listën e spive me emër/foto nëse ekziston, dhe butonin për rifillim.

---


## 🚀 Quick Start

```bash
# Instalimi
npm install

# Nisja e app-it
npm run start
# Pastaj:
#  a → Android emulator
#  i → iOS simulator
#  w → Web version
