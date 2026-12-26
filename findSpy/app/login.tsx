import { router } from "expo-router";
import { FirebaseError } from "firebase/app";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import React, { useCallback, useEffect, useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import Button from "../components/Button";
import GoogleSignInButton, { GOOGLE_LOGIN_ENABLED } from "../components/GoogleSignInButton";
import LanguageSwitch from "../components/LanguageSwitch";
import Screen from "../components/Screen";
import TextField from "../components/TextField";
import { colors, spacing } from "../constants/theme";
import { AuthValidationErrors, useAuth, validateAuthForm } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { auth } from "../firebaseConfig";
import type { StringKey } from "../i18n/strings";

const AUTH_ERRORS: Record<string, StringKey> = {
  "auth/invalid-credential": "authWrong",
  "auth/user-not-found": "authWrong",
  "auth/wrong-password": "authWrong",
  "auth/invalid-email": "emailInvalid",
  "auth/weak-password": "passwordShort",
  "auth/email-already-in-use": "authEmailUsed",
  "auth/network-request-failed": "authNetwork",
  "auth/too-many-requests": "authTooMany",
};

type Action = "login" | "register";

export default function LoginScreen() {
  const { isGuest, continueAsGuest } = useAuth();
  const { t } = useLanguage();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<AuthValidationErrors>({});
  const [failure, setFailure] = useState<StringKey | null>(null);
  const [busy, setBusy] = useState<Action | null>(null);

  // Heren e pare ky asht ekrani i vetem, prandaj mysafiri shkon te ballina.
  useEffect(() => {
    if (isGuest && !router.canGoBack()) router.replace("/");
  }, [isGuest]);

  const showFailure = useCallback((error: unknown) => {
    const code = error instanceof FirebaseError ? error.code : "";
    setFailure(AUTH_ERRORS[code] ?? "authFailed");
  }, []);

  // Pas kyqjes, _layout e heq kete ekran vet.
  const submit = async (action: Action) => {
    const formErrors = validateAuthForm(email, password);
    setErrors(formErrors);
    setFailure(null);
    if (Object.keys(formErrors).length > 0) return;

    setBusy(action);
    try {
      const signIn =
        action === "login" ? signInWithEmailAndPassword : createUserWithEmailAndPassword;
      await signIn(auth, email.trim(), password);
    } catch (error) {
      showFailure(error);
    } finally {
      setBusy(null);
    }
  };

  const playAsGuest = () => {
    if (isGuest) router.back();
    else continueAsGuest();
  };

  return (
    <Screen>
      <LanguageSwitch />
      <View style={styles.intro}>
        <Image source={require("../assets/images/spy.png")} style={styles.spy} />
        <Text style={styles.introText}>{t("loginIntro")}</Text>
      </View>

      <TextField
        label={t("email")}
        value={email}
        onChangeText={setEmail}
        error={errors.email && t(errors.email)}
        autoCapitalize="none"
        autoComplete="email"
        autoCorrect={false}
        keyboardType="email-address"
      />
      <TextField
        label={t("password")}
        value={password}
        onChangeText={setPassword}
        error={errors.password && t(errors.password)}
        autoCapitalize="none"
        autoComplete="password"
        secureTextEntry
      />
      {failure && (
        <Text style={styles.failure} accessibilityRole="alert">
          {t(failure)}
        </Text>
      )}

      <Button
        label={t("logIn")}
        loading={busy === "login"}
        disabled={busy !== null}
        onPress={() => submit("login")}
      />
      <Button
        label={t("register")}
        variant="secondary"
        loading={busy === "register"}
        disabled={busy !== null}
        onPress={() => submit("register")}
      />
      {GOOGLE_LOGIN_ENABLED && (
        <GoogleSignInButton disabled={busy !== null} onError={showFailure} />
      )}
      <Button label={t("continueAsGuest")} variant="text" onPress={playAsGuest} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  intro: { flex: 1, alignItems: "center", justifyContent: "center", gap: spacing.md },
  spy: { width: 126, height: 140, resizeMode: "contain" },
  introText: { color: colors.textMuted, fontSize: 17, lineHeight: 24, textAlign: "center" },
  failure: { color: colors.danger, fontSize: 16, textAlign: "center" },
});
