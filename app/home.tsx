import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Home() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  // 🔹 Ambil data user dari AsyncStorage saat pertama kali masuk Home
  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedUser = await AsyncStorage.getItem("user");
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.error(error);
      }
    };
    loadUser();
  }, []);

  // Logout
  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem("user");
      Alert.alert("Logout berhasil");
      router.replace("/login"); // kembali ke halaman login
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Silahkan Melakukan Presensi!!!</Text>

      {user && (
        <View style={styles.userInfo}>
          <Text style={styles.label}>👤 Nama Lengkap:</Text>
          <Text style={styles.value}>{user.fullName}</Text>

          <Text style={styles.label}>📧 Email:</Text>
          <Text style={styles.value}>{user.email}</Text>

          <Text style={styles.label}>📱 Nomor HP:</Text>
          <Text style={styles.value}>{user.phone}</Text>

          <Text style={styles.label}>🏠 Alamat:</Text>
          <Text style={styles.value}>{user.address}</Text>

          <Text style={styles.label}>🎂 Tanggal Lahir:</Text>
          <Text style={styles.value}>
            {new Date(user.date).toLocaleDateString()}
          </Text>
        </View>
      )}

      <TouchableOpacity activeOpacity={0.8} style={{ width:'100%' }} onPress={handleLogout}>
        <LinearGradient
                    colors={["#f6a4d9", "#8b72f7"]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.gradientButton}
                  >
                    <Text style={styles.buttonText}>Logout</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#6a52c7",
    marginBottom: 20,
  },
  userInfo: {
    marginBottom: 30,
    alignItems: "flex-start",
    width: "100%",
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#444",
  },
  value: {
    fontSize: 16,
    marginBottom: 10,
    color: "#666",
  },
  logoutButton: {
    backgroundColor: "#6a52c7",
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 25,
  },
  logoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  gradientButton: {
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 18,
  },
});
