import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { colors, spacing } from "../constants/theme";

type Props = {
  title?: string;
  /** Shows the round button on the left of the title. */
  onBack?: () => void;
  backLabel?: string;
  backIcon?: "chevron-back" | "close";
  /** Stays visible under the scrolling content. */
  footer?: React.ReactNode;
  centered?: boolean;
  children: React.ReactNode;
};

export default function Screen({
  title,
  onBack,
  backLabel,
  backIcon = "chevron-back",
  footer,
  centered = false,
  children,
}: Props) {
  return (
    <SafeAreaView style={styles.root}>
      <KeyboardAvoidingView style={styles.fill} behavior="padding">
        {(title || onBack) && (
          <View style={styles.header}>
            <View style={styles.side}>
              {onBack && (
                <TouchableOpacity
                  accessibilityRole="button"
                  accessibilityLabel={backLabel}
                  activeOpacity={0.7}
                  onPress={onBack}
                  style={styles.back}
                >
                  <Ionicons name={backIcon} size={24} color={colors.text} />
                </TouchableOpacity>
              )}
            </View>
            <Text style={styles.title} numberOfLines={1} accessibilityRole="header">
              {title}
            </Text>
            <View style={styles.side} />
          </View>
        )}
        <ScrollView
          style={styles.fill}
          contentContainerStyle={[styles.content, centered && styles.centered]}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>
        {footer && <View style={styles.footer}>{footer}</View>}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.background },
  fill: { flex: 1 },
  header: {
    minHeight: 64,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  side: { width: 48 },
  back: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.surface,
  },
  title: {
    flex: 1,
    color: colors.text,
    fontSize: 20,
    fontWeight: "800",
    textAlign: "center",
  },
  content: {
    flexGrow: 1,
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
    padding: spacing.lg,
    gap: spacing.md,
  },
  centered: { justifyContent: "center" },
  footer: {
    width: "100%",
    maxWidth: 560,
    alignSelf: "center",
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
});
