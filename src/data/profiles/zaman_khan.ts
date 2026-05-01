import { CustomerProfile, TreeScenarioNode } from './types';

export const zaman_khan: CustomerProfile = {
  id: "zaman-150",
  name: "Zaman Khan",
  phone: "01722884400",
  initials: "ZK",
  color: "bg-gray-800",
  orderHistory: [
    { id: "ORD-150", status: "Delivered", date: "2024-04-26", items: ["Formal Shirt Blue"], total: "৳১২৫০" }
  ],
  issueType: "Wrong Product",
  mood: "neutral",
  tailMessage: "শার্টের কালার টা ছবিতে ছিল লাইট ব্লু, রিয়েল এ তো ডার্ক ব্লু!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই শার্ট টা হাতে পেলাম আজ দুপুরে।" ,
      "কালার টা ছবির সাথে মিলছে না জাস্ট। নেভ ব্লু বললে আমি নিতাম না।" ,
      "ছবিতে তো স্কাই ব্লু মনে হচ্ছিল। এটা কি আপনারা বদলে দিবেন?" ,
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। ভাই লাইটিং এর কারণে ছবির সাথে ১৯-২০ হতে পারে।", label: "লাইটিং গ্লোস এক্সকিউজ", next: getStep2() },
      { text: "জি ভাই আমাদের কাছে স্কাই ব্লু একটি পিস আছে, বদলে দিচ্ছি কাল।", label: "স্কাই ব্লু এক্সচেঞ্জ কনফার্ম", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "স্কাই ব্লু টার একটা রিয়েল ছবি দিবেন মেসেঞ্জারে?" ,
      "ডেলিভারি চার্জ কি আবার দিতে হবে?",
      "আপনার অফিসের ঠিকানা টা কি বনানীতে?" ,
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "জি ইনবক্সে রিয়েল পিক দিচ্ছি। এক্সচেঞ্জ এর জন্য ঢাকার মধ্যে চার্জ ফ্রি।", label: "রিয়েল পিক ও ফ্রি শিপিং শার্ট", next: getStep3() },
      { text: "অফিস বনানীতেই, আপনি কাল দুপুর ২টার পরে আসতে পারেন।", label: "বনানী অফিস শার্ট পিক", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা ছবি দেখি আগে। পছন্দ হলে কাল বিকেলে আসবো বদলে নিতে।" ,
      "ধন্যবাদ ভাই।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জ্বি ভাই ছবি পাঠিয়েছি। দেখে জানান। ধন্যবাদ।", label: "ছবি চেক ও বিদায় শার্ট", next: getStep4() }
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
