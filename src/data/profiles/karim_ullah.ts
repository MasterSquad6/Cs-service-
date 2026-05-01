import { CustomerProfile, TreeScenarioNode } from './types';

export const karim_ullah: CustomerProfile = {
  id: "karim-101",
  name: "Karim Ullah",
  phone: "01722334411",
  initials: "KU",
  color: "bg-emerald-600",
  orderHistory: [
    { id: "ORD-101", status: "Delayed", date: "2024-04-27", items: ["Rice 10kg", "Lentils 2kg"], total: "৳১২৫০" }
  ],
  issueType: "Late Delivery",
  mood: "stressed",
  tailMessage: "ভাই দুপুর হয়ে গেল, রান্না কি কালকে হবে?",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই আপনাদের ডেলিভারি কি আজ আসবে?",
      "সকালে আসার কথা ছিল এখন তো দুপুর ২টা বাজে।" ,
      "বাসায় মেহমান আসবে রাতে, রান্নার চাল ডাল কি বাইরে থেকে কিনে আনবো?",
      "আপনাদের রাইডারের নাম্বার টা বন্ধ পাচ্ছি কেন?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম ভাই। জ্যামের কারণে দেরি হচ্ছে, রাইডার ২০ মিনিটে পৌঁছাবে।", label: "জ্যামের অজুহাত ও ২০ মিনিট", next: getStep2() },
      { text: "অত্যন্ত দুঃখিত ভাই। রাইডারের বাইক নষ্ট হয়েছে, আমরা অন্য একজনকে পাঠিয়েছি।", label: "বাইক ফেইল ও অল্টারনেট", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "২০ মিনিটে যদি না আসে তবে কিন্তু আমি পার্সেল রিসিভ করবো না।" ,
      "প্রতিবার আপনাদের সার্ভিস কেন দেরিতে হয় ভাই?",
      "আপনার অফিসের ম্যানেজারের নাম্বার টা দিন তো একবার।" ,
      "খুব বিরক্তি লাগছে এখন।"
    ],
    replies: [
      { text: "ভাই দয়া করে একটু অপেক্ষা করুন, আমি পার্সোনালি রাইডারকে কল দিচ্ছি এখনই।", label: "পার্সোনাল কল আশ্বাস", next: getStep3() },
      { text: "ক্ষতিপূরণ হিসেবে নেক্সট অর্ডারে আমরা ১০০ টাকা ডিসকাউন্ট দিবো ভাই।", label: "১০০ টাকা প্রোমো অফার", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ডিসকাউন্ট লাগবে না ভাই, আগে জিনিস টা হাতে চাই।" ,
      "রাইডার কল দিছে মাত্র, ওনার লোকেশন তো দেখাচ্ছে ধানমন্ডি।" ,
      "আমি আছি মোহাম্মদপুরে।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই রাইডার শর্টকাট নিয়ে ৫ মিনিটে আপনার কাছে পৌঁছাবে। ধন্যবাদ।", label: "৫ মিনিট ও শেষ", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ওকে।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
