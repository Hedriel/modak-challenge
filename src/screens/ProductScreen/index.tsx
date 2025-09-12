import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  ScrollView,
  Pressable,
} from "react-native";
import { useRoute, RouteProp } from "@react-navigation/native";
import { RootStackParamList } from "../../types/navigation";

type ProductScreenRouteProp = RouteProp<RootStackParamList, "ProductScreen">;

export default function ProductScreen() {
  const route = useRoute<ProductScreenRouteProp>();
  const { product } = route.params;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Image
          style={styles.image}
          source={{
            uri:
              product.images?.[0] ||
              product.thumbnail ||
              "https://via.placeholder.com/300",
          }}
          resizeMode="contain"
        />
        <View style={styles.details}>
          <Text style={styles.title}>{product.title || "Unknown Product"}</Text>
          <View style={styles.statusContainer}>
            <Text style={styles.price}>${product.price || 0}</Text>
            <Text style={styles.status}>
              {product.availabilityStatus || "Unknown Status"}
            </Text>
          </View>
          <Text style={styles.description}>
            {product.description || "No description available"}
          </Text>
          <Text style={styles.category}>
            Category: {product.category || "Uncategorized"}
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f2f7f6",
  },
  content: {
    padding: 16,
  },
  image: {
    width: "100%",
    height: 300,
    borderRadius: 12,
    backgroundColor: "#fff",
    marginBottom: 16,
  },
  details: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
  statusContainer: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
  },
  price: {
    fontSize: 20,
    color: "#006a61",
    fontWeight: "600",
    marginBottom: 16,
  },
  status: {
    fontSize: 12,
    color: "#666",
    fontStyle: "italic",
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 16,
    color: "#333",
  },
  category: {
    fontSize: 14,
    color: "#666",
    fontStyle: "italic",
  },
});
