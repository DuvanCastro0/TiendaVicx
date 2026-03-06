import { Product } from "@/constants/products";
import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import React, { forwardRef, useImperativeHandle, useRef } from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

export type CartSheetRef = {
  open: () => void;
  close: () => void;
};

type Props = {
  cart: Product[];
  onRemove: (id: number) => void;
};

const CartSheet = forwardRef<CartSheetRef, Props>(({ cart, onRemove }, ref) => {
  const bottomSheetRef = useRef<BottomSheet>(null);

  useImperativeHandle(ref, () => ({
    open: () => bottomSheetRef.current?.expand(),
    close: () => bottomSheetRef.current?.close(),
  }));

  // ✅ reduce suma todos los precios del carrito
  const total = cart.reduce((sum, p) => sum + p.price, 0);

  return (
    <BottomSheet
      ref={bottomSheetRef}
      index={-1}
      snapPoints={["70%"]}
      enablePanDownToClose
      handleIndicatorStyle={styles.handle}
      backgroundStyle={styles.background}
    >
      <BottomSheetView style={styles.content}>
        <Text style={styles.title}>Tu Carrito 🛒</Text>
        <Text style={styles.subtitle}>{cart.length} productos</Text>

        <ScrollView style={styles.list} showsVerticalScrollIndicator={false}>
          {cart.length === 0 ? (
            <Text style={styles.empty}>El carrito está vacío 😅</Text>
          ) : (
            cart.map((item, index) => (
              <View key={index} style={styles.cartItem}>
                <Text style={styles.itemEmoji}>{item.emoji}</Text>
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemPrice}>${item.price}</Text>
                </View>
                <TouchableOpacity
                  style={styles.removeBtn}
                  onPress={() => onRemove(item.id)}
                >
                  <Text style={styles.removeText}>✕</Text>
                </TouchableOpacity>
              </View>
            ))
          )}
        </ScrollView>

        {cart.length > 0 && (
          <View style={styles.footer}>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalPrice}>${total}</Text>
            </View>
            <TouchableOpacity style={styles.checkoutBtn}>
              <Text style={styles.checkoutText}>Comprar ahora ✨</Text>
            </TouchableOpacity>
          </View>
        )}
      </BottomSheetView>
    </BottomSheet>
  );
});

export default CartSheet;

const styles = StyleSheet.create({
  background: { backgroundColor: "#1A1A2E" },
  handle: { backgroundColor: "#6C63FF" },
  content: { flex: 1, padding: 24 },
  title: { color: "#fff", fontSize: 24, fontWeight: "800", marginBottom: 4 },
  subtitle: { color: "#888", fontSize: 14, marginBottom: 20 },
  list: { flex: 1 },
  empty: { color: "#555", textAlign: "center", marginTop: 40, fontSize: 16 },
  cartItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#0F0F1A",
    borderRadius: 16,
    padding: 12,
    marginBottom: 10,
  },
  itemEmoji: { fontSize: 32, marginRight: 12 },
  itemInfo: { flex: 1 },
  itemName: { color: "#fff", fontSize: 15, fontWeight: "600" },
  itemPrice: { color: "#6C63FF", fontSize: 13, marginTop: 2 },
  removeBtn: {
    backgroundColor: "#FF4444",
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },
  removeText: { color: "#fff", fontSize: 12, fontWeight: "700" },
  footer: { paddingTop: 16, borderTopWidth: 1, borderTopColor: "#ffffff11" },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  totalLabel: { color: "#888", fontSize: 16 },
  totalPrice: { color: "#fff", fontSize: 22, fontWeight: "800" },
  checkoutBtn: {
    backgroundColor: "#6C63FF",
    padding: 18,
    borderRadius: 16,
    alignItems: "center",
  },
  checkoutText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
