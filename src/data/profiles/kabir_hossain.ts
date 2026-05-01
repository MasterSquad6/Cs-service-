import { CustomerProfile, TreeScenarioNode } from './types';

export const kabir_hossain: CustomerProfile = {
  id: "kabir-141",
  name: "Kabir Hossain",
  phone: "01711223399",
  initials: "KH",
  color: "bg-blue-600",
  orderHistory: [
    { id: "ORD-141", status: "Delivered", date: "2024-04-26", items: ["Smart Watch Series 7"], total: "৳৩৫০০" }
  ],
  issueType: "Technical",
  mood: "frustrated",
  tailMessage: "ভাই ঘড়িটা তো চার্জ নিচ্ছে না, পজ হয়ে থাকছে!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই আপনাদের থেকে যে স্মার্ট ওয়াচ টা নিলাম সেটা চার্জে দিয়ে রাখলাম ৩ ঘণ্টা।" ,
      "কিন্তু ব্যাটারি ১% ও বাড়ছে না, স্ক্রিন এ একটা চার্জিং লোগো এসে আটকে আছে।" ,
      "আমি কি চার্জার চেঞ্জ করে দেখবো নাকি এটা ফেরত নিবেন?" ,
      "দ্রুত জানান।"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। ভাই অন্য একটি অ্যাডাপ্টার দিয়ে ট্রাই করুন তো একবার।", label: "অ্যাডাপ্টার চেঞ্জ অ্যাডভাইস", next: getStep2() },
      { text: "জি ভাই এটি ব্যাটারি ডিফেক্ট হতে পারে। আমরা কাল সকালে বদলে দিচ্ছি।", label: "ব্যাটারি ডিফেক্ট এক্সচেঞ্জ", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "আমি ৩টা চার্জার দিয়ে দেখছি ভাই কাজ হচ্ছে না।" ,
      "কাল কি আপনি রাইডার পাঠাবেন ধানমন্ডিতে?",
      "কাল আমার বার্থডে, এটা গিফট দেওয়ার কথা ছিল।" ,
      "একটু ফাস্ট সার্ভিস দরকার।"
    ],
    replies: [
      { text: "জি ভাই কাল সকাল ১০টায় রাইডার নতুন একটি ঘড়ি নিয়ে আপনার কাছে থাকবে।", label: "সকাল ১০টা ধানমন্ডি ডেলিভারি", next: getStep3() },
      { text: "আপনি কি শপে আসতে পারবেন আজ? আমরা চেক করে এখনই বদলে দিতাম।", label: "শোরুম সাপোর্ট অফার", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "অফিসে আসবো না রাইডার পাঠান যেন ঠিক সময়ে আসে।" ,
      "পুরাতন টা কি সাথে নিয়ে যাবে?",
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই রাইডার পুরাতন টা কালেক্ট করে নিবে। বার্থডের অগ্রিম শুভেচ্ছা। ধন্যবাদ।", label: "বার্থডে উইশ ও শেষ", next: getStep4() }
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
