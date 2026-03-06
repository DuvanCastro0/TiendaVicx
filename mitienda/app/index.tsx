import React, { useCallback, useRef, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

// ✅ Alias @/ apunta a la raíz del proyecto — configurado en tsconfig.json
import CartSheet, { CartSheetRef } from "@/components/CartSheet";
import ProductCard from "@/components/ProductCard";
import ProductDetailSheet, {
  ProductDetailSheetRef,
} from "@/components/ProductDetailSheet";
import { PRODUCTS, Product } from "@/constants/products";

export default function Index() {
  // ✅ Estado del carrito vive aquí (componente raíz)
  const [cart, setCart] = useState<Product[]>([]);

  // ✅ Una ref por cada sheet
  const detailSheetRef = useRef<ProductDetailSheetRef>(null);
  const cartSheetRef = useRef<CartSheetRef>(null);

  const handleOpenDetail = useCallback((product: Product) => {
    detailSheetRef.current?.open(product);
  }, []);

  const handleAddToCart = useCallback((product: Product) => {
    setCart((prev) => [...prev, product]);
  }, []);

  const handleRemoveFromCart = useCallback((id: number) => {
    setCart((prev) => prev.filter((p) => p.id !== id));
  }, []);

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Bienvenido 👋</Text>
          <Text style={styles.title}>Mi Tienda</Text>
        </View>

        {/* Botón carrito con badge */}
        <TouchableOpacity
          style={styles.cartButton}
          onPress={() => cartSheetRef.current?.open()}
        >
          <Text style={styles.cartEmoji}>🛒</Text>
          {cart.length > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{cart.length}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Lista de productos */}
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Productos destacados</Text>
        {PRODUCTS.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onPress={handleOpenDetail}
            onAddToCart={handleAddToCart}
          />
        ))}
      </ScrollView>

      {/* Sheet 1 — detalle del producto */}
      <ProductDetailSheet ref={detailSheetRef} onAddToCart={handleAddToCart} />

      {/* Sheet 2 — carrito */}
      <CartSheet
        ref={cartSheetRef}
        cart={cart}
        onRemove={handleRemoveFromCart}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#0F0F1A",
    paddingHorizontal: 20,
    paddingTop: 60,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  greeting: {
    color: "#6C63FF",
    fontSize: 13,
    fontWeight: "600",
    letterSpacing: 1,
  },
  title: {
    color: "#fff",
    fontSize: 28,
    fontWeight: "800",
  },
  cartButton: {
    backgroundColor: "#1A1A2E",
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#6C63FF33",
  },
  cartEmoji: { fontSize: 22 },
  badge: {
    position: "absolute",
    top: -4,
    right: -4,
    backgroundColor: "#FF4444",
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: "center",
    alignItems: "center",
  },
  badgeText: { color: "#fff", fontSize: 10, fontWeight: "800" },
  sectionTitle: {
    color: "#888",
    fontSize: 13,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 16,
  },
});
