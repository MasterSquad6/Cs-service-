import { CustomerProfile, TreeScenarioNode } from './types';

export const ishtiaq_ahmed: CustomerProfile = {
  id: "ishtiaq-060",
  name: "Ishtiaq Ahmed",
  phone: "01888001122",
  initials: "IA",
  color: "bg-gray-700",
  orderHistory: [
    { id: "ORD-060", status: "Delayed", date: "2024-04-25", items: ["Car Seat Cover Set"], total: "৳৮০০০" }
  ],
  issueType: "Late Delivery",
  mood: "angry",
  tailMessage: "ভাই আমার গাড়ির কভার টা ৫ দিন ধরে ঝুলে আছে!",
  tree: {
    customer: [
      "ভাই আপনাদের থেকে সিট কভার অর্ডার করে তো ফেঁসে গেছি।" ,
      "আজ ৫ দিন হয়ে গেল কুরিয়ারে শুধু ‘Waiting for Pickup’ দেখাচ্ছে।" ,
      "কাল আমার গাড়ি নিয়ে কক্সবাজার যাওয়ার কথা।" ,
      "আপনারা কি আজ না পারলে অর্ডার টা ক্যান্সেল করে দিবেন?"
    ],
    replies: [
      { text: "অত্যন্ত দুঃখিত ভাই, আমাদের স্টক এ সমস্যা ছিল। এখনই ওবার ক্যাশ এ পাঠাচ্ছি", label: "ইমারজেন্সি ওবার ডেলিভারি", next: getStep2() },
      { text: "কুরিয়ারের সাথে কথা বলে ১ ঘণ্টার আপডেট দিচ্ছি আপনাকে।", label: "১ ঘণ্টার ভেতরে আপডেট", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "ওবার এ পাঠাতে কতক্ষণ লাগবে?" ,
      "আমার বাসা মিরপুরে, শপ বনানীতে। ১ ঘণ্টার মধ্যে আসা সম্ভব?" ,
      "যদি ক্যান্সেল হয় পেমেন্ট রিফান্ড কখন পাবো?",
      "আজকের মধ্যে না হলে ক্যান্সেল ই করে দেন।"
    ],
    replies: [
      { text: "ভাই আপনি পেমেন্ট মেথড এর জন্য বিকাশ নাম্বার টা দিন, ক্যান্সেল কনফার্ম করছি", label: "ক্যান্সেল ও রিফান্ড", next: getStep3() },
      { text: "ঠিক আছে ভাই ওবার রাইডার বের হয়েছে, ৪৫ মিনিটের মধ্যে পৌঁছে যাবে।", label: "৪৫ মিনিট ওবার কনফার্ম", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ওকে ৪৫ মিনিট ওয়েট করছি। যদি না আসে তাহলে ডিরেক্ট রিফান্ড দিয়েন।" ,
      "গাড়ি নিয়ে কক্সবাজার তো আর অগোছালো সিটে যেতে পারবো না।" ,
      "নাম্বার সেভ রাইখেন।" ,
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "জি ভাই অবশ্যই। রাইডার আপনার বাসার গেটের নিচেই কল দিবে। খোদা হাফেজ।", label: "গেটের নিচে কল", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ওকে খোদা হাফেজ।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
