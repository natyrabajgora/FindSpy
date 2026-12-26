import AsyncStorage from "@react-native-async-storage/async-storage";
import { initializeApp } from "firebase/app";
import { getAuth, getReactNativePersistence, initializeAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { Platform } from "react-native";

const firebaseConfig = {
    apiKey: "AIzaSyC4W5OAUeafRbu8HPI8gZ_uLpfW0i1NTUA",
    authDomain: "findspy-app.firebaseapp.com",
    projectId: "findspy-app",
    storageBucket: "findspy-app.appspot.com",   // ← KORRIGJIMI
    messagingSenderId: "277759569226",
    appId: "1:277759569226:web:752895872bfb1f8b4ee5b3",
};

const app = initializeApp(firebaseConfig);

// Ne telefon Firebase e harron kyqjen kur mbyllet aplikacioni, prandaj e rujme ne AsyncStorage.
function createAuth() {
  if (Platform.OS === "web") return getAuth(app);
  try {
    return initializeAuth(app, { persistence: getReactNativePersistence(AsyncStorage) });
  } catch {
    return getAuth(app); // Fast Refresh: auth ekziston tashma
  }
}

export const auth = createAuth();
export const db = getFirestore(app);
