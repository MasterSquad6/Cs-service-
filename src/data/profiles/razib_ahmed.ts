import { CustomerProfile, TreeScenarioNode } from './types';

export const razib_ahmed: CustomerProfile = {
  id: "razib-159",
  name: "Razib Ahmed",
  phone: "01755228833",
  initials: "RA",
  color: "bg-blue-600",
  orderHistory: [
    { id: "ORD-159", status: "Delivered", date: "2024-04-26", items: ["Bluetooth Headset"], total: "৳১২৫০" }
  ],
  issueType: "Technical",
  mood: "frustrated",
  tailMessage: "ভাই হেডসেট টা চার্জ হচ্ছে না, জাস্ট চার্জিং লোগো এসে আটকে আছে!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই আপনাদের হেডসেট টা আজ চার্জে দিলাম ১ ঘণ্টা।" ,
      "চার্জ ১০০% দেখাচ্ছে না, জাস্ট ১টা লাল বাতি জ্বলে আছে কিন্তু অন হচ্ছে না।" ,
      "প্যাকেজিং টা ছেড়া ছিল যখন হাতে পাই।" ,
      "আপনারা কি ফ্রেশ একটা পাঠাতে পারবেন?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। ভাই এটা মেবি ব্যাটারি ক্র্যাশ করেছে। বদলে দিচ্ছি।", label: "ব্যাটারি ক্র্যাশ এক্সচেঞ্জ", next: getStep2() },
      { text: "দয়া করে হেডসেট টা ১০ মিনিট চার্জ ছাড়া রেখে আবার ট্রাই করুন ভাই।", label: "১০ মিনিট রিসেট ট্রাই", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "আমি রিসেট ট্রাই করছি কাজ হচ্ছে না।" ,
      "কাল কি আপনি রাইডার পাঠাবেন ধানমন্ডিতে?",
      "সকাল ১০ টার মধ্যে আসলে ভালো হয়।" ,
      "জানাবেন ভাই।"
    ],
    replies: [
      { text: "জি ভাই কাল সকাল ১০টায় রাইডার নতুন একটি হেডসেট নিয়ে গেটে থাকবে।", label: "১০টা ধানমন্ডি কনফার্ম", next: getStep3() },
      { text: "আপনি কি শপে আসতে পারবেন আজ? আমরা চেক করে এখনই বদলে দিতাম।", label: "শোরুম রিকোয়েস্ট হেডসেট", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "শাপে আসতে পারবো না কাল পাঠায়েন ১০টায়।" ,
      "পুরাতন টা কি সাথে নিয়ে যাবে?",
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই রাইডার পুরাতন টা কালেক্ট করে নিবে। ধন্যবাদ হেল্প করার জন্য।", label: "কালেকশন ও শেষ হেডসেট", next: getStep4() }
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
