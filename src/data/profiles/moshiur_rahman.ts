import { CustomerProfile, TreeScenarioNode } from './types';

export const moshiur_rahman: CustomerProfile = {
  id: "moshiur-056",
  name: "Moshiur Rahman",
  phone: "01788229911",
  initials: "MR",
  color: "bg-cyan-600",
  orderHistory: [
    { id: "ORD-056", status: "Cancelled", date: "2024-04-27", items: ["PS5 Console"], total: "৳৬০০০০" }
  ],
  issueType: "Stock Out",
  mood: "frustrated",
  tailMessage: "পিএস ৫ কি আর আসবে না ভাই?",
  tree: {
    customer: [
      "ভাই আমি আপনাদের সাইটে পিএস ৫ টা কার্ড এ অ্যাড করলাম কিন্তু পেমেন্ট নিতেছে না।",
      "রিফ্রেশ দেওয়ার পর দেখি ‘Out of Stock’!" ,
      "এটা কি কালকে স্টকে আসবে? নাকি অনেক দিন লাগবে?",
      "আপনারা কি ইএমআই সুবিধা দেন?"
    ],
    replies: [
      { text: "সরি ভাই, লাস্ট পিস টা জাস্ট সোল্ড আউট হলো। আমরা ৫ দিন পর আবার আনছি", label: "৫ দিন পর শিপমেন্ট", next: getStep2() },
      { text: "জি ভাই, আমাদের ১২ মাস পর্যন্ত জিরো পার্সেন্ট ইএমআই এর সুযোগ আছে", label: "০% ইএমআই চেক", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "৫ দিন তো অনেক দিন। আমি চাচ্ছিলাম আজই গিফট দিতে।" ,
      "অন্য কোনো মডেল কি আছে স্লিভ বা ডিস্ক ভার্সন?" ,
      "ইএমআই করতে কোন কোন ব্যাংকের কার্ড লাগবে?",
      "একটু ডিটেইলস বলবেন ভাই।"
    ],
    replies: [
      { text: "স্লিম ভার্সন টা আমাদের ধানমন্ডি শোরুমে ২টা আছে, ইএনএনজেড ব্যাংক সাপোর্ট করবে", label: "স্লিম ভার্সন ধানমন্ডি", next: getStep3() },
      { text: "আমাদের প্রায় ১৮টি মেজর ব্যাংকের কার্ড সাপোর্ট করে ইএমআই এর জন্য।", label: "১৮টি ব্যাংক সাপোর্ট", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ধানমন্ডি তে তাহলে আমি ডিরেক্ট চলে আসি।" ,
      "দাম কি একই থাকবে নাকি বেশি?",
      "ধন্যবাদ ভাই।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই দাম একই ৫৯০০০ টাকা। ধানমন্ডিতে মাসুম নামে কেউ থাকলে কন্টাক্ট করবেন।", label: "ধানমন্ডি কন্টাক্ট মাসুম", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ওকে ভাই। আসছি।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
