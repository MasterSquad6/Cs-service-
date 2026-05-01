import { CustomerProfile, TreeScenarioNode } from './types';

export const sonia_akter_v2: CustomerProfile = {
  id: "sonia-154",
  name: "Sonia Akter",
  phone: "01911335577",
  initials: "SA",
  color: "bg-pink-600",
  orderHistory: [
    { id: "ORD-154", status: "Delivered", date: "2024-04-26", items: ["Ladies Handbag Red"], total: "৳১৮৫০" }
  ],
  issueType: "Wrong Product",
  mood: "frustrated",
  tailMessage: "ব্যাগটা ছবিতে ছিল মেরুন, রিয়েল এ তো টকটকে লাল!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। আপু ব্যাগ টা হাতে পেলাম আজ সকালে।" ,
      "আমি মেরুন কালার অর্ডার দিয়েছিলাম কিন্তু এটা তো ব্রাইট রেড।" ,
      "আমার ড্রেসের সাথে তো একদমই যাচ্ছে না।" ,
      "আপনারা কি মেরুন টা পাঠিয়ে বদলে দিতে পারবেন কাল সকালে?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। আপু লাইটিং এর কারণে ছবির সাথে ১৯-২০ হতে পারে।", label: "লাইটিং গ্লোস ব্যাগ সরি", next: getStep2() },
      { text: "জি আপু আমাদের কাছে মেরুন পিস টা স্টকে আছে, বদলে দিচ্ছি কাল সকালে।", label: "মেরুন ব্যাগ এক্সচেঞ্জ কনফার্ম", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "মেরুন কালার টার একটা রিয়েল ছবি দিবেন মেসেঞ্জারে?" ,
      "ডেলিভারি চার্জ কি আবার দিতে হবে?",
      "আপনার অফিসের ঠিকানা টা কি বনানীতে?" ,
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "জি ইনবক্সে রিয়েল পিক দিচ্ছি। এক্সচেঞ্জ এর জন্য ঢাকার মধ্যে চার্জ ফ্রি।", label: "রিয়েল পিক ও ফ্রি শিপিং ব্যাগ", next: getStep3() },
      { text: "অফিস বনানীতেই, আপনি কাল দুপুর ২টার পরে আসতে পারেন।", label: "বনানী অফিস ব্যাগ ড্রপ", next: getStep3() }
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
      { text: "জ্বি আপু ছবি পাঠিয়েছি। দেখে জানান। ধন্যবাদ।", label: "ছবি চেক ও বিদায় ব্যাগ", next: getStep4() }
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
