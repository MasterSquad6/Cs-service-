import { CustomerProfile, TreeScenarioNode } from './types';

export const kamruzzaman: CustomerProfile = {
  id: "kamru-087",
  name: "Kamruzzaman",
  phone: "01755112233",
  initials: "KZ",
  color: "bg-teal-700",
  orderHistory: [
    { id: "ORD-087", status: "Delivered", date: "2024-04-26", items: ["Laptop Battery HP"], total: "৳১৮৫০" }
  ],
  issueType: "Technical",
  mood: "frustrated",
  tailMessage: "ভাই ব্যাটারি তো চার্জই থাকে না ১ ঘণ্টাও!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই আপনাদের থেকে ল্যাপটপের ব্যাটারি নিলাম কালকে।",
      "১০০% চার্জ দিয়ে মাত্র ৩০-৪০ মিনিট ইউজ করতে পারি তারপরই বন্ধ হয়ে যায়।" ,
      "সাইটে লেখা ছিল ২-৩ ঘণ্টা ব্যাকআপ দিবে কিন্তু এটা তো একদম যাচ্ছেতাই।" ,
      "আমি কি এটা রিপ্লেস পাবো নাকি টাকা ফেরত দিবেন?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম ভাই। আপনার ল্যাপটপের মডেল নাম্বারটা কি একবার চেক করবেন?", label: "মডেল চেক রিকোয়েস্ট", next: getStep2() },
      { text: "দুঃখিত ভাই, ব্যাটারি কালিব্রেট হতে ২-৩বার ফুল চার্জ/ডিসচার্জ প্রয়োজন হয়।", label: "কালিব্রেশন গাইড", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "আমি ৩ বার ফুল চার্জ-ডিসচার্জ করছি ভাই। কোনো উন্নতি নাই।" ,
      "আমার ওল্ড ব্যাটারিও এর থেকে ভালো ব্যাকআপ দিতো।" ,
      "কাল কি আপনি রাইডার পাঠাবেন এটা নিয়ে যাওয়ার জন্য?",
      "খুব জরুরি কাজ ছিল ভাই, ফেঁসে গেছি।"
    ],
    replies: [
      { text: "ঠিক আছে ভাই আমাদের স্টকের লাস্ট ১টি পিস আছে। কাল বদলে দিচ্ছি।", label: "কালই রিপ্লেসমেন্ট", next: getStep3() },
      { text: "আপনি চাইলে পেমেন্ট রিফান্ড করে দিতে পারি ১ ঘণ্টার মধ্যে ভাই।", label: "দ্রুত রিফান্ড অফার", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "রিপ্লেসমেন্ট ই লাগবে, এইচপি ব্যাটারি অন্য কোথাও পাচ্ছি না।" ,
      "সকাল ১০ টার মধ্যে রাইডার পাঠায়েন।" ,
      "ধন্যবাদ হেল্প করার জন্য।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই সকাল ১০টায় রাইডার আপনার লোকেশনে কল দিবে। ধন্যবাদ।", label: "সকাল ১০টা আশ্বাস", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ওকে ভাই।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
