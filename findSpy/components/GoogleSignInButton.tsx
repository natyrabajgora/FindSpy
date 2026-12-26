import * as Google from "expo-auth-session/providers/google";
import * as WebBrowser from "expo-web-browser";
import { GoogleAuthProvider, signInWithCredential } from "firebase/auth";
import React, { useEffect } from "react";
import { auth } from "../firebaseConfig";
import Button from "./Button";

/**
 * E fshehun: adresa e kthimit asht localhost, prandaj ne telefon nuk punon.
 * Ndize kur te konfigurohen client ID per Android dhe iOS ne Google Cloud.
 */
export const GOOGLE_LOGIN_ENABLED = false;

const GOOGLE_CLIENT_ID =
  "277759569226-332qso79oku38r4i9u8v9lh4sodl77df.apps.googleusercontent.com";

WebBrowser.maybeCompleteAuthSession();

type Props = { disabled: boolean; onError: (error: unknown) => void };

export default function GoogleSignInButton({ disabled, onError }: Props) {
  const [request, response, promptAsync] = Google.useIdTokenAuthRequest({
    clientId: GOOGLE_CLIENT_ID,
    redirectUri: "http://localhost:8081",
  });

  useEffect(() => {
    if (response?.type !== "success") return;
    const idToken = response.params?.id_token ?? response.authentication?.idToken;
    signInWithCredential(auth, GoogleAuthProvider.credential(idToken)).catch(onError);
  }, [response, onError]);

  return (
    <Button
      label="Google"
      variant="secondary"
      disabled={!request || disabled}
      onPress={() => promptAsync()}
    />
  );
}
