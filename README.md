# Modak Challenge - Product Catalog App

A React Native TypeScript application implementing a product catalog with clean architecture, intelligent search, and advanced filtering capabilities.

## 🚀 Quick Start

### Prerequisites

- Node.js 16+
- React Native CLI
- Android Studio / Xcode

### Installation & Run

```bash
# Clone and install
git clone <repository-url>
cd modak-challenge
npm install

# iOS setup (iOS only)
cd ios && pod install && cd ..

# Run the app
npm run android  # For Android
npm run ios      # For iOS
```

## 📱 Application Features

- **Product Catalog**: Browse products with search and filtering
- **Intelligent Search**: API search when no category, local filter with categories
- **Category Filters**: Single-selection filtering by product categories
- **Sorting**: Price and rating (ascending/descending)
- **Product Details**: Navigate to detailed product view
- **Loading States**: Skeleton screens and error handling

## 🏗️ Project Structure

```
src/
├── types/                    # TypeScript type definitions
│   ├── api/                  # Raw API response types
│   ├── domain/               # Business domain models
│   └── ui/                   # UI-specific types
├── services/                 # Business logic layer
│   ├── api.ts               # HTTP client and raw API calls
│   ├── domainService.ts     # Domain orchestration
│   └── domainFilters.ts     # Filtering and sorting logic
├── mappers/                  # Data transformation layer
│   ├── productMapper.ts     # API → Domain mapping
│   └── categoryMapper.ts    # Category transformation
├── hooks/                    # Custom React hooks
│   ├── useProducts.ts       # Product state management
│   └── useCategories.ts     # Category state management
└── screens/                  # UI components
    ├── ListScreen/          # Main product list
    └── ProductScreen/       # Product details
```

## 🛠️ Technical Implementation

### Architecture Patterns

- **Clean Architecture**: Clear separation between UI, Domain, and API layers
- **Domain-Driven Design**: Business logic encapsulated in domain services
- **Data Mappers**: Transform API responses to domain models
- **Custom Hooks**: Encapsulate state management and business logic

### Search Logic

| Scenario             | API Call                        | Local Filter       | Result                            |
| -------------------- | ------------------------------- | ------------------ | --------------------------------- |
| No category + search | `GET /products/search?q=query`  | ❌                 | API search results                |
| Category + search    | `GET /products/category/{slug}` | ✅ Filter by title | Category products matching search |
| No filters           | `GET /products`                 | ❌                 | All products                      |
| Category only        | `GET /products/category/{slug}` | ❌                 | All category products             |

### Technology Stack

- **React Native CLI** with TypeScript
- **React Navigation** for stack navigation
- **Axios** for HTTP requests
- **@gorhom/bottom-sheet** for filter UI
- **React Native Reanimated** for animations

### Code Quality Practices

- **100% TypeScript** with strict mode
- **Error Boundaries** and defensive programming
- **Performance Optimization** with `useMemo` and `useCallback`
- **Consistent Code Style** with ESLint and Prettier
- **Type Safety** with comprehensive interfaces

## 📊 Key Features Demonstrated

✅ **Requirements Fulfilled**

- Fetch categories from API endpoint
- Clean architecture with data mapping
- Error handling and loading states
- TypeScript implementation
- No authentication required

✅ **Advanced Implementations**

- Hybrid search strategy (API + local)
- Performance optimizations
- Robust error handling
- Defensive rendering
- Modular component architecture

---

**Built for Modak Technical Challenge**

_Demonstrates enterprise-level React Native development with clean architecture principles._
