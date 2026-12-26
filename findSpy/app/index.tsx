import { router } from "expo-router";
import React, { useCallback, useState } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import Button from "../components/Button";
import ConfirmModal from "../components/ConfirmModal";
import LanguageSwitch from "../components/LanguageSwitch";
import Screen from "../components/Screen";
import { colors, spacing } from "../constants/theme";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";

/* React.memo - pjesa statike e ballines */
const Hero = React.memo(function Hero({ tagline }: { tagline: string }) {
  return (
    <View style={styles.hero}>
      <Image source={require("../assets/images/spy.png")} style={styles.spy} />
      <Text style={styles.title}>SPY</Text>
      <Text style={styles.tagline}>{tagline}</Text>
    </View>
  );
});

export default function Home() {
  const { t } = useLanguage();
  const { user, logOut } = useAuth();
  const [askLogOut, setAskLogOut] = useState(false);

  const startGame = useCallback(() => router.push("/setup"), []);
  const goToHowToPlay = useCallback(() => router.push("/howtoplay"), []);
  const goToLogin = useCallback(() => router.push("/login"), []);

  const confirmLogOut = useCallback(() => {
    setAskLogOut(false);
    logOut().catch((err) => console.warn("Log out failed:", err));
  }, [logOut]);

  return (
    <Screen>
      <LanguageSwitch />
      <Hero tagline={t("tagline")} />
      <Button label={t("newGame")} onPress={startGame} />
      <Button label={t("howToPlay")} variant="secondary" onPress={goToHowToPlay} />

      <View style={styles.account}>
        <Text style={styles.accountText} numberOfLines={1}>
          {user ? user.email : t("playingAsGuest")}
        </Text>
        {user ? (
          <Button label={t("logOut")} variant="text" onPress={() => setAskLogOut(true)} />
        ) : (
          <Button label={t("logIn")} variant="text" onPress={goToLogin} />
        )}
      </View>

      <ConfirmModal
        visible={askLogOut}
        title={t("logOutTitle")}
        confirmLabel={t("logOut")}
        cancelLabel={t("cancel")}
        onConfirm={confirmLogOut}
        onCancel={() => setAskLogOut(false)}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { flex: 1, alignItems: "center", justifyContent: "center", paddingBottom: spacing.md },
  spy: { width: 216, height: 240, resizeMode: "contain" },
  title: {
    marginTop: spacing.md,
    color: colors.accent,
    fontSize: 60,
    fontWeight: "900",
    letterSpacing: 4,
  },
  account: { alignItems: "center" },
  accountText: { color: colors.textMuted, fontSize: 15 },
  tagline: { color: colors.textMuted, fontSize: 17, textAlign: "center" },
});
