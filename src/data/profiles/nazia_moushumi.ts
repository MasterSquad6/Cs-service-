import { CustomerProfile, TreeScenarioNode } from './types';

export const nazia_moushumi: CustomerProfile = {
  id: "nazia-111",
  name: "Nazia Moushumi",
  phone: "01855112266",
  initials: "NM",
  color: "bg-pink-800",
  orderHistory: [
    { id: "ORD-111", status: "Delivered", date: "2024-04-26", items: ["Organic Soap Pack 3"], total: "৳৭৫০" }
  ],
  issueType: "Feedback",
  mood: "polite",
  tailMessage: "সাবান গুলার গন্ধ খুব দারুন ভাই!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই আপনাদের অর্গানিক সোপ গুলা ইউজ করলাম আজ।" ,
      "গন্ধ টা একদম ন্যাচারাল এবং স্কিন টা অনেক সফট লাগছে।" ,
      "সাথে কি ফেসওয়াশ ও পাওয়া যাবে অর্গানিক ক্যাটাগরিতে?" ,
      "খুব ভালো লাগলো আপনাদের প্রোডাক্ট কোয়ালিটি।"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। জি আপু আমাদের অর্গানিক ফেসওয়াশ নেক্সট সপ্তাহে আসবে।", label: "কামিং সুন ফেসওয়াশ", next: getStep2() },
      { text: "ধন্যবাদ আপু ফিডব্যাক এর জন্য। অর্গানিক ইউজারদের জন্য আমরা সারপ্রাইজ গিফট রাখি।", label: "গিফট অফার ও ধন্যবাদ", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "সারপ্রাইজ গিফট কি হবে ভাই জানাবেন কি?" ,
      "পরের বার যখন অর্ডার করবো তখন কি ডিসকাউন্ট পাবো?" ,
      "আমার আম্মুর জন্য কিছু গিফট অর্ডার করতে চাই সামনের মাসে।",
      "ধন্যবাদ ভাই।"
    ],
    replies: [
      { text: "জি পরবর্তী অর্ডারে আপনি ৫% বিশেষ ডিসকাউন্ট পাবেন আমাদের ‘Royal’ কুপনে।", label: "৫% রয়াল কুপন", next: getStep3() },
      { text: "গিফট হিসেবে আপনাদের পছন্দের কোনো স্যাম্পল সোপ দেওয়া হবে আম্মুর জন্য।", label: "স্যাম্পল সোপ গিফট", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ওকে ভাই আমি নেক্সট মাসে নক দিচ্ছি তাহলে।" ,
      "আপনাদের প্যাকিং টাও অনেক সুন্দর ছিল।" ,
      "ধন্যবাদ হেল্প করার জন্য।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি আপু অবশ্যই। ধন্যবাদ সাথে থাকার জন্য। ভালো থাকবেন।", label: "সুস্থতা কামনা ও শেষ", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "থ্যাংক ইউ ভাই।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
