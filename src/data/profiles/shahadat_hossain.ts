import { CustomerProfile, TreeScenarioNode } from './types';

export const shahadat_hossain: CustomerProfile = {
  id: "shahadat-099",
  name: "Shahadat Hossain",
  phone: "01722883311",
  initials: "SH",
  color: "bg-blue-900",
  orderHistory: [
    { id: "ORD-099", status: "Delivered", date: "2024-04-26", items: ["Air Conditioner 1.5 Ton"], total: "৳৫০০০০" }
  ],
  issueType: "Technical",
  mood: "frustrated",
  tailMessage: "এসি ইনস্টল করার পর অনেক বিকট শব্দ করতেছে ভাই!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই আপনাদের টেকনিশিয়ান মাত্র এসি টা লাগিয়ে দিয়ে গেল উত্তরা সেক্টর ৪ এ।" ,
      "ইনস্টল হওয়ার পর চালু করতেই মেশিনে বিকট গড়গড় শব্দ শুরু হইছে।" ,
      "ইনডোর ইউনিটে অনেক কম্পন হচ্ছে।" ,
      "এটা কি আপনাদের লোক এসে এখনই ঠিক করে দিবে?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম ভাই। মেবি ইনস্ট্যান্ট কম্প্রেসার লকিং এ সমস্যা ছিল।", label: "কম্প্রেসার লক চেক", next: getStep2() },
      { text: "দুঃখিত ভাই টেকনিশিয়ান টিম এখনই বাসার কাছে আছে, আমি ফিরিয়ে পাঠাচ্ছি।", label: "টিম ফিরিয়ে পাঠানো", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "টেকনিশিয়ান দের ফোন দেন জলদি।" ,
      "এসি চালু রাখা রিক্স হয়ে গেছে শব্দে।" ,
      "আপনারা কি এটার বোর্ড চেক করে দেখবেন?" ,
      "খুব টেনশনে আছি ভাই এত টাকার এসি।"
    ],
    replies: [
      { text: "জি ভাই টিম অলরেডি আপনার বাসার গেটের বাইরে কন্টাক্ট করছে।", label: "টিম গেটে কনফার্ম", next: getStep3() },
      { text: "বোর্ড এ কোনো সমস্যা নেই ভাই, মেবি মাউন্ট এর নাট টাইট করতে হবে।", label: "মাউন্ট চেক আশ্বাস", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "জি ওনারা আসছেন আবার। চেক করতেছেন।" ,
      "আশা করি আজ ই ঠিক হয়ে যাবে।" ,
      "ধন্যবাদ দ্রুত রেসপন্স করার জন্য।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জ্বি ভাই আমরা টেকনিশিয়ানের সাথে কন্টাক্টে আছি। ঠিক হয়ে যাবে। ধন্যবাদ।", label: "টিম মনিটরিং কনফার্ম", next: getStep4() }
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
