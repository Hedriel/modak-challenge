# Modak Challenge - Product Catalog App

A mobile application built with React Native and TypeScript that implements a product catalog with clean architecture, intelligent search, and advanced filtering capabilities.

## 🎯 Requirements Fulfilled

### ✅ Mandatory Requirements

- **React Native CLI + TypeScript**: Implemented with complete static typing
- **Categories fetch**: From `https://dummyjson.com/products/categories`
- **No authentication**: Direct access to main screen
- **Home screen**: Product list as main screen
- **Data fetching and mapping**: Implemented with mappers and clean architecture
- **Clean architecture**: Clear separation between layers (UI, Domain, API)
- **Error handling**: Loading states and robust error management

### ✅ Additional Features

- **Intelligent search**: API search when no category, local filter with category
- **Category filters**: Single selection with security validation
- **Sorting**: By price and rating (ascending/descending)
- **Navigation**: Stack navigation with product details
- **UI states**: Loading, error, empty states with skeletons

## 🏗️ Clean Architecture Implementation

### Implemented Layers

```
src/
├── types/                    # 📝 Type Definitions
│   ├── api/                  # Raw API response types
│   ├── domain/               # Business domain models
│   ├── ui/                   # UI-specific types
│   └── navigation.ts         # Navigation parameter types
│
├── services/                 # 🔧 Services Layer
│   ├── api.ts               # Raw API calls
│   ├── domainService.ts     # Business logic orchestration
│   └── domainFilters.ts     # Domain filtering logic
│
├── mappers/                  # 🔄 Data Transformation
│   ├── productMapper.ts     # API → Domain product mapping
│   └── categoryMapper.ts    # API → Domain category mapping
│
├── hooks/                    # 🎣 Custom Hooks
│   ├── useProducts.ts       # Product state management
│   └── useCategories.ts     # Category state management
│
└── screens/                  # 🖥️ UI Layer
    ├── ListScreen/
    │   ├── components/
    │   │   ├── FilterBar.tsx        # Search input & filter button
    │   │   ├── FilterBottomSheet.tsx # Category & sort filters
    │   │   ├── List.tsx            # Product list with FlatList
    │   │   ├── ListItem.tsx        # Individual product card
    │   │   └── skeletons/          # Loading state components
    │   └── index.tsx
    └── ProductScreen/
        └── index.tsx               # Product detail view
```

### Applied Principles

#### 1. **Separation of Concerns**

- **API Layer**: Only handles HTTP calls and response types
- **Domain Layer**: Business models and application logic
- **UI Layer**: Components and interface state

#### 2. **Data Mappers**

```typescript
// API Response → Domain Model
export const mapProductsToDomain = (
  apiProducts: ApiProduct[]
): DomainProduct[] => {
  return apiProducts.map(mapProductToDomain);
};
```

#### 3. **Dependency Inversion**

- UI depends on abstractions (hooks)
- Services implement business logic
- Mappers transform data between layers

## 🔍 Intelligent Search Logic

### Implemented Behavior

| Scenario                                | API Call                             | Local Filter       | Result                        |
| --------------------------------------- | ------------------------------------ | ------------------ | ----------------------------- |
| No category + search "phone"            | `GET /products/search?q=phone`       | ❌ Not applied     | API search results            |
| Category "electronics" + search "phone" | `GET /products/category/electronics` | ✅ Filter by title | Only electronics with "phone" |
| No category + no search                 | `GET /products`                      | ❌ Not applied     | All products                  |
| Category "electronics" + no search      | `GET /products/category/electronics` | ❌ Not applied     | All electronics               |

### Technical Implementation

```typescript
// useProducts.ts - Main logic
useEffect(() => {
  const selectedCategories = filters?.categories;
  const searchQuery = filters?.search?.trim();

  if (selectedCategories && selectedCategories.length > 0) {
    // Selected category → Category API
    fetchProductsByCategoryAsync(selectedCategories[0]);
  } else if (searchQuery) {
    // No category + search → Search API
    fetchProductsBySearchAsync(searchQuery);
  } else {
    // No filters → All products
    loadProducts();
  }
}, [filters?.categories, filters?.search /* ... */]);
```

## 🛠️ Technology Stack

### Core

- **React Native CLI** - Native framework
- **TypeScript** - Static typing
- **React Navigation** - Stack navigation

### Networking & State

- **Axios** - HTTP client with timeout and configuration
- **Custom Hooks** - Local state with React hooks

### UI & Animations

- **@gorhom/bottom-sheet** - Native and performant bottom sheet
- **React Native Reanimated** - Smooth animations
- **React Native Gesture Handler** - Native gestures

### Development

