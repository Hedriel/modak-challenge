import { View, StyleSheet } from "react-native";
import React from "react";
import { Skeleton } from "react-native-skeletons";

export default function ListItemSkeleton() {
  return (
    <View style={styles.skeletonsContainer}>
      <View style={styles.container}>
        <Skeleton width={60} height={60} borderRadius={10} />
        <View style={styles.info}>
          <Skeleton width={180} height={16} borderRadius={10} />
          <Skeleton width={80} height={14} borderRadius={10} />
        </View>
      </View>
      <View style={styles.container}>
        <Skeleton width={60} height={60} borderRadius={10} />
        <View style={styles.info}>
          <Skeleton width={180} height={16} borderRadius={10} />
          <Skeleton width={80} height={14} borderRadius={10} />
        </View>
      </View>
      <View style={styles.container}>
        <Skeleton width={60} height={60} borderRadius={10} />
        <View style={styles.info}>
          <Skeleton width={180} height={16} borderRadius={10} />
          <Skeleton width={80} height={14} borderRadius={10} />
        </View>
      </View>
      <View style={styles.container}>
        <Skeleton width={60} height={60} borderRadius={10} />
        <View style={styles.info}>
          <Skeleton width={180} height={16} borderRadius={10} />
          <Skeleton width={80} height={14} borderRadius={10} />
        </View>
      </View>
      <View style={styles.container}>
        <Skeleton width={60} height={60} borderRadius={10} />
        <View style={styles.info}>
          <Skeleton width={180} height={16} borderRadius={10} />
          <Skeleton width={80} height={14} borderRadius={10} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  skeletonsContainer: {
    gap: 12,
  },
  container: {
    flexDirection: "row",
    gap: 12,
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 16,
  },
  info: {
    gap: 8,
  },
});
