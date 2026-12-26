import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "../firebaseConfig";
import { Setup, toValidSetup } from "./game";

export type SavedSetup = Setup & { id: string };
export type SaveResult = "saved" | "pending";

const COLLECTION = "setups";
const OFFLINE_AFTER_MS = 8000;

/** Pa internet Firestore pret pa fund, prandaj mbas pak kohe tregojme qe ruajtja asht ne pritje. */
function orPending(write: Promise<unknown>): Promise<SaveResult> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => resolve("pending"), OFFLINE_AFTER_MS);
    write.then(() => resolve("saved"), reject).finally(() => clearTimeout(timer));
  });
}

/** Lojnat e nje perdoruesi, me te rejat te parat. */
export function watchSetups(
  ownerId: string,
  onChange: (setups: SavedSetup[]) => void,
  onError: (error: Error) => void,
) {
  return onSnapshot(
    query(collection(db, COLLECTION), where("ownerId", "==", ownerId)),
    (snapshot) => {
      const newestFirst = [...snapshot.docs].sort(
        (a, b) => b.data().createdAt - a.data().createdAt,
      );
      onChange(newestFirst.map((item) => ({ id: item.id, ...toValidSetup(item.data()) })));
    },
    onError,
  );
}

export async function loadSetup(id: string): Promise<Setup> {
  const saved = await getDoc(doc(db, COLLECTION, id));
  if (!saved.exists()) throw new Error(`Setup ${id} does not exist`);
  return toValidSetup(saved.data());
}

export function saveSetup(ownerId: string, setup: Setup) {
  return orPending(addDoc(collection(db, COLLECTION), { ...setup, ownerId, createdAt: Date.now() }));
}

export function updateSavedSetup(id: string, setup: Setup) {
  return orPending(updateDoc(doc(db, COLLECTION, id), { ...setup }));
}

export function deleteSetup(id: string) {
  return orPending(deleteDoc(doc(db, COLLECTION, id)));
}
