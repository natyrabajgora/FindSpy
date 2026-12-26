import { router } from "expo-router";
import React, { useCallback } from "react";
import { Image, StyleSheet, Text, View } from "react-native";
import Button from "../components/Button";
import LanguageSwitch from "../components/LanguageSwitch";
import Screen from "../components/Screen";
import { colors, spacing } from "../constants/theme";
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

  const startGame = useCallback(() => router.push("/setup"), []);
  const goToHowToPlay = useCallback(() => router.push("/howtoplay"), []);
  const goToLogin = useCallback(() => router.push("/login"), []);

  return (
    <Screen>
      <LanguageSwitch />
      <Hero tagline={t("tagline")} />
      <Button label={t("newGame")} onPress={startGame} />
      <Button label={t("howToPlay")} variant="secondary" onPress={goToHowToPlay} />
      <Button label={t("logIn")} variant="text" onPress={goToLogin} />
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
  tagline: { color: colors.textMuted, fontSize: 17, textAlign: "center" },
});
