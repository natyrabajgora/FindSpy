import Slider from "@react-native-community/slider";
import { Link, useLocalSearchParams } from "expo-router";
import * as ImagePicker from "expo-image-picker";
import React, { useEffect, useMemo, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { addDoc, collection } from "firebase/firestore";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { db } from "../firebaseConfig";

type PlayerProfile = {
  name: string;
  photoUri?: string;
};

const MIN_PLAYERS = 3;
const MAX_PLAYERS = 8;


export default function SetupScreen() {
  const [players, setPlayers] = useState(MIN_PLAYERS);
  const [spy, setSpy] = useState(1);
  const [duration, setDuration] = useState(5);
  const [category, setCategory] = useState("places");
  const [playerProfiles, setPlayerProfiles] = useState<PlayerProfile[]>(
    () => Array.from({ length: MIN_PLAYERS }, () => ({ name: "" })),
  );

  const params = useLocalSearchParams();

  useEffect(() => {
    const maybePlayers = params.players ? Number(params.players) : undefined;
    if (maybePlayers) setPlayers(maybePlayers);
    if (params.spies) setSpy(Number(params.spies));
    if (params.duration) setDuration(Number(params.duration));
    if (params.category) setCategory(String(params.category));
    if (params.playerProfiles) {
      try {
        const parsed = JSON.parse(String(params.playerProfiles)) as PlayerProfile[];
        const nextPlayers = Math.max(
          MIN_PLAYERS,
          Math.min(MAX_PLAYERS, maybePlayers ?? players),
        );
        const normalised = Array.from({ length: nextPlayers }, (_, idx) => ({
          name: parsed[idx]?.name ?? "",
          photoUri: parsed[idx]?.photoUri,
        }));
        setPlayerProfiles(normalised);
      } catch {
        // ignore malformed payloads
      }
    }
  }, [params]);

useEffect(() => {
    syncProfiles(players);
  }, [players]);

    const getMaxSpy = (playersCount: number) => {
    if (playersCount <= 4) return 1;
    if (playersCount <= 6) return 2;
    return 3;                   
  };

    const syncProfiles = (nextPlayers: number) => {
    setPlayerProfiles((prev) => {
      const next = [...prev];
      if (nextPlayers > next.length) {
        return next.concat(
          Array.from({ length: nextPlayers - next.length }, () => ({ name: "" })),
        );
      }
      return next.slice(0, nextPlayers);
    });
  };

  const increasePlayers = () => {
    if (players < MAX_PLAYERS) {
      const next = players + 1;
      setPlayers(next);
      syncProfiles(next);

      const allowedMax = getMaxSpy(next);
      if (spy > allowedMax) setSpy(allowedMax);
    }
  };

  const decreasePlayers = () => {
  if (players > MIN_PLAYERS) {
      const next = players - 1;

      setPlayers(next);
      syncProfiles(next)

      const allowedMax = getMaxSpy(next);
      if (spy > allowedMax) setSpy(allowedMax);
    }
  };

   const increaseSpy = () => {
    const allowedMax = getMaxSpy(players);
    if (spy < allowedMax) setSpy(spy + 1);
  };

    const decreaseSpy = () => {
    if (spy > 1) setSpy(spy - 1);
  };


    const saveSetup = async () => {
    try {
      await addDoc(collection(db, "setups"), {
        players,
        spies: spy,
        duration,
        category,
        createdAt: Date.now(),
      });
      alert("Setup u ruajt me sukses!");
    } catch (err) {
      console.log(err);
      alert("Gabim gjatë ruajtjes!");
    }
  };

  const handlePick = async (index: number, source: "camera" | "library") => {
    const permission =
      source === "camera"
        ? await ImagePicker.requestCameraPermissionsAsync()
        : await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      alert("Lejo aksesin në kamera / galeri për të shtuar foton.");
      return;
    }

    const result =
      source === "camera"
        ? await ImagePicker.launchCameraAsync({ allowsEditing: true, quality: 0.6 })
        : await ImagePicker.launchImageLibraryAsync({
            allowsEditing: true,
            quality: 0.6,
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
          });

    if (result.canceled) return;

    const uri = result.assets?.[0]?.uri;
    if (!uri) return;

    setPlayerProfiles((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], photoUri: uri };
      return next;
    });
  };

  const updateName = (index: number, name: string) => {
    setPlayerProfiles((prev) => {
      const next = [...prev];
      next[index] = { ...next[index], name };
      return next;
    });
  };

  const serialisedProfiles = useMemo(
    () => JSON.stringify(playerProfiles),
    [playerProfiles],
  );


  return ( 
    <SafeAreaView style={styles.safe}>
     <ScrollView
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Game Setup</Text>

        <View style={styles.card}>
          <Text style={styles.label}>Number of Players</Text>
          <View style={styles.row}>
            <TouchableOpacity onPress={decreasePlayers}>
              <Text style={styles.stepSimbol}>-</Text>
            </TouchableOpacity>

            <Text style={styles.value}>{players}</Text>

            <TouchableOpacity onPress={increasePlayers}>
              <Text style={styles.stepSimbol}>+</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.card}>
            <Text style={styles.label}>Number of Spys</Text>
            <View style={styles.row}>
                <TouchableOpacity onPress={decreaseSpy}>
                    <Text style={styles.stepSimbol}>-</Text>
                </TouchableOpacity>
                <Text style={styles.step}>{spy}</Text>

                <TouchableOpacity onPress={increaseSpy}>
                    <Text style={styles.stepSimbol}>+</Text>
                </TouchableOpacity>
            </View>
        </View>

        <View style={styles.cardDuration}>
         <View style={styles.durationHeader}>
            <Text style={styles.label}>Duration</Text>
            <Text style={styles.durationValue}>{duration} min</Text>
          </View>

          <Slider
            style={{ width: "100%" }}
            minimumValue={1}
            maximumValue={10}
            step={1}
            value={duration}
            minimumTrackTintColor="#0a826cff"
            maximumTrackTintColor="#555"
            thumbTintColor="#0a826cff"
            onValueChange={(value) => setDuration(value)}
          />
        </View>

        <Link
          href={{
            pathname: "/categories",
            params: {
              players: String(players),
              spies: String(spy),
              duration: String(duration),
              category: String(category),
              playerProfiles: serialisedProfiles,
            },
          }}
          asChild
        >
          <TouchableOpacity style={styles.card}>
            <Text style={styles.label}>Category</Text>
            <Text style={[styles.step, { color: "#0a826cff" }]}>
              {category.toUpperCase()}
            </Text>
          </TouchableOpacity>
        </Link>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Player Photos & Names</Text>
          <Text style={styles.sectionCaption}>
            (Përdor kamerën ose galerine për secilin lojtar)
          </Text>
        </View>

        {playerProfiles.map((profile, index) => (
          <View key={index} style={styles.playerCard}>
            <View style={styles.playerHeader}>
              <Text style={styles.label}>Player {index + 1}</Text>
              {profile.photoUri ? (
                <Image source={{ uri: profile.photoUri }} style={styles.avatar} />
              ) : (
                <View style={[styles.avatar, styles.avatarEmpty]}>
                  <Text style={styles.avatarEmptyText}>No photo</Text>
                </View>
              )}
            </View>

            <TextInput
              placeholder="Emri i lojtarit"
              placeholderTextColor="#7a7f8b"
              value={profile.name}
              onChangeText={(text) => updateName(index, text)}
              style={styles.input}
            />

            <View style={styles.photoRow}>
              <TouchableOpacity
                style={styles.photoBtn}
                onPress={() => handlePick(index, "library")}
              >
                <Text style={styles.photoBtnText}>Gallery</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.photoBtn}
                onPress={() => handlePick(index, "camera")}
              >
                <Text style={styles.photoBtnText}>Camera</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))}

        <Link
          href={{
            pathname: "/cards",
            params: {
              players: String(players),
              spies: String(spy),
              duration: String(duration),
              category: String(category),
              playerProfiles: serialisedProfiles,
            },
          }}
          asChild
        >
          <TouchableOpacity style={styles.startBtn}>
            <Text style={styles.startText}>Start Game ▶</Text>
          </TouchableOpacity>
        </Link>

        <TouchableOpacity onPress={saveSetup}>
          <Text style={styles.linkText}>Save Setup</Text>
        </TouchableOpacity>

        <Link href="/saved-setups" asChild>
          <TouchableOpacity>
            <Text style={styles.linkText}>Open Saved Setups</Text>
          </TouchableOpacity>
        </Link>
       </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: "#0d0d0f" },

  container: {
     justifyContent: "center",
    padding: 24,
    gap: 20,
  },

  title: {
    fontSize: 22,
    fontWeight: "800",
    textAlign: "center",
    color: "#ffffff",
    marginTop: 8,
    marginBottom: 8,
  },

  card: {
    padding: 14,
    borderWidth: 1,
     borderColor: "#262a33",
    backgroundColor: "#181a1f",
    borderRadius: 16,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },

   label: { fontSize: 14, color: "#e7e9ee", fontWeight: "600" },

   row: { flexDirection: "row", alignItems: "center", gap: 8 },

  step: { fontSize: 16, color: "#e7e9ee", fontWeight: "700" },
  stepSimbol: { fontSize: 32, color: "#0a826cff", fontWeight: "900" },

