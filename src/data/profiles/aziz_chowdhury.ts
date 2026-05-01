import { CustomerProfile, TreeScenarioNode } from './types';

export const aziz_chowdhury: CustomerProfile = {
  id: "aziz-132",
  name: "Aziz Chowdhury",
  phone: "01788223344",
  initials: "AC",
  color: "bg-slate-800",
  orderHistory: [
    { id: "ORD-132", status: "Inquiry", date: "2024-04-27", items: ["Office Chair Mesh"], total: "৳৭১০০" }
  ],
  issueType: "Sales",
  mood: "curious",
  tailMessage: "চেয়ারটা কি ১০০ কেজি ওজন নিতে পারবে ভাই?",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই আপনাদের প্রিমিয়াম ম্যাস চেয়ার টা দেখলাম।" ,
      "আমার ওজন প্রায় ৯৫ কেজি। এই চেয়ার টা কি লং টাইম বসলে টেকসই হবে?",
      "ওয়ারেন্টি কি কোনো পার্টস এর নাকি মেকানিজমের?",
      "ঢাকা শহরে কি কিস্তিতে পাওয়া যাবে?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। জি ভাই এটি ১২০ কেজি ওজন নিবে নিশ্চিন্তে।", label: "১২০ কেজি ক্যাপাসিটি", next: getStep2() },
      { text: "মেকানিজম ও গ্যাস লিফটে আমরা ১ বছরের ওয়ারেন্টি দিচ্ছি ভাই।", label: "১ বছর টেকনিক্যাল ওয়ারেন্টি", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "কিস্তির সুবিধা কি আছে সিটি ব্যাংক দিয়ে?" ,
      "হোম ডেলিভারি কি আজ বিকেলে সম্ভব উত্তরাতে?" ,
      "চেয়ার টা কি আপনারা সেট করে দিয়ে আসবেন বাসায়?",
      "জানান দ্রুত।"
    ],
    replies: [
      { text: "জি ভাই সিটি ব্যাংকে ৩ মাস জিরো ইন্টারেস্ট কিস্তি সুবিধা আছে।", label: "৩ মাস জিরো ইএমআই", next: getStep3() },
      { text: "আজ বিকেলেই রাইডার গিয়ে ইনস্টল করে দিয়ে আসবে ফ্রি তে ভাই।", label: "ফ্রি হোম ইনস্টলেশন", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা সিটি ব্যাংক দিয়ে অর্ডার করছি পেজ থেকে।" ,
      "আপনার অফিস গেটে কি পার্সেল রিসিভ করতে পারবো আজ ৫টায়?" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই ৫টায় আপনি শোরুম থেকে কালেক্ট করতে পারবেন। ধন্যবাদ।", label: "শোরুম কালেকশন ৫টা", next: getStep4() }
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
