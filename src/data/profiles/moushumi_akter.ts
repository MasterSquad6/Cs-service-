import { CustomerProfile, TreeScenarioNode } from './types';

export const moushumi_akter: CustomerProfile = {
  id: "moushumi-117",
  name: "Moushumi Akter",
  phone: "01300223399",
  initials: "MA",
  color: "bg-red-500",
  orderHistory: [
    { id: "ORD-117", status: "Delivered", date: "2024-04-26", items: ["Hair Straightener Pro"], total: "৳২৫০০" }
  ],
  issueType: "Technical",
  mood: "frustrated",
  tailMessage: "ভাই স্ট্রেইটনারের জয়েন্ট দিয়ে ধোয়া বের হচ্ছে!",
  tree: {
    customer: [
      "হ্যালো। আমি আজ দুপুরে আপনাদের থেকে হেয়ার স্ট্রেইটনার টা নিলাম।" ,
      "চালু করার ১ মিনিটের মধ্যেই পেছনে তারের কাছ দিয়ে ধোয়া বের হয়ে গন্ধ আসছে।" ,
      "এটা তো মনে হচ্ছে শর্ট সার্কিট হইছে। আমার হাত জ্বলে যেতে পারতো।" ,
      "খুবই রিস্কি প্রোডাক্ট ভাই। আপনারা কি এটা চেক করেন নাই?"
    ],
    replies: [
      { text: "অত্যন্ত দুঃখিত ম্যাম, দয়া করে সুইচ অফ করুন। আমরা ইমারজেন্সি বদলে দিচ্ছি।", label: "ইমারজেন্সি অফ করো সরি", next: getStep2() },
      { text: "ভিতরে অতিরিক্ত গ্লু এর কারণে সামান্য ধোয়া হতে পারে শুরুর দিকে।", label: "গ্লু স্মোক এক্সকিউজ", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "আমি এটা আর ইউজ করবো না ভাই। আমার ভয় লাগছে।" ,
      "পুরাতন টা কি রাইডার নিয়ে যাবে এখনই? আমি বনানী অফিসে কল দিলাম কেউ ধরে না।" ,
      "টাকা কি আপনারা ব্যাক করবেন না?" ,
      "জানান দ্রুত।"
    ],
    replies: [
      { text: "জি আপু রাইডার ৩০ মিনিটে আপনার গেটে কল দিবে রিফান্ড এর জন্য। সরি।", label: "৩০ মিনিটে রিফান্ড ড্রপ", next: getStep3() },
      { text: "আমাদের বনানী শপের সার্ভিস সেন্টার এখন বিজি, আমি লাইনে ফিরিয়ে দিচ্ছি আপনাকে।", label: "সার্ভিস সেন্টার ট্রান্সফার", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "৩০ মিনিটে আসলে ভালো। আমি ধানমন্ডিতে আছি।" ,
      "পুরো ২৫০০ টাকাই আমি হাতে চাই ভাই।" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি আপু রাইডারকে আমরা পুরো টাকাটাই হ্যান্ডওভার করেছি। সরি। ধন্যবাদ।", label: "রাইডার ক্যাশ রিফান্ড কনফার্ম", next: getStep4() }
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
