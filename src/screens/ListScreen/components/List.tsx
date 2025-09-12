import React, { useCallback } from "react";
import { FlatList, StyleSheet, View, Text, ListRenderItem } from "react-native";
import ListItem from "./ListItem";

import { useProducts } from "../../../hooks/useProducts";
import ListItemSkeleton from "./skeletons/ListItemSkeleton";
import { FilterOptions } from "../../../types/ui";
import { DomainProduct } from "../../../types/domain";

interface ListProps {
  filters?: FilterOptions;
}

export default function List({ filters }: ListProps) {
  const { products, loading, error } = useProducts(filters);

  // Memoized callbacks for better FlatList performance
  const renderItem: ListRenderItem<DomainProduct> = useCallback(
    ({ item }) => <ListItem product={item} />,
    []
  );

  const keyExtractor = useCallback(
    (item: DomainProduct, index: number) =>
      item.id?.toString() || `product-${index}`,
    []
  );

  const ItemSeparatorComponent = useCallback(
    () => <View style={styles.separator} />,
    []
  );

  return (
    <View style={styles.container}>
      {loading ? (
        <ListItemSkeleton />
      ) : error ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Error: {error}</Text>
        </View>
      ) : products.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>No products found</Text>
        </View>
      ) : (
        <FlatList
          data={products}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          ItemSeparatorComponent={ItemSeparatorComponent}
          showsVerticalScrollIndicator={false}
          style={styles.flatList}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  flatList: {
    flex: 1,
  },
  separator: {
    height: 10,
  },
  errorContainer: {
    padding: 20,
    alignItems: "center",
  },
  errorText: {
    fontSize: 16,
    color: "#e74c3c",
    textAlign: "center",
  },
  emptyContainer: {
    padding: 40,
    alignItems: "center",
  },
  emptyText: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
  },
});
