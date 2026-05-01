import { CustomerProfile, TreeScenarioNode } from './types';

export const fariha_islam: CustomerProfile = {
  id: "fariha-122",
  name: "Fariha Islam",
  phone: "01911224466",
  initials: "FI",
  color: "bg-pink-400",
  orderHistory: [
    { id: "ORD-122", status: "Delivered", date: "2024-04-26", items: ["High Heels Red"], total: "৳২৪৫০" }
  ],
  issueType: "Wrong Product",
  mood: "frustrated",
  tailMessage: "জুতাটা অনেক ছোট হচ্ছে ভাই, সাইজ কি ৩৮ ছিল না?",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই জুতাটা ট্রাই করলাম কিন্তু পায়ে একদমই ঢুকছে না।" ,
      "আমি ৩৮ সাইজ চেয়েছিলাম কিন্তু বক্সের ভেতর দেখছি ৩৬ সাইজ।" ,
      "আপনাদের ইনভয়েস এ ৩৯ লেখা কিন্তু জুতা ৩৬। এটা কি মেকানিকাল এরর?",
      "আপনারা কি ৩৮ সাইজ টা পাঠাতে পারবেন?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। দুঃখিত আপু, ৩৮ সাইজ এখন স্টকে নেই। ৩৯ কি হবে?", label: "৩৯ সাইজ সাজেস্ট", next: getStep2() },
      { text: "জি আপু আমরা ৩৮ সাইজ পাঠিয়ে দিচ্ছি আজ বিকেলেই। ভুল হয়েছে।", label: "৩৮ সাইজ এক্সচেঞ্জ", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "৩৯ হলে অনেক বড় হয়ে যাবে। ৩৮ টাই লাগবে বা রিফান্ড দেন।" ,
      "কাল সকালে আমি একটা প্রোগ্রামে যাবো। এক্সচেঞ্জ কি সন্ধ্যার মধ্যে সম্ভব?",
      "ধানমন্ডি ৪ নাম্বার রোড।" ,
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "জি আপু সন্ধ্যা ৬টার আগেই রাইডার আপনার গেটে থাকবে।", label: "সন্ধ্যা ৬টা ডেডলাইন", next: getStep3() },
      { text: "আপনি চাইলে আমরা এখনই রিফান্ড করে দিতে পারি ইনবক্সে বিকাশ দিলে।", label: "রিফান্ড অফার বিকাশ", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "রিফান্ড লাগবেনা বদলে দিলেই হবে যদি সন্ধ্যার মধ্যে আসে।" ,
      "রাইডারের নাম্বার টা কি মেসজ করবেন?",
      "ধন্যবাদ ভাই।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি আপু রাইডার নাম্বার ০১৮৪৫-xxxxxx। আপনার দিনটি ভালো কাটুক।", label: "রাইডার নাম্বার ও শেষ", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ওকে থ্যাংক ইউ।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
