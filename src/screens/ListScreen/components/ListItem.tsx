import { View, Text, StyleSheet, Image, Pressable } from "react-native";
import React from "react";
import { DomainProduct } from "../../../types/domain";
import { useNavigation } from "@react-navigation/native";
import Chevron from "../../../assets/chevron";

export default function ListItem({ product }: { product: DomainProduct }) {
  const navigation = useNavigation();
  return (
    <Pressable
      onPress={() => navigation.navigate("ProductScreen", { product })}
    >
      <View style={styles.container}>
        <Image
          style={styles.thumbnail}
          source={{
            uri:
              product.images?.[0] ||
              product.thumbnail ||
              "https://via.placeholder.com/150",
          }}
          resizeMode="contain"
        />
        <View style={styles.textContainer}>
          <Text style={styles.title}>{product.title || "Unknown Product"}</Text>
          <Text style={styles.price}>${product.price || 0}</Text>
        </View>

        <View style={styles.chevronContainer}>
          <Chevron />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 16,
  },
  thumbnail: {
    width: 60,
    height: 60,
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
    marginRight: 12,
  },
  title: {
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 4,
  },
  price: {
    fontSize: 12,
    color: "#555",
  },
  chevronContainer: {
    justifyContent: "center",
    alignItems: "center",
  },
});
