import { CustomerProfile, TreeScenarioNode } from './types';

export const habibur_rahman: CustomerProfile = {
  id: "habib-044",
  name: "Habibur Rahman",
  phone: "01300998877",
  initials: "HR",
  color: "bg-indigo-700",
  orderHistory: [
    { id: "ORD-044", status: "Delivered", date: "2024-04-26", items: ["Smart Watch Z3"], total: "৳৩২০০" }
  ],
  issueType: "Refund",
  mood: "frustrated",
  tailMessage: "ঘড়িটা চার্জ হচ্ছে না ভাই!",
  tree: {
    customer: [
      "ভাই আপনাদের থেকে স্মার্ট ওয়াচ টা নিলাম আজ সকালে।",
      "চার্জে দিলাম ২ ঘণ্টা কিন্তু ১% ও চার্জ বাড়ে নাই!",
      "আমি কি এটা ফেরত দিয়ে টাকা ব্যাক পাবো?",
      "নাকি ওয়ারেন্টিতে পাঠাতে হবে?"
    ],
    replies: [
      { text: "আপনি কি অরিজিনাল ক্যাবল ব্যবহার করছেন? একবার চেক করুন", label: "ক্যাবল চেক", next: getStep2() },
      { text: "চিন্তা করবেন না, সমস্যা থাকলে আমরা কালই রিফান্ড করে দিবো", label: "রিফান্ড গ্যারান্টি", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "জি বক্সের ভেতরে যেটা ছিল ওটাই ইউজ করছি।" ,
      "মাঝে মাঝে অন হয় আবার অফ হয়ে যায়।" ,
      "আমার টাকা রিফান্ড ই লাগবে, আমি নতুন টা আর নিবো না।",
      "কতক্ষণ লাগবে রিফান্ড প্রসেস হতে?"
    ],
    replies: [
      { text: "আমাদের রাইডার কাল প্রোডাক্ট টা পিক করলে ১ ঘণ্টার মধ্যে রিফান্ড পাবেন", label: "২৪ ঘণ্টায় রিফান্ড", next: getStep3() },
      { text: "রিফান্ড আপনার বিকাশ বা নগদ এ সরাসরি চলে যাবে", label: "বিকাশ/নগদ রিফান্ড", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ঠিক আছে। কাল সকাল ১০ টায় রাইডার পাঠায়েন।" ,
      "ইনভয়েস টা কি লাগবে সাথে?",
      "বক্স তো একদম ফ্রেশ ই আছে।",
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "জি ইনভয়েস টার ছবি তুলে রাখবেন এবং বক্স টা রাইডার কে দিবেন। ধন্যবাদ।", label: "ইনভয়েস ফটো", next: getStep4() }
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
