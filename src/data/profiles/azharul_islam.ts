import { CustomerProfile, TreeScenarioNode } from './types';

export const azharul_islam: CustomerProfile = {
  id: "azhar-110",
  name: "Azharul Islam",
  phone: "01755221199",
  initials: "AI",
  color: "bg-teal-800",
  orderHistory: [
    { id: "ORD-110", status: "Delivered", date: "2024-04-26", items: ["Formal Leather Belt"], total: "৳১২৫০" }
  ],
  issueType: "Wrong Product",
  mood: "neutral",
  tailMessage: "বেল্টা অনেক বড় ভাই, ছিদ্র করতে হবে!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই বেল্ট টা অনেক সুন্দর, লেদারের ফিনিশিং টা দারুন।" ,
      "কিন্তু এটা আমার কোমরে অনেক বড় হচ্ছে, প্রায় ৪-৫ ইঞ্চি আলগা হয়ে থাকে।" ,
      "আপনারা কি ছিদ্র করে দিতে পারবেন শপে নিয়ে গেলে?" ,
      "নাকি কোনো এক্সচেঞ্জ পলিসি আছে ছোট সাইজের বেল্টের জন্য?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। ভাই শপে আনলে আমরা একদম ফ্রিতে ৪টি ছিদ্র করে দিবো।", label: "ফ্রি পাঞ্চিং সার্ভিস", next: getStep2() },
      { text: "আপনি চাইলে আপনার কাছাকাছি কোনো মোচি কে দিয়ে ৫ টাকা দিয়ে ছিদ্র করে নিতে পারেন।", label: "মোচি অপশন সাজেস্ট", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "মোচি দিয়ে করালে বেল্টের চামড়া নষ্ট হয়ে যায় ভাই, ফিনিশিং ভালো আসে না।" ,
      "আমি কাল বনানী অফিসে আসছি তাহলে দুপুর ২টার দিকে।" ,
      "ইনভয়েস টা কি সাথে আনতে হবে?" ,
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "জি ভাই সাথে ইনভয়েস আনলে ভালো হবে। আমাদের বনানী শোল রুমে ২টায় ডাকবেন।", label: "বনানী ২টা কনফার্ম", next: getStep3() },
      { text: "ইনভয়েস ছাড়াও সমস্যা নাই, আপনার ফোন নাম্বার দিলেই চেক পাবো।", label: "নো ইনভয়েস সাপোর্ট", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ওকে ভাই আমি কাল আসবো।" ,
      "আপনাদের সার্ভিস টা অনেক কো-অপারেটিভ।" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই অবশ্যই আসবেন। কাল দেখা হবে। ধন্যবাদ।", label: "অপেক্ষা করছি ও শেষ", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ধন্যবাদ ভাই।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
