export interface MessageConvention {
  id: string;
  category: string;
  description: string;
  templates: string[];
}

export const MESSAGE_CONVENTIONS: MessageConvention[] = [
  {
    id: "cat-1",
    category: "Delivery Support",
    description: "Profiles dealing with delayed shipments and transit tracking.",
    templates: ["Late Delivery", "Delivery", "Shipping"]
  },
  {
    id: "cat-2",
    category: "Refund & Returns",
    description: "Profiles requesting money back or returning items.",
    templates: ["Refund", "Return"]
  },
  {
    id: "cat-3",
    category: "Damaged Goods Handling",
    description: "Profiles reporting broken or defective products upon arrival.",
    templates: ["Damaged", "Damage"]
  },
  {
    id: "cat-4",
    category: "Exchange - Wrong Product",
    description: "Profiles who received items different from what they ordered.",
    templates: ["Wrong Product", "Exchange"]
  },
  {
    id: "cat-5",
    category: "Stock Out Alternatives",
    description: "Profiles interested in items that are currently unavailable.",
    templates: ["Stock Out", "Availability"]
  },
  {
    id: "cat-6",
    category: "Sales & New Orders",
    description: "Direct sales interactions and order placements.",
    templates: ["Sales", "New Order"]
  },
  {
    id: "cat-7",
    category: "Technical Support",
    description: "Technical issues with the website, app, or digital services.",
    templates: ["Technical", "Technical Issues", "App Issue"]
  },
  {
    id: "cat-8",
    category: "Payment Problems",
    description: "Verification of payments or failed transaction support.",
    templates: ["Payment", "Payment Failed", "Transaction"]
  },
  {
    id: "cat-9",
    category: "General Inquiries",
    description: "Miscellaneous questions about the business or services.",
    templates: ["General", "Inquiry"]
  },
  {
    id: "cat-10",
    category: "Pre-Sales Inquiries",
    description: "Questions about products before making a purchase.",
    templates: ["Sales Inquiry", "Pre-Sales"]
  },
  {
    id: "cat-11",
    category: "Order Logistics",
    description: "Address updates, partial orders, and shipment changes.",
    templates: ["Partial Order", "Address Update", "Logistics"]
  },
  {
    id: "cat-12",
    category: "Customer Feedback",
    description: "Reviews, suggestions, and post-purchase quality feedback.",
    templates: ["Feedback", "Review"]
  },
  {
    id: "cat-13",
    category: "Gift Cards & Rewards",
    description: "Support for vouchers, gift cards, and loyalty points.",
    templates: ["Gift Card", "Rewards", "Voucher"]
  },
  {
    id: "cat-14",
    category: "Promotions & Offers",
    description: "Queries about active discounts and promotional campaigns.",
    templates: ["Promotion", "Offers", "Discount"]
  },
  {
    id: "cat-15",
    category: "Subscription Support",
    description: "Management of monthly recurring orders or memberships.",
    templates: ["Subscription", "Membership"]
  },
  {
    id: "cat-16",
    category: "Bulk & Corporate",
    description: "Wholesale requests and large quantity orders.",
    templates: ["Bulk", "Corporate", "Bulk Orders"]
  }
];
