import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { colors } from "../constants/theme";

type Props = {
  value: number;
  min: number;
  max: number;
  moreLabel: string;
  lessLabel: string;
  onChange: (value: number) => void;
};

export default function Stepper({ value, min, max, moreLabel, lessLabel, onChange }: Props) {
  return (
    <View style={styles.root}>
      <StepButton
        icon="remove"
        label={lessLabel}
        disabled={value <= min}
        onPress={() => onChange(value - 1)}
      />
      <Text style={styles.value}>{value}</Text>
      <StepButton
        icon="add"
        label={moreLabel}
        disabled={value >= max}
        onPress={() => onChange(value + 1)}
      />
    </View>
  );
}

function StepButton({
  icon,
  label,
  disabled,
  onPress,
}: {
  icon: "add" | "remove";
  label: string;
  disabled: boolean;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      activeOpacity={0.7}
      disabled={disabled}
      onPress={onPress}
      style={[styles.button, disabled && styles.disabled]}
    >
      <Ionicons name={icon} size={22} color={colors.accent} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  root: { flexDirection: "row", alignItems: "center" },
  button: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.surfaceRaised,
  },
  disabled: { opacity: 0.35 },
  value: {
    width: 44,
    color: colors.text,
    fontSize: 20,
    fontWeight: "800",
    textAlign: "center",
  },
});
