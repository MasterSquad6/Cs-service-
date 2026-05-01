import { CustomerProfile, TreeScenarioNode } from './types';

export const shama_akter: CustomerProfile = {
  id: "shama-079",
  name: "Shama Akter",
  phone: "01522336699",
  initials: "SA",
  color: "bg-pink-400",
  orderHistory: [
    { id: "ORD-079", status: "Delivered", date: "2024-04-26", items: ["Makeup Brush Set"], total: "৳১৫০০" }
  ],
  issueType: "Wrong Product",
  mood: "worried",
  tailMessage: "ব্রাশের সংখ্যা তো কম ভাই!",
  tree: {
    customer: [
      "হ্যালো। আমি অর্ডার করেছিলাম ১২ পিসের মেকআপ ব্রাশ সেট।" ,
      "বক্স খোলার পর দেখি মাত্র ১০ টা ব্রাশ আছে।" ,
      "২ টা ফেস ব্রাশ মিসিং অর্ডারে।" ,
      "আপনারা কি এটা বক্স করে পাঠাইছেন নাকি খোলা?"
    ],
    replies: [
      { text: "অত্যন্ত দুঃখিত আপু, রাইডার সেট টা অনেক সময় স্যাম্পল হিসেবে দেখায় তখন পিস কমে যেতে পারে", label: "স্যাম্পল এক্সপোজার এক্সকিউজ", next: getStep2() },
      { text: "আমরা এটা এখনই বদলে দিচ্ছি, সম্পূর্ণ নতুন ইনটেক বক্স পাঠাবো ভাই", label: "ইনটেক বক্স এক্সচেঞ্জ", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "খুবই বাজে ব্যাপার সেট থেকে ২ টা জিনিস কমে যাওয়া।" ,
      "ইনটেক বক্স কেন দিলেন না প্রথমে?" ,
      "কাল সকাল এর মধ্যে কি বদলে দিবেন?",
      "আপনারা কি নেক্সট এ সাবধানে পাঠাবেন?"
    ],
    replies: [
      { text: "জি আপু অবশ্যই। কাল সকাল ১০ টায় রাইডার গিয়ে আপনাকে নতুন ফুল সেট দিবে।", label: "সকাল ১০ টায় ফুল সেট", next: getStep3() },
      { text: "আমাদের প্যাকার এর জন্য আপনার কাছে ক্ষমা চাইছি। ধন্যবাদ।", label: "প্যাকার এক্সকিউজ ক্ষমা", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ঠিক আছে আমি ১০ টা পর্যন্ত ওয়েট করছি কাল।" ,
      "পুরাতন সেট টা কি রাইডার নিয়ে যাবে?",
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি আপু রাইডার ওটা ব্যাক নিয়ে আসবে। অনেক ধন্যবাদ ধৈর্য ধরার জন্য।", label: "ব্যাক কালেকশন আশ্বাস", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ওকে ভাই ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
