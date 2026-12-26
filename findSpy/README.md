# FindSpy: pershkrimi i kodit

Qka asht loja dhe qysh instalohet shkrun te [README kryesor](../README.md).

## Folderat

| Folderi | Qka ka |
|---|---|
| `app/` | Ekranet. Secili file asht nje rruge e `expo-router`. |
| `components/` | Pjeset e perbashketa: butoni, ekrani, modali, fushat e lojes. |
| `context/` | Gjendja globale: perdoruesi, gjuha dhe loja. |
| `lib/` | Rregullat e lojes (`game.ts`) dhe puna me Firestore (`setups.ts`). |
| `constants/` | Ngjyrat (`theme.ts`) dhe fjalet (`words.ts`). |
| `i18n/` | Krejt tekstet, shqip dhe anglisht. |

## Ekranet

| Ekrani | Qka ban | Perdor |
|---|---|---|
| `_layout.tsx` | Hap ekranet e lojes veq per te kyqun ose mysafire. E cakton njoftimin ditor. | `Stack.Protected`, `expo-notifications`, `expo-device` |
| `login.tsx` | Kyqja, krijimi i llogarise, hyrja si mysafir. | `firebase/auth` |
| `index.tsx` | Ballina. | `React.memo`, `useCallback` |
| `howtoplay.tsx` | Rregullat ne 6 hapa. | `useLanguage` |
| `setup.tsx` | Rregullimi i lojes, emrat dhe fotot. | `useGame`, `expo-image-picker`, `Slider` |
| `cards.tsx` | Kartat me radhe, pastaj koha. | `useState`, `useCallback`, `Vibration` |
| `vote.tsx` | Grupi i zgjedh te dyshuarit. | `useLocalSearchParams` |
| `guess.tsx` | Spiuni i zane e qellon fjalen. | `useGame` |
| `reveal.tsx` | Fituesi, spiunat, fjala dhe "Edhe nje here". | `useGame` |
| `saved-setups.tsx` | Lojnat e rujtuna te perdoruesit. | `onSnapshot`, `deleteDoc` |
| `edit.tsx` | Ndryshimi i nje loje te rujtun. | `getDoc`, `updateDoc` |

## Si me shtu

- **Fjale:** shtoje ne `constants/words.ts` me `id`, `sq` dhe `en`.
- **Tekst:** shtoje ne `i18n/strings.ts` ne te dy gjuhet, pastaj thirre me `t("emri")`.
- **Kategori:** shtoje ne `CategoryId`, `CATEGORY_IDS` dhe `WORDS`, emrin e saj ne `i18n/strings.ts`, edhe ne `firestore.rules`.

## Kontrolli i kodit

```bash
npx tsc --noEmit
npm run lint
```
