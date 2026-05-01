import { CustomerProfile, TreeScenarioNode } from './types';

export const tamim_chowdhury: CustomerProfile = {
  id: "tamim-063",
  name: "Tamim Chowdhury",
  phone: "01944332211",
  initials: "TC",
  color: "bg-blue-800",
  orderHistory: [
    { id: "ORD-063", status: "Active", date: "2024-04-27", items: ["Streaming Subscription"], total: "৳৯৯" }
  ],
  issueType: "Subscription",
  mood: "neutral",
  tailMessage: "আমার মেম্বারশিপ টা ক্যান্সেল করতে চাই ভাই।",
  tree: {
    customer: [
      "ভাই আমি আপনাদের ওটিটি প্ল্যাটফর্মের সাবস্ক্রিপশন টা গত মাসে নিয়েছিলাম।",
      "আগামী মাস থেকে আর রিনিউ করতে চাচ্ছি না।" ,
      "অটো-ডেবিট কিভাবে অফ করবো বিকাশ থেকে?",
      "আমার পেমেন্ট হিস্টোরিতে কোনো অপশন পাচ্ছি না।"
    ],
    replies: [
      { text: "ভাই আপনি বিকাশ অ্যাপের 'লিংকড অ্যাকাউন্ট' থেকে এটা অফ করতে পারবেন", label: "বিকাশ অ্যাপ গাইড", next: getStep2() },
      { text: "অত্যন্ত দুঃখিত ভাই, কোনো সমস্যার কারণে কি আপনি সার্ভিসটি অফ করছেন?", label: "ফিডব্যাক ইকুয়ারি", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "না ভাই, সার্ভিস ভালোই ছিল। জাস্ট আমার পরীক্ষা সামনে তাই টাইম পাই না।" ,
      "বিকাশ অ্যাপে খুঁজে পাচ্ছি না। আপনারা কি ম্যানুয়ালি অফ করে দিবেন?",
      "এই মাসের পেমেন্ট তো অলরেডি নিয়ে নিছে।" ,
      "অফ হলে কি কনফার্মেশন মেসেজ আসবে?"
    ],
    replies: [
      { text: "জ্বি ভাই আমি সিস্টেম থেকে রিকোয়েস্ট পাঠিয়ে দিচ্ছি, আপনি একটা ওটিপি পাবেন", label: "সিস্টেম ওটিপি সেন্ড", next: getStep3() },
      { text: "আপনি চাইলে আমরা আপনার মেম্বারশিপ টা পজ করে রাখতে পারি ১ মাসের জন্য", label: "মেম্বারশিপ পজ অফার", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "পজ কি ২ মাসের জন্য রাখা যাবে? আগস্টে আমার পরীক্ষা শেষ হবে।" ,
      "তাহলে সুবিধা হতো আমার।" ,
      "ধন্যবাদ ভাই।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জ্বি ভাই, আমি ২ মাসের জন্য পজ সেট করে দিয়েছি। পরীক্ষার জন্য শুভকামনা।", label: "২ মাস পজ কনফার্ম", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ওকে অনেক ধন্যবাদ ভাই।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
