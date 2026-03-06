import { Product } from "@/constants/products";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

type Props = {
  product: Product;
  onPress: (product: Product) => void;
  onAddToCart: (product: Product) => void;
};

// ✅ Componente reutilizable — solo recibe props
// no sabe nada de sheets ni del estado del carrito
export default function ProductCard({ product, onPress, onAddToCart }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(product)}>
      <Text style={styles.emoji}>{product.emoji}</Text>

      <View style={styles.info}>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>${product.price}</Text>
      </View>

      {/* stopPropagation evita que al tocar "+" también se abra el sheet */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={(e) => {
          e.stopPropagation();
          onAddToCart(product);
        }}
      >
        <Text style={styles.addText}>+</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1A1A2E",
    borderRadius: 20,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#6C63FF22",
  },
  emoji: { fontSize: 40, marginRight: 16 },
  info: { flex: 1 },
  category: {
    color: "#6C63FF",
    fontSize: 11,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 4,
  },
  name: { color: "#fff", fontSize: 16, fontWeight: "700", marginBottom: 4 },
  price: { color: "#888", fontSize: 14 },
  addButton: {
    backgroundColor: "#6C63FF",
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  addText: { color: "#fff", fontSize: 22, fontWeight: "300", lineHeight: 26 },
});
