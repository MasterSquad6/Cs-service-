import { CustomerProfile, TreeScenarioNode } from './types';

export const habibullah_mansur: CustomerProfile = {
  id: "habib-080",
  name: "Habibullah Mansur",
  phone: "01755663322",
  initials: "HM",
  color: "bg-blue-900",
  orderHistory: [
    { id: "ORD-080", status: "Delivered", date: "2024-04-26", items: ["CCTV Camera Pack 4"], total: "৳২৫০০০" }
  ],
  issueType: "Technical",
  mood: "neutral",
  tailMessage: "সিসিটিভি ক্যামেরার নাইট ভিশন কাজ করছে না ভাই!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই আপনাদের ক্যামেরা সেট টা আজ ইনস্টল করলাম।",
      "দিনের বেলা ছবি দারুণ কিন্তু রাতে একদম অন্ধকার দেখাচ্ছে।" ,
      "নাইট ভিশন এর আইআর লাইট গুলা জ্বলছে না।" ,
      "রিমোট থেকে কি অন করতে হবে?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম ভাই। ক্যামেরা সেটিং থেকে ‘Auto Night Vision’ অন করুন", label: "অটো নাইট ভিশন অন", next: getStep2() },
      { text: "আপনি কি পাওয়ার সাপ্লাই ঠিকমতো দিয়েছেন? আইআর লাইটের জন্য ভোল্টেজ দরকার।", label: "ভোল্টেজ চেক অ্যাডভাইস", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "ভোল্টেজ চেক করলাম ঠিক আছে ভাই।" ,
      "সেটিং এ ও অটো করা কিন্তু তাও হচ্ছে না।" ,
      "আপনারা কি একজন এক্সপার্ট কে পাঠিয়ে চেক করাবেন নাকি আমি পাঠাবো?",
      "ক্যামেরা গুলা কি ডিফেক্টিভ?"
    ],
    replies: [
      { text: "ঠিক আছে ভাই, আগামীকাল আমাদের সাপোর্ট ইঞ্জিনিয়ার গিয়ে চেক করে দিবে ইনশাআল্লাহ", label: "সাপোর্ট ইঞ্জিনিয়ার হোম সার্ভিস", next: getStep3() },
      { text: "পিটুপি অ্যাপ টা কি ঠিকমতো আপডেট করা আছে? ওটা দেখেন একবার।", label: "অ্যাপ আপডেট চেক", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "অ্যাপ আপডেট করা আছে ভাই। ইঞ্জিনিয়ার কাল কখন আসবে বলবেন?" ,
      "আমার অফিস আছে দুপুরে।" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "সকাল ১১ টার মধ্যে ইঞ্জিনিয়ার আপনার সাথে কন্টাক্ট করবে ভাই। ধন্যবাদ।", label: "ইঞ্জিনিয়ার কন্টাক্ট কনফার্ম", next: getStep4() }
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
