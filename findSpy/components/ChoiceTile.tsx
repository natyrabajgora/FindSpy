import React from "react";
import { StyleProp, StyleSheet, Text, TouchableOpacity, ViewStyle } from "react-native";
import { colors, radius, spacing } from "../constants/theme";

type Props = {
  label: string;
  selected: boolean;
  /** "checkbox" kur mundesh me zgjedh ma shume se nje. */
  role?: "radio" | "checkbox";
  onPress: () => void;
  style?: StyleProp<ViewStyle>;
  children?: React.ReactNode;
};

export default function ChoiceTile({
  label,
  selected,
  role = "radio",
  onPress,
  style,
  children,
}: Props) {
  return (
    <TouchableOpacity
      accessibilityRole={role}
      accessibilityLabel={label}
      accessibilityState={{ checked: selected }}
      activeOpacity={0.7}
      onPress={onPress}
      style={[styles.root, selected && styles.selected, style]}
    >
      {children}
      <Text style={styles.label}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  root: {
    minHeight: 56,
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.md,
    borderWidth: 2,
    borderColor: colors.surface,
    backgroundColor: colors.surface,
  },
  selected: { borderColor: colors.accent, backgroundColor: colors.surfaceRaised },
  label: { color: colors.text, fontSize: 16, fontWeight: "700", textAlign: "center" },
});
