
export interface MenuItem {
  name: string;
  price: string;
}

export interface MenuColumn {
  [key: string]: MenuItem[];
}

export interface MenuData {
  header: {
    brand: string;
    tagline: string;
    title: string;
  };
  left_column: MenuColumn;
  right_column: MenuColumn;
  footer: {
    callout: string;
    address: string;
    phone: string;
  };
}
