import { CustomerProfile, TreeScenarioNode } from './types';

export const rakib_hasan: CustomerProfile = {
  id: "rakib-048",
  name: "Rakib Hasan",
  phone: "01600889900",
  initials: "RH",
  color: "bg-slate-600",
  orderHistory: [
    { id: "ORD-048", status: "Cancelled", date: "2024-04-27", items: ["Nike Air Jordan"], total: "৳১৬০০০" }
  ],
  issueType: "Stock Out",
  mood: "neutral",
  tailMessage: "জুতা টা কি আর আসবে না স্টকে?",
  tree: {
    customer: [
      "হ্যালো ভাই। এয়ার জর্ডান সিক্স টা অর্ডার করতে গিয়ে দেখি ‘Out of Stock’ দেখাচ্ছে।",
      "আমি কালও দেখলাম স্টকে ছিল।",
      "এটা কি নেক্সট সপ্তাহে আসবে?",
      "নাকি অন্য কোথাও থেকে দেখবো?"
    ],
    replies: [
      { text: "ভাই এই মডেল টা খুব ডিমান্ডিং, আমরা ১০ দিনের মধ্যে আবার আনছি", label: "১০ দিন পর স্টক", next: getStep2() },
      { text: "আপনি প্রাক-অর্ডার করে রাখলে আমরা আসলে প্রথমেই আপনাকে জানাবো", label: "প্রাক-অর্ডার অপশন", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "প্রাক-অর্ডার করলে কি পেমেন্ট ফুললি করতে হয়?" ,
      "সাইজ ৪২ কি পাওয়া যাবে শিওর?",
      "আমি কি ডিসকাউন্ট পাবো কোনো?",
      "পরের উইক এ আসলে জানাবেন।"
    ],
    replies: [
      { text: "আপনি ২ হাজার টাকা এডভান্স করে বুক করে রাখতে পারেন ৪২ সাইজ টা", label: "৳২০০০ এডভান্স", next: getStep3() },
      { text: "জি ভাই ৪২ সাইজ ই বেশি ডিমান্ড, অবশ্যই জানাবো। ধন্যবাদ।", label: "৪২ সাইজ কনফার্ম", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা আমি কাল বিকাশে সেন্ড করছি ৫০০ টাকা। বুক করে রাখেন।" ,
      "আমার নাম্বারটা কি সেভ রাখবেন?",
      "ধন্যবাদ ভাই।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি আপনার নাম্বার আমাদের ডাটাবেসে আছে। বুকিং কনফার্ম হলে মেসেজ পাবেন।", label: "ডাটাবেস সেভ", next: getStep4() }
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
