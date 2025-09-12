import React, { useRef, useMemo, useEffect, useCallback } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ActivityIndicator,
} from "react-native";
import {
  BottomSheetModal,
  BottomSheetModalProvider,
  BottomSheetScrollView,
  BottomSheetView,
} from "@gorhom/bottom-sheet";

import { useCategories } from "../../../hooks/useCategories";
import { DomainCategory } from "../../../types/domain";
import { SortOption, FilterOptions } from "../../../types/ui";
import { UI_CONFIG } from "../../../constants";

interface FilterBottomSheetProps {
  /** Controls the visibility of the bottom sheet */
  isOpen: boolean;
  /** Callback fired when the sheet is closed */
  onClose: () => void;
  /** Callback fired when filters are applied */
  onApplyFilters: (filters: FilterOptions) => void;
  /** Callback fired when clear button is pressed */
  onClearAll?: () => void;
  /** Initial filter values */
  initialFilters?: FilterOptions;
}

/**
 * FilterBottomSheet - A modal bottom sheet for filtering and sorting products
 *
 * Features:
 * - Category selection
 * - Sort options (price, rating)
 * - Scrollable content
 * - Backdrop overlay
 * - Smooth animations
 */
export default function FilterBottomSheet({
  isOpen,
  onClose,
  onApplyFilters,
  onClearAll,
  initialFilters = {},
}: FilterBottomSheetProps) {
  // State management
  const [selectedCategory, setSelectedCategory] =
    React.useState<DomainCategory | null>(null);
  const [selectedSort, setSelectedSort] = React.useState<SortOption>("none");

  // Hooks
  const { categories, loading, error } = useCategories();
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);

  // Memoized values
  const snapPoints = useMemo(() => [...UI_CONFIG.BOTTOM_SHEET.SNAP_POINTS], []);

  const sortOptions = useMemo(
    () => [
      { value: "none" as const, label: "No sorting" },
      { value: "price-asc" as const, label: "Price: Low to High" },
      { value: "price-desc" as const, label: "Price: High to Low" },
      { value: "rating-asc" as const, label: "Rating: Low to High" },
      { value: "rating-desc" as const, label: "Rating: High to Low" },
    ],
    []
  );

  // Effects
  useEffect(() => {
    if (isOpen) {
      // Small delay for smooth animation
      const timer = setTimeout(() => {
        bottomSheetModalRef.current?.present();
      }, UI_CONFIG.BOTTOM_SHEET.ANIMATION_DELAY);
      return () => clearTimeout(timer);
    } else {
      bottomSheetModalRef.current?.dismiss();
    }
  }, [isOpen]);

  // Handlers
  const handleApplyFilters = useCallback(() => {
    const filters: FilterOptions = {
      // Preserve search when applying category filters
      ...initialFilters,
      categories: selectedCategory ? [selectedCategory.slug] : undefined,
      sort: selectedSort !== "none" ? selectedSort : undefined,
    };

    onApplyFilters(filters);
    onClose();
  }, [initialFilters, selectedCategory, selectedSort, onApplyFilters, onClose]);

  const handleClear = useCallback(() => {
    setSelectedCategory(null);
    setSelectedSort("none");
    onClearAll?.();
    onClose();
  }, [onClearAll, onClose]);

  const handleCategorySelect = useCallback((category: DomainCategory) => {
    setSelectedCategory((prev) => {
      // If the same category is clicked, deselect it
      if (prev && prev.slug === category.slug) {
        return null;
      }
      // Otherwise, select the new category
      return category;
    });
  }, []);

  return (
    <BottomSheetModalProvider>
      <BottomSheetModal
        ref={bottomSheetModalRef}
        snapPoints={snapPoints}
        enablePanDownToClose={true}
        backgroundStyle={styles.bottomSheetBackground}
        handleIndicatorStyle={styles.bottomSheetIndicator}
        style={styles.bottomSheet}
        onDismiss={onClose}
        enableDynamicSizing={false}
        animateOnMount={true}
        detached={false}
        bottomInset={0}
        backdropComponent={({ style }) => (
          <View style={[style, styles.backdrop]} />
        )}
      >
        <View style={styles.bottomSheetContainer}>
          <BottomSheetScrollView
            style={styles.bottomSheetContent}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
          >
            <Text style={styles.modalTitle}>Filters</Text>

            {/* Categories section */}
            <Text style={styles.sectionTitle}>Categories</Text>
            {loading ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#006a61" />
                <Text style={styles.loadingText}>Loading categories...</Text>
              </View>
            ) : error ? (
              <View style={styles.errorContainer}>
                <Text style={styles.errorText}>Error: {error}</Text>
              </View>
            ) : (
              <View style={styles.categoriesList}>
                {categories.map((item) => {
                  const isSelected = selectedCategory?.slug === item.slug;
                  return (
                    <Pressable
                      key={item.slug}
                      style={[
                        styles.categoryItem,
                        isSelected && styles.selectedCategoryItem,
                      ]}
                      onPress={() => handleCategorySelect(item)}
                    >
                      <Text
                        style={[
                          styles.categoryText,
                          isSelected && styles.selectedCategoryText,
                        ]}
                      >
                        {item?.displayName}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            )}

            {/* Sorting section */}
            <Text style={styles.sectionTitle}>Sort by</Text>
            <View style={styles.sortList}>
              {sortOptions.map((item) => (
                <Pressable
                  key={item.value}
                  style={[
                    styles.sortItem,
                    selectedSort === item.value && styles.selectedSortItem,
                  ]}
                  onPress={() => setSelectedSort(item.value)}
                >
                  <Text
                    style={[
                      styles.sortText,
                      selectedSort === item.value && styles.selectedSortText,
                    ]}
                  >
                    {item.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </BottomSheetScrollView>

          {/* Fixed actions at the bottom */}
          <View style={styles.fixedActions}>
            <Pressable style={styles.clearButton} onPress={handleClear}>
              <Text style={styles.clearButtonText}>Clear</Text>
            </Pressable>

            <Pressable style={styles.applyButton} onPress={handleApplyFilters}>
              <Text style={styles.applyButtonText}>Apply</Text>
            </Pressable>
          </View>
        </View>
      </BottomSheetModal>
    </BottomSheetModalProvider>
  );
}

const styles = StyleSheet.create({
  bottomSheet: {
    zIndex: 1000,
    elevation: 1000,
  },
  backdrop: {
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    flex: 1,
  },
  bottomSheetBackground: {
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: -4,
    },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  bottomSheetIndicator: {
    backgroundColor: "#d1d5db",
    width: 40,
    height: 4,
    borderRadius: 2,
  },
  bottomSheetContainer: {
    flex: 1,
  },
  bottomSheetContent: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 100, // Space for fixed actions
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
    color: "#333",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
    marginTop: 16,
    color: "#333",
  },
  loadingContainer: {
    alignItems: "center",
    paddingVertical: 40,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: "#666",
  },
  errorContainer: {
    alignItems: "center",
    paddingVertical: 20,
  },
  errorText: {
    fontSize: 16,
    color: "#e74c3c",
    textAlign: "center",
  },
  categoriesList: {
    marginBottom: 10,
    flexGrow: 0,
  },
  sortList: {
    marginBottom: 20,
    flexGrow: 0,
  },
  categoryItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: "#f8f9fa",
    borderWidth: 1,
    borderColor: "#e9ecef",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  selectedCategoryItem: {
    backgroundColor: "#006a61",
    borderColor: "#006a61",
  },
  categoryText: {
    fontSize: 16,
    color: "#333",
    textTransform: "capitalize",
  },
  selectedCategoryText: {
    color: "#fff",
    fontWeight: "600",
  },
  sortItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: "#f8f9fa",
    borderWidth: 1,
    borderColor: "#e9ecef",
  },
  selectedSortItem: {
    backgroundColor: "#006a61",
    borderColor: "#006a61",
  },
  sortText: {
    fontSize: 16,
    color: "#333",
  },
  selectedSortText: {
    color: "#fff",
    fontWeight: "600",
  },
  fixedActions: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 24,
    paddingTop: 16,
    paddingBottom: 34, // Space for safe area
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#e9ecef",
    gap: 12,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
  clearButton: {
    flex: 1,
    backgroundColor: "#6c757d",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  clearButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
  applyButton: {
    flex: 1,
    backgroundColor: "#006a61",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: "center",
  },
  applyButtonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});
