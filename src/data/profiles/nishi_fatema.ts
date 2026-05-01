import { CustomerProfile, TreeScenarioNode } from './types';

export const nishi_fatema: CustomerProfile = {
  id: "nishi-064",
  name: "Nishi Fatema",
  phone: "01400112255",
  initials: "NF",
  color: "bg-rose-400",
  orderHistory: [
    { id: "ORD-064", status: "Shipped", date: "2024-04-26", items: ["Jewelry Set"], total: "৳২৫০০" }
  ],
  issueType: "Address Update",
  mood: "worried",
  tailMessage: "ভাই ঠিকানা টা ভুল হয়ে গেছে অর্ডারে!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই আমি একটু আগে একটা জুয়েলারি সেট অর্ডার করেছি।",
      "ভুল করে বাসার ঠিকানা 'হাউস ৫' এর জায়গায় 'হাউস ৪৫' লিখে ফেলছি।" ,
      "এখনই কি এটা ঠিক করা সম্ভব?",
      "ডেলিভারি ম্যান কি রাইট ঠিকানায় আসবে?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। জ্বি এখনই আমি সিস্টেমে আপডেট করে দিচ্ছি", label: "সিস্টেম আপডেট", next: getStep2() },
      { text: "পার্সেল টি অলরেডি প্যাকেজ হয়ে গেছে, আমি রাইডার কে নোট দিয়ে দিচ্ছি", label: "রাইডার কল নোট", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "হাউস ৪৫ এ যারা থাকে উনারা একটু কড়া মেজাজের। ওখানে গেলে সিন ক্রিয়েট হবে।" ,
      "দয়া করে রাইডার কে সিরিয়াসলি বইলেন ৫ নাম্বারে আসতে।" ,
      "আমার ফোন নাম্বার তো ঠিক আছে না?",
      "ধন্যবাদ ভাই।"
    ],
    replies: [
      { text: "জি আপু ফোন নাম্বার ঠিক আছে এবং আমি রেড মার্ক করে দিয়েছি আপডেট টি।", label: "রেড মার্ক আপডেট", next: getStep3() },
      { text: "রাইডার আপনার বাসার নিচে গিয়েই আপনাকে কল দিবে, চিন্তা করবেন না।", label: "গেটে কল আশ্বাস", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "জ্বি তাহলে ঠিক আছে।" ,
      "কাল কয়টার মধ্যে আসবে?" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "সকাল ১১টা থেকে দুপুর ২টার মধ্যে পৌঁছাবে ইনশাআল্লাহ। ধন্যবাদ।", label: "সময় ১১টা-২টা", next: getStep4() }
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
