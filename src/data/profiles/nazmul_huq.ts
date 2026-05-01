import { CustomerProfile, TreeScenarioNode } from './types';

export const nazmul_huq: CustomerProfile = {
  id: "nazmul-144",
  name: "Nazmul Huq",
  phone: "01788220033",
  initials: "NH",
  color: "bg-indigo-900",
  orderHistory: [
    { id: "ORD-144", status: "Delivered", date: "2024-04-26", items: ["Gaming Mouse G502"], total: "৳৪৫০০" }
  ],
  issueType: "Feedback",
  mood: "polite",
  tailMessage: "মাউস টা অনেক স্মুথ ভাই, গেমিং এ জাস্ট সেরা!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই মাউস টা হাতে পেলাম আজ দুপুরে।" ,
      "আরজিবি লাইটিং আর ওয়েট ব্যালেন্স টা জাস্ট অসাম।" ,
      "আপনারা কি গেমিং কিবোর্ডে কোনো কমবো অফার দিবেন সামনে?",
      "ধন্যবাদ ভাই ভালো জিনিস দেওয়ার জন্য।"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম ভাই। জি ইদে গেমিং কমবোতে ১৫% ডিসকাউন্ট থাকবে।", label: "১৫% ঈদ অফার প্রমোট", next: getStep2() },
      { text: "ধন্যবাদ ভাই ফিডব্যাক এর জন্য। রিপিট কাস্টমার হিসেবে আপনার জন্য গিফট আছে।", label: "রিপিট কাস্টমার গিফট", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "গিফট টা কি হবে ভাই? কিবোর্ড অর্ডার করলে সাথে দিবেন?",
      "আপনারা কি মেকানিক্যাল কিবোর্ড এর কি-ক্যাপস রাখেন আলাদা?",
      "আমার ফ্রেন্ড রাও নিতে চাচ্ছে।" ,
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "জি ভাই আলাদা কি-ক্যাপস আছে আমাদের ওয়েব সাইটে। চেক করে দেখেন।", label: "কি-ক্যাপস লভ্যতা কনফার্ম", next: getStep3() },
      { text: "গিফট হিসেবে আমরা একটি মাউস প্যাড দিবো অর্ডারের সাথে ভাই।", label: "মাউস প্যাড গিফট অফার", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা আমি ক্যাটালগ দেখছি। পছন্দ হলে কাল নক দিচ্ছি।" ,
      "ভালো সার্ভিস ভাই আপনাদের।" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জ্বি ভাই আমরা কোয়ালিটি রিকভার করার চেষ্টা করি সবসময়। ধন্যবাদ সাথে থাকার জন্য।", label: "ধন্যবাদ ও শেষ", next: getStep4() }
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
