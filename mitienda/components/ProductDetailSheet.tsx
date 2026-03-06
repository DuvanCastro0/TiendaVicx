import { Product } from "@/constants/products";
import BottomSheet, { BottomSheetView } from "@gorhom/bottom-sheet";
import React, {
    forwardRef,
    useCallback,
    useImperativeHandle,
    useRef,
    useState,
} from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

// ✅ Tipo exportado para que index.tsx sepa qué métodos tiene
export type ProductDetailSheetRef = {
  open: (product: Product) => void;
  close: () => void;
};

type Props = {
  onAddToCart: (product: Product) => void;
};

// ✅ forwardRef — permite que el padre pase una ref a este componente
const ProductDetailSheet = forwardRef<ProductDetailSheetRef, Props>(
  ({ onAddToCart }, ref) => {
    const bottomSheetRef = useRef<BottomSheet>(null);
    const [product, setProduct] = useState<Product | null>(null);

    // ✅ useImperativeHandle — expone open() y close() al padre
    useImperativeHandle(ref, () => ({
      open: (p: Product) => {
        setProduct(p);
        bottomSheetRef.current?.expand();
      },
      close: () => bottomSheetRef.current?.close(),
    }));

    const handleAddToCart = useCallback(() => {
      if (product) {
        onAddToCart(product);
        bottomSheetRef.current?.close();
      }
    }, [product, onAddToCart]);

    return (
      <BottomSheet
        ref={bottomSheetRef}
        index={-1}
        snapPoints={["60%"]}
        enablePanDownToClose
        handleIndicatorStyle={styles.handle}
        backgroundStyle={styles.background}
      >
        <BottomSheetView style={styles.content}>
          {product && (
            <>
              <Text style={styles.emoji}>{product.emoji}</Text>
              <Text style={styles.category}>{product.category}</Text>
              <Text style={styles.name}>{product.name}</Text>
              <Text style={styles.price}>${product.price}</Text>
              <Text style={styles.description}>{product.description}</Text>

              <View style={styles.divider} />

              <TouchableOpacity style={styles.button} onPress={handleAddToCart}>
                <Text style={styles.buttonText}>Agregar al carrito 🛒</Text>
              </TouchableOpacity>
            </>
          )}
        </BottomSheetView>
      </BottomSheet>
    );
  },
);

export default ProductDetailSheet;

const styles = StyleSheet.create({
  background: { backgroundColor: "#1A1A2E" },
  handle: { backgroundColor: "#6C63FF" },
  content: { flex: 1, alignItems: "center", padding: 24 },
  emoji: { fontSize: 72, marginBottom: 12 },
  category: {
    color: "#6C63FF",
    fontSize: 12,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 2,
    marginBottom: 8,
  },
  name: {
    color: "#fff",
    fontSize: 26,
    fontWeight: "800",
    marginBottom: 6,
    textAlign: "center",
  },
  price: {
    color: "#6C63FF",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 16,
  },
  description: {
    color: "#888",
    fontSize: 15,
    textAlign: "center",
    lineHeight: 24,
    paddingHorizontal: 8,
  },
  divider: {
    height: 1,
    backgroundColor: "#ffffff11",
    width: "100%",
    marginVertical: 24,
  },
  button: {
    backgroundColor: "#6C63FF",
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: 16,
    width: "100%",
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
