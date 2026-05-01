import { CustomerProfile, TreeScenarioNode } from './types';

export const nabila_rahman: CustomerProfile = {
  id: "nabila-084",
  name: "Nabila Rahman",
  phone: "01911223366",
  initials: "NR",
  color: "bg-red-500",
  orderHistory: [
    { id: "ORD-084", status: "Delivered", date: "2024-04-26", items: ["Whitening Cream"], total: "৳১২৫০" }
  ],
  issueType: "Damage",
  mood: "worried",
  tailMessage: "ক্রিমটা মেখে মুখে গোটা গোটা বের হইছে!",
  tree: {
    customer: [
      "ভাই আমি আপনাদের থেকে যে হোয়াইটেনিং ক্রিমটা নিলাম সেটা ইউজ করে সমস্যা হচ্ছে।",
      "একবার মাখার পর থেকেই মুখে ছোট ছোট র‍্যাশ বা গোট টাইপ বের হইছে।" ,
      "আমি এর আগে কখনও এমন সমস্যার পড়ি নাই।" ,
      "এটা কি অরিজিনাল প্রোডাক্ট ছিল?"
    ],
    replies: [
      { text: "অত্যন্ত দুঃখিত আপু, অনেক সময় স্কিন এডজাস্ট হতে টাইম নেয়।", label: "স্কিন এডজাস্টমেন্ট এক্সকিউজ", next: getStep2() },
      { text: "ক্রিমটা কি সরাসরি রোদে যাওয়ার আগে মাখছেন? ওটা কিন্তু নিষেধ ছিল।", label: "ব্যবহারবিধি চেক", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "আমি রাতে মাখছি ভাই। আর রোদে যাওয়ার তো প্রশ্নই আসে না।" ,
      "আমি কি এটা ফেরত দিয়ে টাকা ব্যাক পেতে পারি?",
      "আপনারা কি কোনো ডাক্তারের সাথে যোগাযোগ করে দিতে পারবেন?",
      "খুব টেনশন হচ্ছে মুখ নিয়ে।"
    ],
    replies: [
      { text: "আপনি ক্রিম ইউজ করা স্টপ করুন, আমরা আপনার পেমেন্ট রিফান্ড করে দিবো।", label: "ফুল রিফান্ড আশ্বাস", next: getStep3() },
      { text: "আমাদের কাস্টমার কেয়ার টিম এলার্জি বিশেষজ্ঞের সাথে কথা বলে আপনাকে কল দিচ্ছে।", label: "এক্সপার্ট কল সাপোর্ট", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "টাকাটা বিকাশে (০১৯১১-xxxxxx) পাঠিয়ে দেন।" ,
      "মুখটা ঠিক হতে কোনো টিপস থাকলে দিয়েন।" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি আপু, রিফান্ড হয়ে যাবে। ঠান্ডা পানি দিয়ে মুখ ধুবেন ঘনঘন। ধন্যবাদ।", label: "রিফান্ড ও টিপস", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "থ্যাংক ইউ ভাই।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
