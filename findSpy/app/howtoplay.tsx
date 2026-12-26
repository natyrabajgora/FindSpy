import { router } from "expo-router";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import Screen from "../components/Screen";
import { colors, spacing } from "../constants/theme";
import { useLanguage } from "../context/LanguageContext";
import type { StringKey } from "../i18n/strings";

const STEPS: StringKey[] = ["howTo1", "howTo2", "howTo3", "howTo4", "howTo5", "howTo6"];

export default function HowToPlay() {
  const { t } = useLanguage();

  return (
    <Screen title={t("howToPlay")} onBack={() => router.back()} backLabel={t("back")}>
      {STEPS.map((step, index) => (
        <View key={step} style={styles.step}>
          <Text style={styles.number}>{index + 1}</Text>
          <Text style={styles.text}>{t(step)}</Text>
        </View>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  step: { flexDirection: "row", gap: spacing.md, paddingVertical: spacing.sm },
  number: { width: 24, color: colors.accent, fontSize: 22, lineHeight: 26, fontWeight: "900" },
  text: { flex: 1, color: colors.text, fontSize: 18, lineHeight: 26 },
});
