import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function ProductCard({ product }) {
  return (
    <View style={styles.card}>
      <View>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>₹ {product.price}</Text>
      </View>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Add</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    marginBottom: 8,
    borderRadius: 10,
    backgroundColor: "#f9f9f9",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  name: { fontSize: 16, fontWeight: "600" },
  price: { fontSize: 14, color: "#555" },
  button: {
    backgroundColor: "#FF4D4D",
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 20,
  },
  buttonText: { color: "#fff", fontWeight: "bold" },
});
