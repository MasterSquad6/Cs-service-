import { CustomerProfile, TreeScenarioNode } from './types';

export const munni_begum: CustomerProfile = {
  id: "munni-158",
  name: "Munni Begum",
  phone: "01944550011",
  initials: "MB",
  color: "bg-red-500",
  orderHistory: [
    { id: "ORD-158", status: "Delivered", date: "2024-04-26", items: ["Organic Face Pack"], total: "৳৫৫০" }
  ],
  issueType: "Damaged",
  mood: "frustrated",
  tailMessage: "ফেস প্যাকের কৌটা টা তো ফাটা ভাই, সব গুড়া পরে গেছে!",
  tree: {
    customer: [
      "ভাই এই মাত্র আপনাদের ফেস প্যাক টা পেলাম কিন্তু কৌটার ঢাকনা ফাটা।" ,
      "সব গুড়া প্যাকেটের ভেতরে ছড়িয়ে গেছে।" ,
      "আপনারা কি এটা বদলে দিবেন কাল?" ,
      "খুব দরকার ছিল এটা ইউজ করার।"
    ],
    replies: [
      { text: "অত্যন্ত দুঃখিত আপু, ট্রানজিটে হয়তো নিচে চাপা লেগেছে। বদলে দিচ্ছি।", label: "ট্রানজিট প্রেশার এক্সচেঞ্জ", next: getStep2() },
      { text: "দয়া করে একটি ছবি ইনবক্স করবেন কি? আমরা রাইডার পাঠাচ্ছি এক্সচেঞ্জ এর জন্য।", label: "ছবির রিকোয়েস্ট ফেসপ্যাক", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "ছবি এখনই দিচ্ছি দেখেন। পুরা প্যাকেট গুড়া জুবজুবে।" ,
      "আজ বিকেলের মধ্যে কি লোক পাঠিয়ে নতুন টা দিতে পারবেন?",
      "আমার কাল গ্রামে যেতে হবে।" ,
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "জি আপু ৫টার মধ্যে নতুন ১টি প্যাক আপনার বাসায় পৌঁছে যাবে।", label: "৫টার মধ্যে হোম ডেলিভারি ফেসপ্যাক", next: getStep3() },
      { text: "আমরা এই প্যাকের পরিমাণের মূল্য বিকাশে রিফান্ড করে দিচ্ছি আপু।", label: "প্যাক রিফান্ড বিকাশ", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "রিফান্ড লাগবে না আমি প্রোডাক্ট ই নিতে চাই কালকের জন্য।" ,
      "রাইডার আসার আগে কল দিতে বইলেন।" ,
      "ধন্যবাদ ভাই।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি আপু রাইডার রওনা দিয়ে দিছে। আপনি ফ্রেশ একটা পাবেন। ধন্যবাদ।", label: "ডিসপ্যাচ ও শেষ ফেসপ্যাক", next: getStep4() }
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