value: {
    fontSize: 16,
    color: "#ffffff",
    fontWeight: "700",
    minWidth: 28,
    textAlign: "center",
  },
  valueDim: { fontSize: 15, color: "#b6bcc6", fontWeight: "600" },

  startBtn: {
    marginTop: 8,
    paddingVertical: 16,
    borderRadius: 20,
   backgroundColor: "#0a826cff",
    alignItems: "center",

    shadowColor: "#0a826cff",
    shadowOpacity: 0.35,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },

  cardDuration: {
  padding: 14,
    borderWidth: 1,
    borderColor: "#262a33",
    backgroundColor: "#181a1f",
    borderRadius: 16,
  },

  durationHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },

  durationValue: {
    fontSize: 16,
    fontWeight: "700",
    color: "#e7e9ee",
  },

  startText: { fontSize: 16, fontWeight: "800", color: "#ffffff" },

  linkText: {
  fontSize: 16,
    fontWeight: "700",
    color: "#0a826cff",
    textAlign: "center",
    marginTop: 10,
  },

  sectionHeader: { gap: 4 },
  sectionTitle: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "800",
  },
  sectionCaption: {
    color: "#8a93a3",
    fontSize: 13,
  },
  playerCard: {
    padding: 14,
    borderWidth: 1,
    borderColor: "#262a33",
    backgroundColor: "#11151b",
    borderRadius: 14,
    gap: 10,
  },
  playerHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#2e323b",
  },
  avatarEmpty: {
    backgroundColor: "#1c1f26",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarEmptyText: {
    color: "#6b7280",
    fontSize: 10,
    fontWeight: "700",
  },
  input: {
    backgroundColor: "#181a1f",
    borderRadius: 10,
    borderColor: "#262a33",
    borderWidth: 1,
    padding: 12,
    color: "#ffffff",
  },
  photoRow: {
    flexDirection: "row",
    gap: 10,
  },
  photoBtn: {
    flex: 1,
    backgroundColor: "#0a826cff",
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  photoBtnText: {
    color: "#fff",
    fontWeight: "800",
  },
});