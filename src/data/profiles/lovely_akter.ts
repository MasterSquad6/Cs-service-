import { CustomerProfile, TreeScenarioNode } from './types';

export const lovely_akter: CustomerProfile = {
  id: "lovely-160",
  name: "Lovely Akter",
  phone: "01911440022",
  initials: "LA",
  color: "bg-pink-600",
  orderHistory: [
    { id: "ORD-160", status: "Delivered", date: "2024-04-26", items: ["Cotton Scarf Pack"], total: "৳৮৫০" }
  ],
  issueType: "Wrong Product",
  mood: "neutral",
  tailMessage: "স্কার্ফ টার কালার টা ছবিতে ছিল সি গ্রিন, রিয়েল এ তো ডার্ক ব্লু!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। আপু স্কার্ফ টা হাতে পেলাম আজ দুপুরে।" ,
      "আমি সি গ্রিন চেয়েছিলাম কিন্তু এটা তো কালচে নীল মনে হচ্ছে।" ,
      "আমার ড্রেসের সাথে তো একদমই যাচ্ছে না।" ,
      "আপনারা কি সি গ্রিন টা পাঠিয়ে বদলে দিতে পারবেন কাল সকালে?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। আপু লাইটিং এর কারণে ছবির সাথে ১৯-২০ হতে পারে।", label: "লাইটিং গ্লোস স্কার্ফ সরি", next: getStep2() },
      { text: "জি আপু আমাদের কাছে সি গ্রিন টা স্টকে আছে, বদলে দিচ্ছি কাল সকালে।", label: "সি গ্রিন স্কার্ফ এক্সচেঞ্জ কনফার্ম", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "সি গ্রিন স্কার্ফ টার একটা রিয়েল ছবি দিবেন মেসেঞ্জারে?" ,
      "ডেলিভারি চার্জ কি আবার দিতে হবে?",
      "আপনার অফিসের ঠিকানা টা কি বনানীতে?" ,
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "জি ইনবক্সে রিয়েল পিক দিচ্ছি। এক্সচেঞ্জ এর জন্য ঢাকার মধ্যে চার্জ ফ্রি।", label: "রিয়েল পিক ও ফ্রি শিপিং স্কার্ফ", next: getStep3() },
      { text: "অফিস বনানীতেই, আপনি কাল দুপুর ২টার পরে আসতে পারেন।", label: "বনানী অফিস স্কার্ফ ড্রপ", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা ছবি দেখি আগে। পছন্দ হলে কাল সকালে আসবো বদলে নিতে।" ,
      "ধন্যবাদ ভাই।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জ্বি আপু ছবি পাঠিয়েছি। দেখে জানান। ধন্যবাদ।", label: "ছবি চেক ও বিদায় স্কার্ফ", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ওকে।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
