import React, { useState, useCallback } from "react";
import { View, StyleSheet } from "react-native";

import FilterBar from "./components/FilterBar";
import FilterBottomSheet from "./components/FilterBottomSheet";
import List from "./components/List";
import { FilterOptions } from "../../types/ui";

export default function ListScreen() {
  const [filters, setFilters] = useState<FilterOptions>({});
  const [isFilterSheetOpen, setIsFilterSheetOpen] = useState(false);
  const [clearInput, setClearInput] = useState(false);

  const handleFiltersChange = useCallback((newFilters: FilterOptions) => {
    setFilters(newFilters);
  }, []);

  const handleOpenFilters = useCallback(() => {
    setIsFilterSheetOpen(true);
  }, []);

  const handleCloseFilters = useCallback(() => {
    setIsFilterSheetOpen(false);
  }, []);

  const handleApplyFilters = useCallback((newFilters: FilterOptions) => {
    setFilters(newFilters);
  }, []);

  const handleClearAll = useCallback(() => {
    setFilters({});
    setClearInput(true);
    // Reset the clear input flag after a short delay
    setTimeout(() => setClearInput(false), 100);
  }, []);

  return (
    <View style={styles.container}>
      <FilterBar
        onFiltersChange={handleFiltersChange}
        onOpenFilters={handleOpenFilters}
        clearInput={clearInput}
        currentFilters={filters}
      />
      <List filters={filters} />
      <FilterBottomSheet
        isOpen={isFilterSheetOpen}
        onClose={handleCloseFilters}
        onApplyFilters={handleApplyFilters}
        onClearAll={handleClearAll}
        initialFilters={filters}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingInline: 16,
    backgroundColor: "#f2f7f6",
  },
});
