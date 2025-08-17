import React, { useRef, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { auth } from "../firebase/config";
import { FirebaseRecaptchaVerifierModal } from "expo-firebase-recaptcha";
import { signInWithPhoneNumber } from "firebase/auth";

export default function LoginScreen({ navigation }) {
  const recaptchaVerifier = useRef(null);
  const [phone, setPhone] = useState("");        // 10-digit (India)
  const [otp, setOtp] = useState("");
  const [confirmation, setConfirmation] = useState(null);
  const [loading, setLoading] = useState(false);

  const sendOtp = async () => {
    const clean = phone.replace(/\D/g, "");
    if (clean.length !== 10) {
      Alert.alert("Invalid", "Please enter a valid 10-digit mobile number.");
      return;
    }
    try {
      setLoading(true);
      const conf = await signInWithPhoneNumber(
        auth,
        `+91${clean}`,
        recaptchaVerifier.current
      );
      setConfirmation(conf);
      Alert.alert("OTP sent", `OTP sent to +91 ${clean}`);
    } catch (e) {
      console.log(e);
      Alert.alert("Error", e?.message ?? "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async () => {
    if (!confirmation || otp.length < 4) {
      Alert.alert("Enter OTP", "Please enter the 6-digit code.");
      return;
    }
    try {
      setLoading(true);
      await confirmation.confirm(otp);
      // Success => onAuthStateChanged trigger होगा, RootNavigator Home पर ले जाएगा
    } catch (e) {
      console.log(e);
      Alert.alert("Invalid OTP", "Please check the code and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      {/* Recaptcha for Expo */}
      <FirebaseRecaptchaVerifierModal
        ref={recaptchaVerifier}
        firebaseConfig={auth.app.options}
        attemptInvisibleVerification
      />

      <Text style={styles.title}>Welcome to QuickBite</Text>
      <Text style={styles.subtitle}>Login with your mobile number</Text>

      {!confirmation ? (
        <>
          <TextInput
            style={styles.input}
            placeholder="Enter 10-digit mobile number"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
            maxLength={10}
          />
          <TouchableOpacity style={styles.primaryBtn} onPress={sendOtp} disabled={loading}>
            <Text style={styles.btnText}>{loading ? "Sending..." : "Send OTP"}</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => navigation.navigate("Register")}>
            <Text style={styles.link}>Use email? Go to Register</Text>
          </TouchableOpacity>
          {/* Google button later add karenge */}
        </>
      ) : (
        <>
          <TextInput
            style={styles.input}
            placeholder="Enter OTP"
            keyboardType="number-pad"
            value={otp}
            onChangeText={setOtp}
            maxLength={6}
          />
          <TouchableOpacity style={styles.primaryBtn} onPress={verifyOtp} disabled={loading}>
            <Text style={styles.btnText}>{loading ? "Verifying..." : "Verify & Continue"}</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => setConfirmation(null)}>
            <Text style={styles.link}>Change number</Text>
          </TouchableOpacity>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, justifyContent: "center", backgroundColor: "#fff" },
  title: { fontSize: 28, fontWeight: "800", textAlign: "center", marginBottom: 6 },
  subtitle: { fontSize: 14, color: "#666", textAlign: "center", marginBottom: 24 },
  input: {
    borderWidth: 1, borderColor: "#e5e5e5", borderRadius: 12,
    padding: 14, marginBottom: 14,
  },
  primaryBtn: {
    backgroundColor: "#ff4d4d", padding: 14, borderRadius: 12, alignItems: "center",
    marginBottom: 12,
  },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  link: { color: "#007bff", textAlign: "center", marginTop: 8 },
});
