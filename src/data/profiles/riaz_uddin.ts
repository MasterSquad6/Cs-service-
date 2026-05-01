import { CustomerProfile, TreeScenarioNode } from './types';

export const riaz_uddin: CustomerProfile = {
  id: "riaz-085",
  name: "Riaz Uddin",
  phone: "01788221199",
  initials: "RU",
  color: "bg-slate-800",
  orderHistory: [
    { id: "ORD-085", status: "Delivered", date: "2024-04-26", items: ["Formal Shoes Leather"], total: "৳৩৫০০" }
  ],
  issueType: "Wrong Product",
  mood: "neutral",
  tailMessage: "জুতাটা অনেক টাইট ভাই!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই জুতাটা আজ কুরিয়ার থেকে হাতে পেলাম।",
      "আমি ৪২ সাইজ অর্ডার করেছিলাম কিন্তু এটা পায়ে খুব টাইট হচ্ছে।" ,
      "ভেতরে মনে হয় ভুল করে ৪০ বা ৪১ সাইজ দিয়ে দিয়েছেন।" ,
      "আমি ৪৩ সাইজ বা একটু বড় সাইজ কি পেতে পারি?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম ভাইয়া। ৪৩ সাইজ আমাদের স্টকে আছে, বদলে দিচ্ছি।", label: "৪৩ সাইজ কনফার্ম", next: getStep2() },
      { text: "ডেলিভারি হয়ে যাওয়ার ফলে এক্সচেঞ্জ চার্জ ১০০ টাকা লাগবে ভাই।", label: "১০০ টাকা এক্সচেঞ্জ চার্জ", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "১০০ টাকা চার্জ কেন লাগবে? ভুল তো আপনাদের হতে পারে।" ,
      "আমি তো সাইজ চার্ট দেখে অর্ডার করেছি।" ,
      "ঠিক আছে চার্জ নিয়েন সমস্যা নেই, শুধু কাল সকালে পাঠায়েন।" ,
      "আমি পরশু একটা ইন্টারভিউতে যাবো।"
    ],
    replies: [
      { text: "ঠিক আছে ভাইয়া আপনার ইন্টারভিউ এর জন্য কাল দুপুরেই পৌঁছাবে ইনশাআল্লাহ।", label: "কাল দুপুর ডেলিভারি", next: getStep3() },
      { text: "আপনি কি চাইলে সরাসরি আমাদের শপে এসে এখনই বদলে নিতে পারবেন?", label: "শোরুম এক্সচেঞ্জ অফার", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "শোরুম তো মতিঝিল। আমি আছি উত্তরায়।" ,
      "রাইডার ই পাঠায়েন কাল।" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই রাইডার আসার আগে আপনাকে কল দিবে। শুভকামনা ইন্টারভিউ এর জন্য।", label: "শুভকামনা ও শেষ", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
