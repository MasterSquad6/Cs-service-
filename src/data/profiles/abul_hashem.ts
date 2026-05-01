import { CustomerProfile, TreeScenarioNode } from './types';

export const abul_hashem: CustomerProfile = {
  id: "hashem-121",
  name: "Abul Hashem",
  phone: "01788776655",
  initials: "AH",
  color: "bg-slate-700",
  orderHistory: [
    { id: "ORD-121", status: "Delivered", date: "2024-04-27", items: ["Beef Biryani 2:1"], total: "৳৪৫০" }
  ],
  issueType: "Wrong Product",
  mood: "angry",
  tailMessage: "ভাই আমি বিফ বিরিয়ানি চাইছি, আপনারা দিছেন চিকেন!",
  tree: {
    customer: [
      "হ্যালো, আপনাদের বিরিয়ানি মাত্র আসলো। আমি তো অর্ডার দিছিলাম বিফ বিরিয়ানি।",
      "প্যাকেট খুলে দেখি চিকেন বিরিয়ানি! এটা কেমন সার্ভিস ভাই?",
      "আমার গেস্টরা বিফ ছাড়া খায় না।" ,
      "আপনার ডেলিভারি ম্যান তো চলে গেছে অলরেডি।"
    ],
    replies: [
      { text: "অত্যন্ত দুঃখিত ভাই। রাইডারের মিস্টেক হয়েছে। আমি এখনই বিফ পাঠিয়ে দিচ্ছি।", label: "বিফ বিরিয়ানি রি-শিপ", next: getStep2() },
      { text: "ভাই চিকেন টা কি আপনি রাখবেন? আমরা অর্ধেক টাকা রিফান্ড দিয়ে দিচ্ছি।", label: "অর্ধেক টাকা রিফান্ড অফার", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "চিকেন রাখা যাবে না ভাই। বিফ ই লাগবে।" ,
      "কতক্ষণ লাগবে পাঠাতে? মেহমানরা কিন্তু বসে আছে।" ,
      "রাইডার কি আবার ২০ টাকা চার্জ নিবে?",
      "জবাবে দেরি করবেন না।"
    ],
    replies: [
      { text: "জি না ভাই ডেলিভারি চার্জ একদম ফ্রি। ২০ মিনিটের মধ্যে রাইডার যাচ্ছে।", label: "২০ মিনিট ও ফ্রি শিপিং", next: getStep3() },
      { text: "দুঃখিত ভাই, রান্না হচ্ছে। ৩০ মিনিট সময় লাগবে সর্বোচ্চ।", label: "৩০ মিনিট ওয়েট টাইম", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "৩০ মিনিট অনেক বেশি হয়ে যায়। তাও পাঠান জলদি।" ,
      "রাইডার আসার আগে কল দিতে বইলেন।" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই রাইডার ৫ মেনেই রওনা হবে। আবারো ক্ষমা চেয়ে নিচ্ছি।", label: "রওনা ও কনফার্ম", next: getStep4() }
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
