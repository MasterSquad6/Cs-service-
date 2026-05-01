
export interface Order {
  id: string;
  status: string;
  date: string;
  items: string[];
  total: string;
}

export interface TreeReply {
  text: string;
  label?: string; // Short version for button
  next?: TreeScenarioNode;
}

export interface TreeScenarioNode {
  customer: string | string[];
  replies: TreeReply[];
}

export interface CustomerProfile {
  id: string;
  name: string;
  phone: string;
  initials: string;
  color: string;
  orderHistory: Order[];
  issueType: 'Late Delivery' | 'Refund' | 'Wrong Product' | 'Damaged' | 'Stock Out' | 'Sales' | 'Technical' | 'Payment' | 'General' | 'Sales Inquiry' | 'Partial Order' | 'Technical Issues' | 'Feedback' | 'Gift Card' | 'Address Update' | 'Promotion' | 'Subscription' | 'Damage';
  mood: 'angry' | 'neutral' | 'polite' | 'happy' | 'worried' | 'frustrated' | 'stressed' | 'curious' | 'annoyed' | 'upset';
  tree: TreeScenarioNode;
  tailMessage: string;
  orderFacts?: {
    status: string;
    daysSinceOrder: number;
    amountPaid: number;
    productName: string;
    id: string;
  };
}
