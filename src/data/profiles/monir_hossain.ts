import { CustomerProfile, TreeScenarioNode } from './types';

export const monir_hossain: CustomerProfile = {
  id: "monir-076",
  name: "Monir Hossain",
  phone: "01700445566",
  initials: "MH",
  color: "bg-slate-600",
  orderHistory: [
    { id: "ORD-076", status: "Inquiry", date: "2024-04-27", items: ["Smart Door Lock"], total: "৳১২০০০" }
  ],
  issueType: "Sales",
  mood: "polite",
  tailMessage: "ডোর লক টা কি মেটাল ডোর এ লাগানো যাবে?",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই আপনাদের যে ফিঙ্গারপ্রিন্ট ডোর লক আছে সেটা কি আমাদের মেটাল ডোর এ সেট হবে?",
      "ডোরের পুরুত্ব প্রায় ৩ ইঞ্চি।" ,
      "আপনারা কি ঢাকাতে ইন্সটলেশন ফ্রী দেন?",
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। ৩ ইঞ্চি ডোর এর জন্য আমাদের কাছে লং স্ক্রু আছে, সেট হবে।", label: "লং স্ক্রু সেটআপ", next: getStep2() },
      { text: "ঢাকার মধ্যে ইন্সটলেশন ফ্রী পাবেন আমাদের টেকনিক্যাল টিম হোম ভিজিট করবে।", label: "ফ্রি হোম ইন্সটলেশন", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "দারুন! ইন্সটলেশন টা কি আজ সম্ভব? কাল আমি বাইরে যাবো।" ,
      "ব্যাটারি কি সাথে দেয়া হয় নাকি আলাদা কিনতে হবে?",
      "ওয়ারেন্টি কত দিন ভাই?",
      "ডিটেইলস টা বলেন।"
    ],
    replies: [
      { text: "আজ বিকেলের মধ্যে টিম পাঠিয়ে দিচ্ছি। ৪টি ডুরা সেল ব্যাটারি ফ্রী পাবেন।", label: "আজ বিকেল ও ব্যাটারি", next: getStep3() },
      { text: "এটার ১ বছরের রিপ্লেসমেন্ট এবং ২ বছরের সার্ভিস ওয়ারেন্টি আছে।", label: "৩ বছরের ওয়ারেন্টি সেট", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "খুব ভালো সার্ভিস।" ,
      "আমি কার্ডে পেমেন্ট করতে চাই, পস মেশিন কি রাইডার সাথে আনবে?",
      "ধন্যবাদ ভাই।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি আমাদের ইন্সটলেশন টিমের কাছে পস মেশিন থাকবে। পেমেন্ট করা যাবে। ধন্যবাদ।", label: "পস মেশিন কনফার্ম", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ওকে ভাই। টিম পাঠিয়ে দেন।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
