import { CustomerProfile, TreeScenarioNode } from './types';

export const israt_jahan_moni: CustomerProfile = {
  id: "israt-107",
  name: "Israt Jahan Moni",
  phone: "01900223388",
  initials: "IJM",
  color: "bg-pink-300",
  orderHistory: [
    { id: "ORD-107", status: "Active", date: "2024-04-27", items: ["Jewelry Stand"], total: "৳৮৫০" }
  ],
  issueType: "Refund",
  mood: "neutral",
  tailMessage: "ভাই আমার অর্ডারের লোকেশন টা কি চেঞ্জ করা যাবে?",
  tree: {
    customer: [
      "হ্যালো ভাই। আমি দুপুরে একটা জুয়েলারি স্ট্যান্ড অর্ডার দিয়েছিলাম।" ,
      "আমি ভুল করে অফিসের লোকেশন দিয়ে ফেলেছি কিন্তু কাল তো অফিস বন্ধ।" ,
      "এটা কি আমার বাসার ঠিকানায় পাঠানো যাবে?" ,
      "উত্তরা থেকে বাড্ডা কি অনেক দূর হয়ে যাবে?"
    ],
    replies: [
      { text: "জি আপু অবশ্যই লোকেশন চেঞ্জ হবে। চ্যাটে আপনার নতুন ঠিকানা টা দিন।", label: "লোকেশন চেঞ্জ আশ্বাস", next: getStep2() },
      { text: "পার্সেল অলরেডি ডিসপ্যাচ হয়ে গেছে। রাইডারকে এক্সট্রা ৫০ টাকা দিতে হবে।", label: "রাইডার ফি ৫০ টাকা", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "৫০ টাকা দিলে যদি বাসায় পৌঁছে দেন তবে সমস্যা নেই।" ,
      "বাসার নাম্বার হলো ১২, রোড ৫, ব্লক ডি, বাড্ডা।" ,
      "কাল কি ১১টার আগে আসা সম্ভব ভাই?",
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "জি আপু ১১টার মধ্যেই রাইডার কল দিবে আপনাকে। লোকেশন আপডেট হয়েছে।", label: "১১টা ডেডলাইন কনফার্ম", next: getStep3() },
      { text: "রাইডার এর নাম্বার টা আমি দিচ্ছি, উনি আপনাকে কাল সকালে কনফার্ম করবে।", label: "রাইডার কন্টাক্ট শেয়ার", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ওকে ভাই নাম্বার টা দিন।" ,
      "আপনাদের সার্ভিস অনেক হেল্পফুল।" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি রাইডার নাম্বার ০১৮০০-xxxxxx। আপনার দিন টি ভালো কাটুক। ধন্যবাদ।", label: "নাম্বার শেয়ার ও বিদায়", next: getStep4() }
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
