import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  Image,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  Modal,
} from "react-native";
import { router } from "expo-router";

export default function Home() {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar />
      <View style={styles.center}>
        <Image source={require("./spy.jpg")} style={styles.illu} />

        <Text style={styles.title}>SPY</Text>
        <Text style={styles.subtitle}>Party Game for 3+ Players</Text>

        {/* NEW GAME */}
        <TouchableOpacity
          style={[styles.btn, styles.primary]}
          activeOpacity={0.7} // 🔹 button fade animation
          onPress={() => setModalVisible(true)}
        >
          <Text style={styles.btnText}>NEW GAME</Text>
        </TouchableOpacity>

        {/* LOG IN */}
        <TouchableOpacity
          style={styles.btn}
          activeOpacity={0.7} // 🔹 button fade animation
          onPress={() => router.push("/login")}
        >
          <Text style={styles.btnText}>LOG IN</Text>
        </TouchableOpacity>

        {/* HOW TO PLAY */}
        <TouchableOpacity
          style={styles.btn}
          activeOpacity={0.7} // 🔹 button fade animation
          onPress={() => router.push("/howtoplay")}
        >
          <Text style={styles.btnText}>HOW TO PLAY</Text>
        </TouchableOpacity>
      </View>

      {/* MODAL WITH FADE */}
      <Modal
        transparent
        animationType="fade" // 🔹 modal fade-in / fade-out
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalText}>
              Are you sure you want to start a new game?
            </Text>

            <TouchableOpacity
              style={[styles.btn, styles.primary]}
              activeOpacity={0.7}
              onPress={() => {
                setModalVisible(false);
                router.push("/setup");
              }}
            >
              <Text style={styles.btnText}>YES</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.btn}
              activeOpacity={0.7}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.btnText}>CANCEL</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#121212" },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  illu: { width: 260, height: 200, resizeMode: "contain", marginBottom: 8 },
  title: {
    fontSize: 56,
    fontWeight: "900",
    letterSpacing: 2,
    color: "#26423dff",
    marginTop: 6,
  },
  subtitle: {
    marginTop: 4,
    fontSize: 18,
    color: "#EDEDED",
    opacity: 0.9,
    marginBottom: 22,
    textAlign: "center",
  },
  btn: {
    width: "86%",
    paddingVertical: 16,
    borderRadius: 22,
    backgroundColor: "#2B2B2B",
    alignItems: "center",
    marginTop: 12,
  },
  primary: { backgroundColor: "#26423dff" },
  btnText: {
    color: "white",
    fontWeight: "800",
    letterSpacing: 1,
    fontSize: 18,
  },

  /* MODAL STYLES */
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    width: "85%",
    backgroundColor: "#1E1E1E",
    borderRadius: 22,
    padding: 20,
    alignItems: "center",
  },
  modalText: {
    color: "#EDEDED",
    fontSize: 18,
    textAlign: "center",
    marginBottom: 16,
  },
});
