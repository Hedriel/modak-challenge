import { DomainProduct } from "./domain";

export type RootStackParamList = {
  ListScreen: undefined;
  ProductScreen: { product: DomainProduct };
};

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
