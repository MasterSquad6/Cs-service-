import { CustomerProfile, TreeScenarioNode } from './types';

export const jahangir_alam: CustomerProfile = {
  id: "jahangir-065",
  name: "Jahangir Alam",
  phone: "01688112233",
  initials: "JA",
  color: "bg-slate-700",
  orderHistory: [
    { id: "ORD-065", status: "Delivered", date: "2024-04-26", items: ["Electric Drill Machine"], total: "৳৩২০০" }
  ],
  issueType: "Technical",
  mood: "neutral",
  tailMessage: "ড্রিল মেশিন টা ঠিকমতো ঘুরছে না ভাই।",
  tree: {
    customer: [
      "ভাই আমি আপনাদের থেকে ড্রিল মেশিন টা নিলাম।",
      "সুইচ টিপ দিলে শব্দ হয় কিন্তু ড্রিল বিট ঘুরছে না।" ,
      "ভিতরে মনে হয় মটর জ্যাম হয়ে আছে।" ,
      "আমি কি এটা খুলে দেখবো?"
    ],
    replies: [
      { text: "ভাই একদম খুলবেন না, ওয়ারেন্টি ক্যান্সেল হয়ে যাবে। আমরা লোক পাঠাচ্ছি", label: "ওয়ারেন্টি সতর্কতা", next: getStep2() },
      { text: "আপনি কি ড্রিল বিট টা ঠিকমতো লক করেছেন? একবার চেক করুন", label: "লক চেক উপদেশ", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "লক তো ঠিকমতোই করছি ভাই। আগে অনেক ড্রিল ইউজ করছি।" ,
      "মেশিনটা কি বদলে দিবেন নাকি ঠিক করে দিবেন?" ,
      "আমার কাল একটা কাজ আছে দেয়ালে তাক লাগানোর।" ,
      "খুব জরুরি ছিল ভাই।"
    ],
    replies: [
      { text: "কাল সকালে আমাদের টেকনিশিয়ান গিয়ে আপনার এটা রিপ্লেস করে দিয়ে আসবে", label: "কাল সকালে রিপ্লেসমেন্ট", next: getStep3() },
      { text: "আপনি চাইলে আমাদের মতিঝিল পয়েন্ট থেকে এখনই বদলে নিতে পারেন।", label: "মতিঝিল এক্সচেঞ্জ", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "মতিঝিল তো অনেক দূরে। কাল সকালে রাইডার ই পাঠায়েন।" ,
      "বক্স এবং ইনভয়েস সব আছে।" ,
      "ধন্যবাদ ভাই।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই রাইডার সকাল ১০ টায় কল দিবে আপনাকে। ধন্যবাদ।", label: "সকাল ১০ টায় কল", next: getStep4() }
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
