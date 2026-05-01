import { CustomerProfile, TreeScenarioNode } from './types';

export const tasnim_jara: CustomerProfile = {
  id: "tasnim-057",
  name: "Tasnim Jara",
  phone: "01999887755",
  initials: "TJ",
  color: "bg-pink-500",
  orderHistory: [
    { id: "ORD-057", status: "Inquiry", date: "2024-04-27", items: ["Handbag"], total: "৳৩২০০" }
  ],
  issueType: "General",
  mood: "happy",
  tailMessage: "আপনাদের শপ টা কি কাল খোলা থাকবে?",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। আপনাদের যমুনা ফিউচার পার্কের আউটলেট টা কি কাল খোলা থাকবে?",
      "মে ডে উপলক্ষে কি কোনো হলিডে আছে?",
      "শপ এর ভেতর কি ক্যাশ অন ডেলিভারি এভেইলেবল?",
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। জি ম্যাম, যমুনা ফিউচার পার্কের শপ সারা বছর ই খোলা থাকে", label: "সারা বছর খোলা", next: getStep2() },
      { text: "কাল মে ডে হওয়া সত্ত্বেও আমাদের আউটলেট সকাল ১১টা থেকে রাত ৯টা খোলা", label: "মে ডে তে খোলা", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "ওহ দারুন! আমি ভাবছি সব বন্ধ থাকবে।" ,
      "আপনাদের শপ টা ঠিক কোন ফ্লোরে?" ,
      "সেকশন নাম্বার টা কি বলবেন?",
      "কাল কি কোনো অফার থাকবে?"
    ],
    replies: [
      { text: "লেভেল ৪ এ ব্লক বি এর পাশেই আমাদের শপ, বড় সাইনবোর্ড আছে।", label: "লেভেল ৪ বি ব্লক", next: getStep3() },
      { text: "কাল মে ডে তে সব আইটেমে ৫% ফিক্সড ডিসকাউন্ট আছে ম্যাম।", label: "৫% মে ডে ডিসকাউন্ট", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "৫% ডিসকাউন্ট তো অনেক ভালো!" ,
      "আমি একটা হ্যান্ডব্যাগ পছন্দ করে রাখছি ইনবক্সে।" ,
      "কাল এসে কি ওইটা কুইকলি নিতে পারবো?",
      "ধন্যবাদ ভাই।"
    ],
    replies: [
      { text: "জি আপু অবশ্যই। আপনার স্ক্রিনশট দেখালে সাথে সাথেই ডেলিভারি পাবেন। ধন্যবাদ।", label: "স্ক্রিনশট ডেলিভারি", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "জ্বি কাল আসছি তাহলে।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
