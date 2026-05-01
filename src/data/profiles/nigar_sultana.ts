import { CustomerProfile, TreeScenarioNode } from './types';

export const nigar_sultana: CustomerProfile = {
  id: "nigar-041",
  name: "Nigar Sultana",
  phone: "01722339900",
  initials: "NS",
  color: "bg-purple-500",
  orderHistory: [
    { id: "ORD-041", status: "Delivered", date: "2024-04-26", items: ["Eyeshadow Palette"], total: "৳১২৫০" }
  ],
  issueType: "Damaged",
  mood: "angry",
  tailMessage: "প্যালেটটা একদম গুঁড়ো হয়ে এসেছে!",
  tree: {
    customer: [
      "ভাই আমি আপনাদের থেকে যে আইশ্যাডো প্যালেট নিলাম, সেটা তো পুরো ভেঙে গেছে!",
      "প্যাকেট খোলার পর দেখি সব কালার মিক্স হয়ে আছে।",
      "ডেলিভারি ম্যান কি এটা ফেলে দিয়েছিল?",
      "আমি কি এটার রিপ্লেসমেন্ট পাবো?"
    ],
    replies: [
      { text: "অত্যন্ত দুঃখিত ম্যাম, ট্রানজিটে হয়তো প্রেসার পড়েছে। আমরা বদলে দিচ্ছি", label: "রিপ্লেসমেন্ট অফার", next: getStep2() },
      { text: "দয়া করে ভাঙা প্যালেটের একটা ছবি দিবেন কি?", label: "ছবির রিকোয়েস্ট", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "ছবি এখনই দিচ্ছি চ্যাটে। দেখেন।" ,
      "আমি কাল পরশু একটা দাওয়াতে যাবো, তার আগে কি নতুন একটা পাবো?",
      "নাকি টাকা ফেরত দিবেন?",
      "আপনাদের প্যাকিং আরও শক্ত হওয়া উচিত ছিল।"
    ],
    replies: [
      { text: "আমি কাল সকালেই আপনার বাসায় নতুন একটি প্যালেট পাঠিয়ে দিচ্ছি", label: "কাল সকালেই ডেলিভারি", next: getStep3() },
      { text: "আপনি চাইলে আমরা পুরো টাকাটা বিকাশে রিফান্ড করে দিচ্ছি", label: "পূর্ণ রিফান্ড", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "টাকা লাগবে না, আমার প্যালেটটাই লাগবে।" ,
      "কাল কয়টার মধ্যে আসবে? আমি তো ১২টার পর বাসায় থাকবো না।",
      "রাইডারের নাম্বার কি দিবেন?",
      "ধন্যবাদ দ্রুত রেসপন্স করার জন্য।"
    ],
    replies: [
      { text: "সকাল ১১টার মধ্যে ইনশাআল্লাহ রাইডার আপনার বাসায় থাকবে", label: "১১টার টার্গেট", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ঠিক আছে। ১১টার মধ্যে পাঠায়েন।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
