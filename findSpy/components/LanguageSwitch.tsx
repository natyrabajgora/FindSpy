import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";
import { colors, radius } from "../constants/theme";
import { useLanguage } from "../context/LanguageContext";

export default function LanguageSwitch() {
  const { language, toggleLanguage, t } = useLanguage();

  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityLabel={t("switchLanguage")}
      activeOpacity={0.7}
      onPress={toggleLanguage}
      style={styles.root}
    >
      <Text style={[styles.option, language === "sq" && styles.active]}>AL</Text>
      <Text style={[styles.option, language === "en" && styles.active]}>EN</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  root: {
    flexDirection: "row",
    alignSelf: "flex-end",
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: 4,
  },
  option: {
    minWidth: 44,
    paddingVertical: 10,
    borderRadius: 12,
    overflow: "hidden",
    textAlign: "center",
    color: colors.textMuted,
    fontWeight: "700",
  },
  active: { backgroundColor: colors.surfaceRaised, color: colors.text },
});
