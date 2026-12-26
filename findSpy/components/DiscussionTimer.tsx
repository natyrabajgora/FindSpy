import React, { useEffect, useState } from "react";
import { StyleSheet, Text } from "react-native";
import { colors } from "../constants/theme";

const LAST_SECONDS = 30;

function secondsUntil(time: number) {
  return Math.max(0, Math.ceil((time - Date.now()) / 1000));
}

export function formatTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  return `${minutes}:${String(totalSeconds % 60).padStart(2, "0")}`;
}

type Props = {
  /** Ora kur kryhet koha, qe numrimi me mbet i sakte edhe nese telefoni fiket pak. */
  endsAt: number;
  onTimeUp: () => void;
};

export default function DiscussionTimer({ endsAt, onTimeUp }: Props) {
  const [seconds, setSeconds] = useState(() => secondsUntil(endsAt));

  useEffect(() => {
    const interval = setInterval(() => {
      const left = secondsUntil(endsAt);
      setSeconds(left);
      if (left === 0) {
        clearInterval(interval);
        onTimeUp();
      }
    }, 250);
    return () => clearInterval(interval);
  }, [endsAt, onTimeUp]);

  return (
    <Text
      accessibilityRole="timer"
      style={[styles.time, seconds <= LAST_SECONDS && styles.almostUp]}
    >
      {formatTime(seconds)}
    </Text>
  );
}

const styles = StyleSheet.create({
  time: {
    color: colors.text,
    fontSize: 88,
    fontWeight: "900",
    fontVariant: ["tabular-nums"],
    textAlign: "center",
  },
  almostUp: { color: colors.danger },
});
