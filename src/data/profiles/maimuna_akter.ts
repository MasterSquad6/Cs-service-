import { CustomerProfile, TreeScenarioNode } from './types';

export const maimuna_akter: CustomerProfile = {
  id: "maimuna-043",
  name: "Maimuna Akter",
  phone: "01944556600",
  initials: "MA",
  color: "bg-pink-400",
  orderHistory: [
    { id: "ORD-043", status: "Shipped", date: "2024-04-25", items: ["Baby Romper Set"], total: "৳১৮০০" }
  ],
  issueType: "Late Delivery",
  mood: "worried",
  tailMessage: "বাচ্চার কাপড়গুলো এখনও পেলাম না কেন?",
  tree: {
    customer: [
      "হ্যালো, আমি গত ৩ দিন আগে বাচ্চার কিছু কাপড় অর্ডার করেছিলাম।",
      "আজকের মধ্যে পাওয়ার কথা ছিল কিন্তু কোনো ফোন আসলো না।" ,
      "কাল আমার বাচ্চার জন্মদিন, এই কাপড়গুলো খুব দরকার ছিল।",
      "ট্র্যাকিং এ দেখাচ্ছে 'Out for Delivery'!"
    ],
    replies: [
      { text: "বিরূপ আবহাওয়ার কারণে রাইডার হয়তো একটু দেরি করছে, আমি চেক দিচ্ছি", label: "আবহাওয়ার অজুহাত", next: getStep2() },
      { text: "আমি সরাসরি রাইডার ইন্টারকম এ কল দিয়ে দ্রুত আসতে বলছি", label: "রাইডার ইন্টারকম কল", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "রাত ৮টা বেজে গেছে। আজ কি আসা সম্ভব?",
      "যদি কাল সকালে আসে তাহলে তো আমার হবে না।" ,
      "ফোন নাম্বার টা কি দিবেন রাইডারের?",
      "প্লিজ জলদি একটা কিছু করেন।"
    ],
    replies: [
      { text: "রাইডারের নাম্বার হলো ০১৮০০-xxxxxx, উনি ১ ঘণ্টার মধ্যেই পৌঁছাবে", label: "রাইডার নাম্বার ও সময়", next: getStep3() },
      { text: "আজ রাত ১০টার মধ্যেও যদি না পান, আমি কাল সকালে পৌঁছে দিবো", label: "সর্বোচ্চ চেষ্টা", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "এক ঘণ্টা বললে তো ৯টা বাজে।" ,
      "ঠিক আছে আমি অপেক্ষা করছি।",
      "ধন্যবাদ হেল্প করার জন্য।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "আপনার বাচ্চার জন্মদিনের অগ্রিম শুভেচ্ছা। ধন্যবাদ।", label: "জন্মদিন শুভেচ্ছা", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "থ্যাংক ইউ।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
