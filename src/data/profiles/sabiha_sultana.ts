import { CustomerProfile, TreeScenarioNode } from './types';

export const sabiha_sultana: CustomerProfile = {
  id: "sabiha-055",
  name: "Sabiha Sultana",
  phone: "01333444555",
  initials: "SS",
  color: "bg-fuchsia-500",
  orderHistory: [
    { id: "ORD-055", status: "Delivered", date: "2024-04-26", items: ["Silk Saree"], total: "৳৪৫০০" }
  ],
  issueType: "Refund",
  mood: "polite",
  tailMessage: "শাড়ি টা অনেক সুন্দর কিন্তু কালার টা আলাদা!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই আপনাদের সিল্ক শাড়ি টা ড্রিম শাউটে যেমন ছবিতে ছিল তেমন না।",
      "ভিডিও তে কালার ছিল ‘সি গ্রিন’ কিন্তু আমাকে দিয়েছেন ‘বোল্ড গ্রিন’।" ,
      "শাড়ি টা কোয়ালিটি ভালো লেগেছে কিন্তু কালার টা বড়দের আম্মুর পছন্দ না।" ,
      "আমি কি ফুল রিফান্ড পেতে পারি?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম ম্যাম। কালার টা লাইটিং এর জন্য হয়তো আলাদা দেখাচ্ছে।", label: "লাইটিং এর অজুহাত", next: getStep2() },
      { text: "জি আপু অবশ্যই। আপনি চাইলে এক্সচেঞ্জ করে অন্য কোনো মডেল দেখতে পারেন", label: "এক্সচেঞ্জ অফার", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "এক্সচেঞ্জ করার মতো আর কোনো কালার নেই দেখলাম আপনাদের কালেকশনে।" ,
      "আপাতত রিফান্ড ই চাচ্ছি।" ,
      "আমি কি প্রোডাক্ট টা কুরিয়ারে ব্যাক পাঠাবো?",
      "বিকাশ এ রিফান্ড দিতে পারবেন কি?"
    ],
    replies: [
      { text: "জি আপু আপনি রেডএক্স বা পাঠাও দিয়ে সেন্ট করে দিলেই আমরা রিফান্ড দিবো", label: "কুরিয়ার ব্যাক ও রিফান্ড", next: getStep3() },
      { text: "আমাদের রাইডার গিয়ে প্রোডাক্ট নিয়ে আসলে রিফান্ড হতে ৪৮ঘণ্টা লাগবে", label: "৪৮ঘণ্টায় রিফান্ড", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ঠিক আছে ৪৮ ঘণ্টা অনেক লম্বা সময় মনে হচ্ছে।" ,
      "আমি আপনাদের মিরপুর আউটলেট এ গিয়ে দিয়ে আসতে পারি কি আজ?",
      "সেক্ষেত্রে কি ইনস্ট্যান্ট রিফান্ড পাবেন?",
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "জি ম্যাম মিরপুর আউটলেট এ দিলে অফিস আওয়ারে সাথে সাথেই রিফান্ড পাবেন।", label: "ইনস্ট্যান্ট রিফান্ড অফিস", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ধন্যবাদ ভাই। আজ ই আসছি।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