- **ESLint + Prettier** - Code quality and formatting
- **TypeScript strict mode** - Maximum type safety

## 📱 Detailed Features

### 🔍 Search

- **API Search**: Global search when no category selected
- **Local Filter**: Filter by title when category selected
- **Instant Search**: No debounce for local search (better UX)
- **Query Encoding**: Safe URLs with `encodeURIComponent`

### 🏷️ Filters

- **Categories**: Single selection (radio button behavior)
- **Validation**: Double validation API + local by `product.category`
- **Visual Feedback**: Green color for selected category
- **Reset**: Clear button that resets all filters

### 📊 Sorting

- **Price**: Ascending and descending
- **Rating**: Ascending and descending
- **Combinable**: Works with search and category filters

### 🎨 UI/UX

- **Loading States**: Specific skeletons for each component
- **Error States**: Contextual error messages
- **Empty States**: Feedback when no results
- **Defensive Rendering**: Crash prevention with `null/undefined` data

## 🔧 Installation and Setup

### Prerequisites

- Node.js 16+
- React Native CLI
- Android Studio / Xcode
- Git

### Quick Start

```bash
# 1. Clone repository
git clone <repository-url>
cd modak-challenge

# 2. Install dependencies
npm install

# 3. iOS setup (iOS only)
cd ios && pod install && cd ..

# 4. Run application
npm run android  # For Android
npm run ios      # For iOS
```

### Available Scripts

```bash
npm start          # Metro bundler
npm run android    # Build and run Android
npm run ios        # Build and run iOS
npm run lint       # ESLint check
npm run type-check # TypeScript check
```

## 🧪 Code Quality

### Type Safety

- **100% TypeScript**: All files typed
- **Strict Mode**: Strict TypeScript configuration
- **Interface Segregation**: Specific types for each layer

### Error Handling

- **Try-Catch**: In all API calls
- **Error Boundaries**: Crash prevention
- **Fallback Values**: Default values to prevent `undefined`
- **Defensive Programming**: Optional chaining and nullish coalescing

### Performance

- **useMemo**: For expensive calculations and filtered lists
- **useCallback**: To prevent unnecessary re-renders
- **FlatList**: For large lists with virtualization
- **Image Optimization**: Lazy loading of images

## 📊 Data Structure

### Domain Models

```typescript
// Simplified domain model
interface DomainProduct {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  thumbnail: string;
  images: string[];
  availabilityStatus: string;
}

interface DomainCategory {
  slug: string;
  name: string;
  url: string;
  displayName?: string;
}
```

### Filter System

```typescript
interface FilterOptions {
  search?: string;
  categories?: string[];
  sort?: SortOption;
}

type SortOption =
  | "price-asc"
  | "price-desc"
  | "rating-asc"
  | "rating-desc"
  | "none";
```

## 🎯 Technical Decisions

### Why Clean Architecture?

- **Scalability**: Easy to add new features
- **Testability**: Each layer is independently testable
- **Maintainability**: Clear separation of responsibilities
- **Reusability**: Reusable mappers and services

### Why Hybrid Search?

- **Performance**: API search for global searches
- **UX**: Instant local filter with categories
- **Flexibility**: Better experience based on context

### Why Strict TypeScript?

- **Error Prevention**: Catch errors at compile time
- **Developer Experience**: Better IntelliSense and refactoring
- **Documentation**: Types serve as documentation

## 🚀 Next Steps

### Potential Improvements

- **Testing**: Unit tests with Jest and React Native Testing Library
- **Caching**: Implement API response caching
- **Offline Support**: Offline functionality with AsyncStorage
- **Animations**: Micro-animations for better UX
- **Accessibility**: Complete screen reader support

### Scalability

- **State Management**: Redux Toolkit for complex global state
- **API Layer**: Implement React Query for caching and synchronization
- **Navigation**: Deep linking and navigation state persistence

## 📈 Quality Metrics

- **TypeScript Coverage**: 100%
- **Component Reusability**: High (modular components)
- **Performance**: Optimized with memoization
- **Error Handling**: Robust with fallbacks
- **Code Organization**: Clean Architecture implemented

## 🤝 Contact

Developed as part of the technical challenge for **Modak**.

### Technical Highlights

- ✅ Clean Architecture correctly implemented
- ✅ TypeScript with strict typing
- ✅ Intelligent search (API + local)
- ✅ Robust error handling
- ✅ Optimized UI/UX with loading states
- ✅ Data mapping between layers
- ✅ Performance optimizations

---

**"Code is like humor. When you have to explain it, it's bad."** - Cory House

_This project demonstrates solid mobile development principles with React Native and clean architecture._
