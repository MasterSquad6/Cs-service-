import { CustomerProfile, TreeScenarioNode } from './types';

export const moniruddin_khan: CustomerProfile = {
  id: "monir-114",
  name: "Moniruddin Khan",
  phone: "01722880011",
  initials: "MK",
  color: "bg-slate-800",
  orderHistory: [
    { id: "ORD-114", status: "Delivered", date: "2024-04-26", items: ["Memory Foam Pillow"], total: "৳১৫০০" }
  ],
  issueType: "Wrong Product",
  mood: "frustrated",
  tailMessage: "বালিশ টা তো অনেক শক্ত ভাই, মাথা ব্যথা করছে!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই আপনাদের মেমোরি ফোম বালিশ ইউজ করলাম ২রাত।" ,
      "আমার মাথা ঘাড়ের ব্যথার জন্য নিয়েছিলাম কিন্তু এটা তো পাথরের মতো শক্ত মনে হয়।" ,
      "রেজাল্ট তো পাচ্ছি না উল্টো ঘুম নষ্ট হয়ে গেছে।" ,
      "আপনারা কি সফট টা বদলে দিতে পারবেন? মেবি আমাকে ভুল টা পাঠাইছেন।"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। ভাই প্রথম ২-৩ দিন মেমোরি ফোম একটু এডজাস্ট হতে টাইম নেয়।", label: "ব্র্যান্ড এডজাস্টমেন্ট থিওরি", next: getStep2() },
      { text: "দুঃখিত ভাই, মেবি এটি ‘Hard’ ভার্সন চলে গেছে। আমরা ‘Soft’ টা দিচ্ছি।", label: "সফট ভার্সন এক্সচেঞ্জ", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "আমি ১ সপ্তাহ ওয়েট করতে পারবো না। আমার নেক পেইন হচ্ছে।" ,
      "কাল সকালে কি রাইডার পাঠাবেন উত্তরায়? আমি ৩টার আগে হলে অফিসে ফ্রি থাকবো।" ,
      "এক্সট্রা কি চার্জ লাগবে?" ,
      "তাড়াতাড়ি বলেন।"
    ],
    replies: [
      { text: "জি ভাই কাল ৩টার মধ্যেই রাইডার পৌঁছে যাবে। কোনো অতিরিক্ত চার্জ লাগবে না।", label: "চার্জলেস ৩টা এক্সচেঞ্জ", next: getStep3() },
      { text: "রাইডার যাওয়ার আগে আপনাকে কল দিবে। অনুগ্রহ করে প্যাকেট টা ফ্রেশ রাখবেন।", label: "প্যাকেট ফ্রেশ রিকোয়েস্ট", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "প্যাকেট টা আমার কাছেই আছে। জাস্ট ২ রাত ইউজ হইছে।" ,
      "আপনার রাইডার আসলে আমারা এটাকে দিয়া দিবো।" ,
      "ধন্যবাদ হেল্প করার জন্য।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই অবশ্যই ঠিক ৩টায় রাইডার থাকবে। ধন্যবাদ সাথে থাকার জন্য।", label: "৩টা কনফার্মেশন ও বিদায়", next: getStep4() }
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
