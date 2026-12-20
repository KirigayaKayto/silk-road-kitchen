// PreOrder and OrderItem from the class diagram in docs/uml/.

// One menu item in some quantity.
export type OrderItem = {
  menuItemId: string;
  quantity: number;
};

// A pre-order belongs to exactly one booking (composition): it is stored
// inside its Booking and has no life of its own. It has one or more items.
export type PreOrder = {
  items: OrderItem[];
};
