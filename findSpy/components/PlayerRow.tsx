import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import React from "react";
import { StyleSheet, TextInput, TouchableOpacity, View } from "react-native";
import { colors, radius, spacing } from "../constants/theme";
import type { PlayerProfile } from "../context/GameContext";
import { useLanguage } from "../context/LanguageContext";
import type { StringKey } from "../i18n/strings";
import Avatar from "./Avatar";

const PICKER_OPTIONS: ImagePicker.ImagePickerOptions = {
  allowsEditing: true,
  aspect: [1, 1],
  mediaTypes: ["images"],
  quality: 0.6,
};

type Props = {
  index: number;
  profile: PlayerProfile;
  onChange: (changes: Partial<PlayerProfile>) => void;
  onError: (message: StringKey) => void;
};

export default function PlayerRow({ index, profile, onChange, onError }: Props) {
  const { t } = useLanguage();
  const player = t("playerNumber", { number: index + 1 });

  const pickPhoto = async (source: "camera" | "library") => {
    try {
      if (source === "camera") {
        const { granted } = await ImagePicker.requestCameraPermissionsAsync();
        if (!granted) return onError("cameraDenied");
      }
      const result =
        source === "camera"
          ? await ImagePicker.launchCameraAsync(PICKER_OPTIONS)
          : await ImagePicker.launchImageLibraryAsync(PICKER_OPTIONS);
      if (!result.canceled) onChange({ photoUri: result.assets[0].uri });
    } catch {
      onError("photoFailed");
    }
  };

  return (
    <View style={styles.root}>
      <Avatar photoUri={profile.photoUri} />
      <TextInput
        accessibilityLabel={player}
        placeholder={player}
        placeholderTextColor={colors.textMuted}
        value={profile.name}
        onChangeText={(name) => onChange({ name })}
        maxLength={16}
        style={styles.input}
      />
      <TouchableOpacity
        accessibilityRole="button"
        accessibilityLabel={`${t("choosePhoto")}, ${player}`}
        activeOpacity={0.7}
        onPress={() => pickPhoto("library")}
        style={styles.icon}
      >
        <Ionicons name="image-outline" size={22} color={colors.accent} />
      </TouchableOpacity>
      <TouchableOpacity
        accessibilityRole="button"
        accessibilityLabel={`${t("takePhoto")}, ${player}`}
        activeOpacity={0.7}
        onPress={() => pickPhoto("camera")}
        style={styles.icon}
      >
        <Ionicons name="camera-outline" size={22} color={colors.accent} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flexDirection: "row", alignItems: "center", gap: spacing.sm },
  input: {
    flex: 1,
    minWidth: 0,
    height: 48,
    paddingHorizontal: spacing.md,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    color: colors.text,
    fontSize: 17,
  },
  icon: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
});
