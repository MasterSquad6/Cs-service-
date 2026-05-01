import { CustomerProfile, TreeScenarioNode } from './types';

export const shaila_sharmin: CustomerProfile = {
  id: "shaila-045",
  name: "Shaila Sharmin",
  phone: "01555112233",
  initials: "SS",
  color: "bg-amber-500",
  orderHistory: [
    { id: "ORD-045", status: "Inquiry", date: "2024-04-27", items: ["Wooden Dining Table"], total: "৳২৫০০০" }
  ],
  issueType: "Sales",
  mood: "polite",
  tailMessage: "ডাইনিং টেবিল এর সঠিক সাইজ টা লাগবে।",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। আপনাদের ৪ সিটার ডাইনিং টেবিল টার লম্বা চওড়া কত ইঞ্চি?",
      "আমার রুমটা একটু ছোট, তাই সঠিক মাপ টা জরুরি।" ,
      "আপনারা কি কাস্টমাইজ সাইজ করে দেন?",
      "ডেলিভারি চার্জ ঢাকার মধ্যে কত?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। টেবিলটির মাপ ৪৮x৩০ ইঞ্চি। আমাদের রেডি কালেকশন", label: "৪৮x৩০ ইঞ্চি মাপ", next: getStep2() },
      { text: "ঢাকার মধ্যে ডেলিভারি চার্জ মাত্র ৫০০ টাকা ফিটিং চার্জ সহ", label: "৫০০ টাকা শিপিং", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "৪৮ ইঞ্চি হলে তো হয়ে যাবে ইনশাআল্লাহ।" ,
      "কাঠটা কি মেহগনি নাকি সেগুন?" ,
      "পলিশ কি ম্যাট ফিনিশ নাকি গ্লসি?",
      "আমি কি শোরুম এ এসে দেখতে পারি?"
    ],
    replies: [
      { text: "এটা মেহগনি কাঠ এবং গ্লসি ল্যাকার পলিশ। অনেক গর্জিয়াস লুক", label: "মেহগনি গ্লসি ল্যাকার", next: getStep3() },
      { text: "আমাদের শোরুম পান্থপথে, সকাল ১০ টা থেকে রাত ৮ টা খোলা", label: "শোরুম লোকেশন পান্থপথ", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা কাল আসবো ইনশাআল্লাহ।",
      "শোরুমে কি সব কালেকশন এভেইলেবল আছে?",
      "ধন্যবাদ হেল্প করার জন্য।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ম্যাম, অবশ্যই পাবেন। দেখা হবে। ধন্যবাদ।", label: "দেখা হবে", next: getStep4() }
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
