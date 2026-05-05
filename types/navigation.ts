export type RootStackParamList = {
  '(tabs)': undefined;
  'product/[id]': { id: string };
  'search': { query?: string };
  'cart': undefined;
  'checkout': undefined;
  '+not-found': undefined;
};

export type TabParamList = {
  index: undefined;
  search: undefined;
  cart: undefined;
  profile: undefined;
};
