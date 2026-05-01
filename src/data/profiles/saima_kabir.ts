import { CustomerProfile, TreeScenarioNode } from './types';

export const saima_kabir: CustomerProfile = {
  id: "saima-086",
  name: "Saima Kabir",
  phone: "01300887766",
  initials: "SK",
  color: "bg-indigo-500",
  orderHistory: [
    { id: "ORD-086", status: "Active", date: "2024-04-27", items: ["Cookware Set"], total: "৳৪৫০০" }
  ],
  issueType: "Refund",
  mood: "neutral",
  tailMessage: "ভাই আমার বাসার অন্য কেউ গিফট পাঠাইছে তাই এটা লাগবে না।",
  tree: {
    customer: [
      "হ্যালো ভাই। আপনাদের কুকওয়্যার সেট অর্ডার করেছিলাম জাস্ট একটু আগে।",
      "আমার হাজবেন্ড আমাকে না জানিয়ে অলরেডি একটা কিনে নিয়ে আসছেন বাসা থেকে।" ,
      "আমি কি অর্ডারটা ক্যান্সেল করতে পারি এখনই?",
      "টাকা কি ফেরত পাবো বিকাশে দিলে?"
    ],
    replies: [
      { text: "জ্বি আপু অবশ্যই, আপনি এখনো শিপিং আউট হন নাই তাই ফুল রিফান্ড হবে।", label: "সেফ ক্যান্সেল ও রিফান্ড", next: getStep2() },
      { text: "আপনি কি চাইলে অর্ডারটা অন্য কোনো প্রোডাক্টে ট্রান্সফার করতে পারবেন?", label: "প্রোডাক্ট ট্রান্সফার অফার", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "অন্য কিছু লাগবে না আপাতত। জাস্ট ক্যান্সেল করে দেন।" ,
      "একটু আগে আপনাদের পেজে ম্যসেজ দিয়েছিলাম রেসপন্স পাইনি কেন?" ,
      "বিকাশ ক্যাশব্যাক অফার কি পাবো রিফান্ডের সময়?" ,
      "ধন্যবাদ ভাই।"
    ],
    replies: [
      { text: "জ্বি আপু অর্ডার ক্যান্সেল হয়েছে। রিফান্ড আপনার বিকাশে ১ ঘণ্টা সময় লাগবে।", label: "১ ঘণ্টায় রিফান্ড", next: getStep3() },
      { text: "দুঃখিত আপু অনেক মেসেজ চাপে রিপ্লাই পেতে দেরি হয়েছে। আবারো সরি।", label: "মেসেজ ডিলে ক্ষমা", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ওকে সমস্যা নেই ভাই। ৩টার মধ্যে টাকা পেয়ে গেলে খুশি হবো।" ,
      "আপনাদের প্রোডাক্ট এর কালেকশন গুলা দারুন।" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি আপু অবশ্যই। আবারো কোনো দরকার হলে নক দিবেন। ধন্যবাদ।", label: "ধন্যবাদ ও শেষ", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "থ্যাংক ইউ।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
