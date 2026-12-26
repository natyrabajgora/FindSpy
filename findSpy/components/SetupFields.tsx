import Slider from "@react-native-community/slider";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { colors, radius, spacing } from "../constants/theme";
import { CATEGORY_IDS } from "../constants/words";
import { useLanguage } from "../context/LanguageContext";
import {
  MAX_DURATION,
  MAX_PLAYERS,
  maxSpies,
  MIN_DURATION,
  MIN_PLAYERS,
  Setup,
} from "../lib/game";
import Stepper from "./Stepper";

type Props = { setup: Setup; onChange: (changes: Partial<Setup>) => void };

/** Fushat e lojes, te njejta per loje te re dhe per ndryshimin e nje loje te rujtun. */
export default function SetupFields({ setup, onChange }: Props) {
  const { t } = useLanguage();

  return (
    <View style={styles.root}>
      <View style={styles.row}>
        <Text style={styles.label}>{t("players")}</Text>
        <Stepper
          value={setup.players}
          min={MIN_PLAYERS}
          max={MAX_PLAYERS}
          moreLabel={t("more", { name: t("players") })}
          lessLabel={t("less", { name: t("players") })}
          onChange={(players) => onChange({ players })}
        />
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>{t("spies")}</Text>
        <Stepper
          value={setup.spies}
          min={1}
          max={maxSpies(setup.players)}
          moreLabel={t("more", { name: t("spies") })}
          lessLabel={t("less", { name: t("spies") })}
          onChange={(spies) => onChange({ spies })}
        />
      </View>

      <View>
        <View style={styles.row}>
          <Text style={styles.label}>{t("duration")}</Text>
          <Text style={styles.value}>{t("minutes", { count: setup.duration })}</Text>
        </View>
        <Slider
          accessibilityLabel={t("duration")}
          style={styles.slider}
          minimumValue={MIN_DURATION}
          maximumValue={MAX_DURATION}
          step={1}
          value={setup.duration}
          minimumTrackTintColor={colors.accent}
          maximumTrackTintColor={colors.border}
          thumbTintColor={colors.accent}
          onValueChange={(duration) => onChange({ duration })}
        />
      </View>

      <View style={styles.category}>
        <Text style={styles.label}>{t("category")}</Text>
        <View style={styles.options}>
          {CATEGORY_IDS.map((id) => {
            const selected = id === setup.category;
            return (
              <TouchableOpacity
                key={id}
                accessibilityRole="radio"
                accessibilityState={{ checked: selected }}
                activeOpacity={0.7}
                onPress={() => onChange({ category: id })}
                style={[styles.option, selected && styles.optionSelected]}
              >
                <Text style={[styles.optionText, selected && styles.optionTextSelected]}>
                  {t(id)}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    padding: spacing.md,
    gap: spacing.md,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
  },
  row: {
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  label: { color: colors.text, fontSize: 17, fontWeight: "600" },
  value: { color: colors.text, fontSize: 17, fontWeight: "800" },
  slider: { width: "100%", height: 40 },
  category: { gap: spacing.sm },
  options: { flexDirection: "row", gap: spacing.sm },
  option: {
    flex: 1,
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: radius.sm,
    backgroundColor: colors.surfaceRaised,
  },
  optionSelected: { backgroundColor: colors.accent },
  optionText: { color: colors.text, fontSize: 16, fontWeight: "700" },
  optionTextSelected: { color: colors.onAccent },
});
