import { CustomerProfile, TreeScenarioNode } from './types';

export const sabina_yeasmin: CustomerProfile = {
  id: "sabina-124",
  name: "Sabina Yeasmin",
  phone: "01822331100",
  initials: "SY",
  color: "bg-purple-600",
  orderHistory: [
    { id: "ORD-124", status: "Delivered", date: "2024-04-26", items: ["Cotton Salwar Kameez"], total: "৳১৮৫০" }
  ],
  issueType: "Wrong Product",
  mood: "neutral",
  tailMessage: "কালার টা ছবির সাথে মিলছে না ভাই, এটা কি ডিপ ব্লু?",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই আপনাদের ড্রেস টা হাতে পেলাম কিন্তু কালার টা তো আলাদা।" ,
      "ছবিতে ছিল নেভি ব্লু আর এটা পুরাই কালো মনে হচ্ছে।" ,
      "ফেব্রিক টাও অনেক পাতলা মনে হচ্ছে ছবির চেয়ে।" ,
      "আমি কি এটা চেঞ্জ করতে পারবো?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। আপু লাইটিং এর কারণে ছবির সাথে ১৯-২০ হতে পারে।", label: "লাইটিং এক্সকিউজ", next: getStep2() },
      { text: "জি আপু আমাদের কাছে রয়্যাল ব্লু একটি পিস আছে, বদলে দিচ্ছি কাল।", label: "রয়্যাল ব্লু এক্সচেঞ্জ", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "রয়্যাল ব্লু টার একটা রিয়েল ছবি দিবেন মেসেঞ্জারে?" ,
      "ডেলিভারি চার্জ কি আবার দিতে হবে?",
      "আপনার অফিসের ঠিকানা টা কি বনানীতে?" ,
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "জি ইনবক্সে রিয়েল পিক দিচ্ছি। এক্সচেঞ্জ এর জন্য ঢাকার মধ্যে চার্জ ফ্রি।", label: "রিয়েল পিক ও ফ্রি শিপিং", next: getStep3() },
      { text: "অফিস বনানীতেই, আপনি কাল দুপুর ২টার পরে আসতে পারেন।", label: "বনানী অফিস লোকেশন", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা ছবি দেখি আগে। পছন্দ হলে কাল বিকেলে আসবো বদলে নিতে।" ,
      "ধন্যবাদ ভাই।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জ্বি আপু ছবি পাঠিয়েছি। দেখে জানান। ধন্যবাদ।", label: "ছবি চেক ও বিদায়", next: getStep4() }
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
