import { CustomerProfile, TreeScenarioNode } from './types';

export const sayed_hasan: CustomerProfile = {
  id: "sayed-071",
  name: "Sayed Hasan",
  phone: "01788223344",
  initials: "SH",
  color: "bg-blue-600",
  orderHistory: [
    { id: "ORD-071", status: "Delivered", date: "2024-04-26", items: ["Bluetooth Speaker X1"], total: "৳৪৫০০" }
  ],
  issueType: "Refund",
  mood: "neutral",
  tailMessage: "বক্স টা খোলা ছিল ভাই!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই আপনাদের স্পিকার টা আজ হাতে পেলাম।",
      "কিন্তু বক্স টা মনে হচ্ছে কেউ আগে খুলেছে, ইনটেক ছিল না।" ,
      "চার্জে দিয়েছি কিন্তু সাউন্ড অনেক ফেটে যাচ্ছে।" ,
      "আমি কি ফুল রিফান্ড পাবো?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। অনেক সময় কাস্টম চেকিং এর জন্য বক্স খোলা হয়।", label: "কাস্টম চেকিং এক্সকিউজ", next: getStep2() },
      { text: "সাউন্ড ক্লিয়ার না থাকলে নিশ্চই ডিফেক্ট প্রোডাক্ট। আমরা টাকা ফেরত দিবো।", label: "রিফান্ড আশ্বাস", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "কাস্টম চেকিং হলে স্টিকার টা ছেড়া থাকতো। এটা একদম ই খোলা বক্স।" ,
      "আমার বিশ্বাস হচ্ছে না এটা নতুন প্রোডাক্ট।" ,
      "টাকা রিফান্ড পেতে কতক্ষণ লাগবে ভাই?",
      "বিকাশ নাম্বার টা কি এখানেই দিবো?"
    ],
    replies: [
      { text: "আপনার বিকাশ নাম্বার দিন। রাইডার পার্সেল টা ব্যাক নিয়ে আসলে রিফান্ড পাবেন।", label: "বিকাশ নাম্বার রিকোয়েস্ট", next: getStep3() },
      { text: "রিফান্ড হতে ৩-৫ দিন সময় লাগে কারণ ব্যাংক প্রসেসিং এর বিষয় আছে।", label: "৫ দিনের প্রসেস", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "৫ দিন তো অনেক ভাই। আমি ক্যাশ অন ডেলিভারি দিয়েছি।" ,
      "রাইডার নিয়ে গেলেই তো টাকা ফেরত পাওয়ার কথা।" ,
      "কেন দেরি হবে?",
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "ঠিক আছে ভাই, মিস্টেক আমাদের। কাল দুপুরে রাইডার গেলেই রিফান্ড পেয়ে যাবেন।", label: "কাল দুপুরে রিফান্ড", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ওকে ভাই। ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
