import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { Image, StyleSheet, View } from "react-native";
import { colors } from "../constants/theme";

type Props = { photoUri?: string; size?: number };

export default function Avatar({ photoUri, size = 48 }: Props) {
  const shape = { width: size, height: size, borderRadius: size / 2 };

  if (photoUri) return <Image source={{ uri: photoUri }} style={shape} />;

  return (
    <View style={[styles.empty, shape]}>
      <Ionicons name="person" size={size * 0.5} color={colors.textMuted} />
    </View>
  );
}

const styles = StyleSheet.create({
  empty: {
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.surfaceRaised,
  },
});
