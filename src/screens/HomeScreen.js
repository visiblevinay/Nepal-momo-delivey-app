import React from "react";
import { View, Text, FlatList, StyleSheet } from "react-native";
import ProductCard from "../components/ProductCard";

const MENU_ITEMS = [
  { id: "1", name: "Veg Steam Momo", price: 90 },
  { id: "2", name: "Paneer Steam Momo", price: 110 },
  { id: "3", name: "Chicken Steam Momo", price: 110 },
  { id: "4", name: "Mutton Steam Momo", price: 135 },
  { id: "5", name: "Veg Fry Momo", price: 90 },
  { id: "6", name: "Paneer Fry Momo", price: 110 },
  { id: "7", name: "Chicken Fry Momo", price: 110 },
  { id: "8", name: "Mutton Fry Momo", price: 135 },
  { id: "9", name: "Veg Chowmein", price: 100 },
  { id: "10", name: "Chicken BBQ", price: 100 },
  { id: "11", name: "Butter Chicken", price: 150 },
];

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Nepal Momo House</Text>
      <FlatList
        data={MENU_ITEMS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <ProductCard product={item} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 16, textAlign: "center" },
});
