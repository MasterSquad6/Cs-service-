import { CustomerProfile, TreeScenarioNode } from './types';

export const azizul_haque: CustomerProfile = {
  id: "aziz-078",
  name: "Azizul Haque",
  phone: "01344558877",
  initials: "AH",
  color: "bg-gray-800",
  orderHistory: [
    { id: "ORD-078", status: "Inquiry", date: "2024-04-27", items: ["Office Chair Ergonomic"], total: "৳৮৫০০" }
  ],
  issueType: "Sales",
  mood: "polite",
  tailMessage: "চেয়ার টা কাল দুপুরে কি ডেলিভারি দেওয়া যাবে?",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। আমি আপনাদের আর্কিটেক্ট চেয়ার টা অর্ডার করতে চাই।",
      "অফিসে অনেকক্ষণ বসে থাকতে হয় তাই ব্যাক সাপোর্ট টা কেমন সেটা জানা দরকার।" ,
      "কাল দুপুরের মধ্যে কি তেজগাঁওয়ে ডেলিভারি পাওয়া যাবে?",
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। এটাতে ডাবল লেয়ার কটি সাপোর্ট আছে, বসতে আরামদায়ক।", label: "ডাবল লেয়ার সাপোর্ট", next: getStep2() },
      { text: "জি ভাই তেজগাঁও এ আমাদের কাল দুপুরে ১টি ডেলিভারি আছে, সাথে আপনারটাও যাবে।", label: "তেজগাঁও দুপুর ডেলিভারি", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "দারুন! পেমেন্ট কি ডেলিভারির সময় করলে হবে?" ,
      "চেয়ারটা কি এসেম্বল করা থাকবে নাকি রাইডার করে দিবে?" ,
      "রং কি শুধু কালো আছে?",
      "ধন্যবাদ ভাই।"
    ],
    replies: [
      { text: "জি ক্যাশ অন ডেলিভারি দেওয়া যাবে। রাইডার ডোর টু ডোর এসেম্বল করে দিবে।", label: "ডোর টু ডোর এসেম্বল", next: getStep3() },
      { text: "বর্তমানে কালো এবং গ্রে এই দুইটা রং স্টকে আছে ভাই।", label: "কালো ও গ্রে স্টক", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "গ্রে কালার টা পাঠিয়ে দিয়েন।" ,
      "অর্ডারের নাম: আজিজুল হক।" ,
      "ঠিকানা টা ইনবক্স করছি।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জ্বি ভাই গ্রে কালার ই বুক করছি। তেজগাঁওয়ে কাল দেখা হবে ইনশাআল্লাহ। ধন্যবাদ।", label: "গ্রে বুকিং কনফার্ম", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ওকে ভাই আসসালামু আলাইকুম।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
