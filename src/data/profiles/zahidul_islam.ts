import { CustomerProfile, TreeScenarioNode } from './types';

export const zahidul_islam: CustomerProfile = {
  id: "zahid-050",
  name: "Zahidul Islam",
  phone: "01222333444",
  initials: "ZI",
  color: "bg-cyan-700",
  orderHistory: [
    { id: "ORD-050", status: "Delivered", date: "2024-04-26", items: ["LED TV 43 Inch"], total: "৳৩৫০০০" }
  ],
  issueType: "Technical",
  mood: "neutral",
  tailMessage: "টিভির রিমোট টা কাজ করছে না ভাই।",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। আমি কাল যে টিভি টা নিলাম সবকিছু ঠিক আছে।",
      "কিন্তু টিভির রিমোট টা কাজ করছে না ভালোভাবে।",
      "ব্যাটারি ও নতুন দিয়েছি তবুও বাটন রেসপন্স করছে না।" ,
      "রিমোট কি রিপ্লেস করে দিবেন?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম ভাই। রিমোটের সেন্সর টা কি ব্লিংক করছে?", label: "সেন্সর চেক", next: getStep2() },
      { text: "রিমোটের পেয়ারিং একবার রিসেট করে ট্রাই করবেন কি?", label: "পেয়ারিং রিসেট", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "জি সেন্সর লাইট জ্বলে না।" ,
      "আমি সব ট্রাই করেছি ভাই। হচ্ছে না।" ,
      "কাল কি আপনি রাইডার দিয়ে অন্য একটা রিমোট পাঠাবেন?",
      "টিভি তো হাতে ছাড়া অপারেট করা যাচ্ছে না।"
    ],
    replies: [
      { text: "ঠিক আছে ভাই, ওয়ারেন্টির অধীনে আমরা কালই একটি নতুন রিমোট পাঠিয়ে দিচ্ছি", label: "নতুন রিমোট পাঠান", next: getStep3() },
      { text: "আপনি কি চাইলে কাস্টমার কেয়ার এ গিয়ে নিজে নিতে পারবেন আজই?", label: "কাস্টমার কেয়ার কালেকশন", next: getStep3() }
    ]
  };
};

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "কাস্টমার কেয়ার অনেক দূরে হবে আমার বাসা থেকে।" ,
      "কাল রাইডার দিয়ে পাঠায়েন।" ,
      "রাইডার আসার আগে কল দিতে বইলেন।" ,
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "জি ভাই, রাইডার অবশ্যই আসার আগে কল দিবে। ধন্যবাদ।", label: "রাইডার কল আশ্বাস", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ওকে ভাই।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
