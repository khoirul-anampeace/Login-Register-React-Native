import AsyncStorage from "@react-native-async-storage/async-storage";
import DateTimePicker, { DateTimePickerEvent } from "@react-native-community/datetimepicker";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { Eye, EyeOff } from "lucide-react-native";
import React, { useState } from "react";

import {
  Alert,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { KeyboardAwareScrollView } from "react-native-keyboard-aware-scroll-view";

export default function Register() {
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [password, setPassword] = useState("");
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const router = useRouter();

  // Validasi email
  const validateEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // Validasi password
  const validatePassword = (password: string) =>
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/.test(password);


    console.info(password);

  // Validasi phone
  const validatePhone = (phone: string) => /^[0-9]{9,}$/.test(phone);

  const handleRegister = async () => {
  if (!fullName || !username || !email || !password || !phone || !address || !date) {
    Alert.alert("Error", "Semua field wajib diisi");
    return;
  }
  if (!validateEmail(email)) {
    Alert.alert("Error", "Format email tidak valid");
    return;
  }
  if (!validatePassword(password)) {
    Alert.alert(
      "Error",
      "Password minimal 8 karakter, mengandung huruf besar, huruf kecil, angka, dan simbol"
    );
    return;
  }
  if (!validatePhone(phone)) {
    Alert.alert("Error", "Nomor telepon harus berupa angka dan minimal 9 digit");
    return;
  }

  // Buat object user
  const userData = {
    fullName,
    username,
    email,
    password,
    phone,
    address,
    date: date.toISOString(),
  };

  try {
    await AsyncStorage.setItem("user", JSON.stringify(userData));
    Alert.alert("Registrasi berhasil"); 
    router.push("/login");
  } catch (error) {
    Alert.alert("Error", "Gagal menyimpan data");
    console.error(error);
  }
};

  const onChangeDate = (event: DateTimePickerEvent, selectedDate?: Date) => {
    setShowDatePicker(Platform.OS === "ios");
    if (selectedDate) {
      setDate(selectedDate);
    }
  };

  return (
    <KeyboardAwareScrollView
      style={{ flex: 1, backgroundColor: "#fff" }}
      contentContainerStyle={styles.container}
      enableOnAndroid={true}
      extraScrollHeight={20}
      keyboardShouldPersistTaps="handled"
    >
      {/* Title */}
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Create Your Account</Text>
        <Text style={styles.subtitle}>
          We're here to help you reach the peaks of learning.{" "}
          <Text style={{ fontWeight: "bold" }}>Are you ready?</Text>
        </Text>
      </View>

      {/* Full Name */}
      <TextInput
        placeholder="Enter full name"
        style={styles.input}
        value={fullName}
        onChangeText={setFullName}
        placeholderTextColor="#bbb"
      />

      {/* Username */}
      <TextInput
        placeholder="Enter username"
        style={styles.input}
        value={username}
        onChangeText={setUsername}
        placeholderTextColor="#bbb"
      />

      {/* Email */}
      <TextInput
        placeholder="Enter email"
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        placeholderTextColor="#bbb"
      />

      {/* Date Picker */}
      <TouchableOpacity
        onPress={() => Platform.OS !== "web" && setShowDatePicker(true)}
        style={[styles.input, { justifyContent: "center" }]}
        activeOpacity={0.8}
      >
        {Platform.OS === "web" ? (
          <input
            type="date"
            onChange={(e) => setDate(new Date(e.target.value))}
            style={{
              border: "none",
              backgroundColor: "transparent",
              fontSize: 16,
              color: date ? "#333" : "#bbb",
              width: "100%",
            }}
          />
        ) : (
          <Text style={{ color: date ? "#333" : "#bbb" }}>
            {date ? date.toLocaleDateString() : "Select date of birth"}
          </Text>
        )}
      </TouchableOpacity>
      {showDatePicker && Platform.OS !== "web" && (
        <DateTimePicker
          value={date || new Date()}
          mode="date"
          display={Platform.OS === "ios" ? "spinner" : "default"}
          onChange={onChangeDate}
          maximumDate={new Date()}
        />
      )}

      {/* Password */}
      <View style={styles.passwordContainer}>
        <TextInput
          placeholder="Enter password"
          style={[styles.input, { flex: 1, marginBottom: 0, borderRightWidth: 0 }]}
          value={password}
          onChangeText={setPassword}
          secureTextEntry={!passwordVisible}
          placeholderTextColor="#bbb"
        />
        <TouchableOpacity
          onPress={() => setPasswordVisible(!passwordVisible)}
          style={styles.eyeButton}
        >
          {passwordVisible ? (
            <EyeOff size={22} color="#666" />
          ) : (
            <Eye size={22} color="#666" />
          )}
        </TouchableOpacity>
      </View>

      {/* Phone */}
      <TextInput
        placeholder="Enter phone number"
        keyboardType="phone-pad"
        style={styles.input}
        value={phone}
        onChangeText={setPhone}
        placeholderTextColor="#bbb"
      />

      {/* Address */}
      <TextInput
        placeholder="Enter address"
        style={[styles.input, { height: 80, textAlignVertical: "top" }]}
        value={address}
        onChangeText={setAddress}
        multiline
        placeholderTextColor="#bbb"
      />

      {/* Button */}
      <TouchableOpacity onPress={handleRegister} activeOpacity={0.8} style={{ marginTop: 20 }}>
        <LinearGradient
          colors={["#f6a4d9", "#8b72f7"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradientButton}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </LinearGradient>
      </TouchableOpacity>

      {/* Footer */}
      <View style={styles.footerContainer}>
        <Text>Already have an account? </Text>
        <TouchableOpacity onPress={() => router.push("/login")}>
          <Text style={styles.loginLink}>Log In</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAwareScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#fff",
    padding: 20,
    paddingTop: 60,
  },
  titleContainer: {
    marginBottom: 25,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#000",
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    marginTop: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 14,
    fontSize: 16,
    backgroundColor: "#f9f9f9",
    color: "#333",
    marginBottom: 15,
  },
  passwordContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    marginBottom: 15,
    backgroundColor: "#f9f9f9",
  },
  eyeButton: {
    paddingHorizontal: 12,
    justifyContent: "center",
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
  footerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 40,
  },
  loginLink: {
    color: "#6a52c7",
    fontWeight: "600",
  },
});