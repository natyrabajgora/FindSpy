import React from "react";
import { SafeAreaView, View, Text, Pressable, StyleSheet, Image } from "react-native";
import { useLocalSearchParams, Link } from "expo-router";

export default function RevealScreen() {
  const params = useLocalSearchParams<{ spies?: string; playerProfiles?: string }>();
  const spies = params.spies ? JSON.parse(params.spies) : [];
  const profiles = React.useMemo(() => {
    if (!params.playerProfiles) return [];
    try {
       return JSON.parse(params.playerProfiles) as { name?: string; photoUri?: string }[];
    } catch {
      return [];
    }
  }, [params.playerProfiles]);


  return (
    <SafeAreaView style={s.root}>
      <View style={s.center}>
        <Text style={s.title}>
          {spies.length > 1 ? "The Spies are..." : "The Spy is..."}
        </Text>

        <View style={s.card}>
         {spies.map((spyIndex: number, i: number) => {
            const spyProfile = profiles[spyIndex] || {};
            const spyName = spyProfile.name?.trim() || `Player ${spyIndex + 1}`;
            return (
              <View key={i} style={s.spyItem}>
                {spyProfile.photoUri ? (
                  <Image source={{ uri: spyProfile.photoUri }} style={s.spyAvatar} />
                ) : null}
                <Text style={s.spyName}>{spyName}</Text>
              </View>
            );
          })}
        </View>

        <Link href="/setup" asChild>
          <Pressable style={s.btnPrimary}>
            <Text style={s.btnPrimaryText}>Start New Game</Text>
          </Pressable>
        </Link>
      </View>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#26423dff" },
  center: { flex: 1, justifyContent: "center", alignItems: "center", padding: 24 },
  title: { color: "white", fontSize: 26, fontWeight: "900", marginBottom: 20 },
  card: {
    backgroundColor: "#111827",
    paddingVertical: 30,
    paddingHorizontal: 60,
    borderRadius: 18,
    marginBottom: 30,
    alignItems: "center",
  },
  spyItem: { alignItems: "center", marginBottom: 16 },
  spyAvatar: {
    width: 96,
    height: 96,
    borderRadius: 24,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: "#0a826cff",
  },
  spyName: { color: "#ff0000ff", fontSize: 28, fontWeight: "900", marginBottom: 10 },
  btnPrimary: {
    backgroundColor: "white",
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: 14,
  },
  btnPrimaryText: { color: "#111827", fontWeight: "800" },
});
