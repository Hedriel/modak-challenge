import React, { useState, useEffect, useCallback } from "react";
import { View, TextInput, StyleSheet, TouchableOpacity } from "react-native";

import Filter from "../../../assets/filter";
import { FilterOptions } from "../../../types/ui";

interface FilterBarProps {
  /** Callback fired when search filters change */
  onFiltersChange: (filters: FilterOptions) => void;
  /** Callback fired when filter button is pressed */
  onOpenFilters: () => void;
  /** External control to clear the input */
  clearInput?: boolean;
  /** Current filters to preserve when updating search */
  currentFilters?: FilterOptions;
}

/**
 * FilterBar - Search input with instant local filtering and filter button
 *
 * Features:
 * - Instant local search (no debounce needed)
 * - Filter button to open bottom sheet
 */
export default function FilterBar({
  onFiltersChange,
  onOpenFilters,
  clearInput = false,
  currentFilters = {},
}: FilterBarProps) {
  const [text, onChangeText] = useState("");

  // Handle instant search - no debounce needed for local filtering
  const handleSearchChange = useCallback(
    (searchText: string) => {
      const filters: FilterOptions = {
        // Preserve all current filters (categories, sort, etc.)
        ...currentFilters,
        search: searchText.trim() || undefined,
      };
      onFiltersChange(filters);
    },
    [onFiltersChange, currentFilters]
  );

  // Handle external clear input
  useEffect(() => {
    if (clearInput) {
      onChangeText("");
      // Also clear the search filter
      onFiltersChange({});
    }
  }, [clearInput, onFiltersChange]);

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        onChangeText={(newText) => {
          onChangeText(newText);
          // Instant search - no debounce needed for local filtering
          handleSearchChange(newText);
        }}
        value={text}
        placeholder="Search products..."
        enterKeyHint="search"
        onSubmitEditing={() => {}} // No special action needed on submit
        returnKeyType="search"
      />
      <TouchableOpacity style={styles.button} onPress={onOpenFilters}>
        <Filter />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingVertical: 15,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#fff",
    backgroundColor: "#fff",
    borderRadius: 16,
    paddingLeft: 10,
  },
  button: {
    justifyContent: "center",
    alignItems: "center",
    borderColor: "#006a61",
    borderWidth: 1,
    borderRadius: 16,
    padding: 10,
  },
});
