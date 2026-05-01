import { CustomerProfile, TreeScenarioNode } from './types';

export const nuruddin_ahmed: CustomerProfile = {
  id: "nur-052",
  name: "Nuruddin Ahmed",
  phone: "01555449922",
  initials: "NA",
  color: "bg-lime-700",
  orderHistory: [
    { id: "ORD-052", status: "Inquiry", date: "2024-04-27", items: ["Face Masks 50pcs"], total: "৳৫০০০" }
  ],
  issueType: "Sales",
  mood: "polite",
  tailMessage: "পাইকারি রেটে ২০০ প্যাকেট মাস্ক লাগবে ভাই।",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। আপনাদের এন৯৫ মাস্ক কি পাইকারি পাওয়া যাবে?",
      "আমার একটা এনজিও এর জন্য প্রায় ২০০ প্যাকেট লাগবে।" ,
      "রেট কি রাখা যাবে?",
      "ঢাকার বাইরে কি পাঠানো যাবে?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম ভাই। ২০০ প্যাকেটের জন্য আমরা ১০% ডিসকাউন্ট দিতে পারবো", label: "১০% পাইকারি ছাড়", next: getStep2() },
      { text: "জি ভাই, কুরিয়ার সার্ভিস এর মাধ্যমে আমরা সারা দেশেই ইমারজেন্সি ডেলিভারি দেই", label: "কুরিয়ার সার্ভিস", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "১০% একটু কম হয়ে যায় ভাই। আরেকটু কি কমানো যায় না?" ,
      "আমাদের অনেক গুলা লাগবে ইনফিউচার এ।" ,
      "পেমেন্ট কি ক্যাশ অন ডেলিভারি দেওয়া যাবে ঢাকার বাইরে?",
      "আপনার অফিসের ঠিকানা টা দিলে ভালো হতো।"
    ],
    replies: [
      { text: "ঢাকার বাইরে ৫০% এডভান্স করতে হবে বাকিটা কুরিয়ারে ক্যাশ অন ডেলিভারি", label: "৫০% এডভান্স কন্ডিশন", next: getStep3() },
      { text: "আমাদের অফিস পুরান পল্টনে, লিফটের ৪। আপনি সরাসরি আসতে পারেন।", label: "পল্টন অফিস ঠিকানা", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা আমি কাল দুপুরে আসছি আপনার অফিসে।" ,
      "স্যাম্পল কি দেখা যাবে?" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই অবশ্যই স্যাম্পল দেখে অর্ডার করতে পারবেন। ধন্যবাদ।", label: "স্যাম্পল এভেইলেবল", next: getStep4() }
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
