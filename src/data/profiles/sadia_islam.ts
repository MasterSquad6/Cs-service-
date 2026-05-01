import { CustomerProfile, TreeScenarioNode } from './types';

export const sadia_islam: CustomerProfile = {
  id: "sadia-062",
  name: "Sadia Islam",
  phone: "01855664422",
  initials: "SI",
  color: "bg-pink-600",
  orderHistory: [
    { id: "ORD-062", status: "Delivered", date: "2024-04-26", items: ["Moisturizer Cream"], total: "৳৮৫০" }
  ],
  issueType: "Feedback",
  mood: "happy",
  tailMessage: "আপনাদের সার্ভিস টা অনেক ভালো লেগেছে!",
  tree: {
    customer: [
      "হ্যালো ভাই। আপনাদের ময়েশ্চারাইজার টা ইউজ করে আমার স্কিন অনেক গ্লো করছে।",
      "ধন্যবাদ অরিজিনাল প্রোডাক্ট দেওয়ার জন্য।" ,
      "আমি একটা রিভিউ ভিডিও বানাতে চাই, আপনাদের কি কোনো পার্টনারশিপ প্রোগ্রাম আছে?",
      "আমার একটা ছোট ইউটিউব চ্যানেল আছে।"
    ],
    replies: [
      { text: "অসংখ্য ধন্যবাদ আপু! রিভিউ ভিডিও বানালে আমরা আমাদের পেজে শেয়ার করবো", label: "পেজ শেয়ার অফার", next: getStep2() },
      { text: "জ্বি আমাদের ইনফ্লুয়েন্সার প্রোগ্রাম আছে, আপনি চাইলে ডিটেইলস পাঠাতে পারেন", label: "ইনফ্লুয়েন্সার ডিটেইলস", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "দারুন! আমি ভিডিও টা এই উইকএন্ড এ শ্যুট করবো।" ,
      "আপনাদের পরবর্তী অর্ডারে কি আমি কোনো ডিসকাউন্ট পাবো?" ,
      "অন্য কোনো প্রোডাক্ট এর কি স্যাম্পল দেওয়া যাবে রিভিউ এর জন্য?",
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "অবশ্যই! ভিডিও সাবমিট করার পর নেক্সট অর্ডারে আপনি ১০% ফিক্সড ডিসকাউন্ট পাবেন", label: "১০% রিভিউ ডিসকাউন্ট", next: getStep3() },
      { text: "আমরা আপনাকে নতুন সিরাম এর একটি স্যাম্পল গিফট হিসেবে পাঠাবো", label: "সিরাম স্যাম্পল গিফট", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "পুরো ভিডিওটা এডিট করে আপনাদের ইনবক্সে লিংক দিবো।" ,
      "আমার ফোন নাম্বার টা সেভ রাইখেন।" ,
      "অনেক ভালো থাকবেন।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জ্বি আপু, আপনার ফিডব্যাক আমাদের জন্য অনেক মূল্যবান। ধন্যবাদ!", label: "ধন্যবাদ ও শেষ", next: getStep4() }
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
