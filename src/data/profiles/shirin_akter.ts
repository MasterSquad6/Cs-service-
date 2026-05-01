import { CustomerProfile, TreeScenarioNode } from './types';

export const shirin_akter: CustomerProfile = {
  id: "shirin-075",
  name: "Shirin Akter",
  phone: "01555221144",
  initials: "SA",
  color: "bg-lime-500",
  orderHistory: [
    { id: "ORD-075", status: "Delivered", date: "2024-04-26", items: ["Herbal Tea Pack"], total: "৳৪৫০" }
  ],
  issueType: "Feedback",
  mood: "neutral",
  tailMessage: "চা এর গ্রানুয়েল গুলা অনেক বড় ভাই!",
  tree: {
    customer: [
      "হ্যালো। আমি আপনাদের থেকে হারবাল চা নিলাম।" ,
      "প্যাকেটের ওপর যেমন ছবির ড্রাইড লিফ ছিল, ভেতরে তেমন না।" ,
      "সব ডালপালা ভরা।" ,
      "এটা কি ডিরেক্ট খাওয়া যাবে?"
    ],
    replies: [
      { text: "জি এটা ১০০% ন্যাচারাল তাই কিছু ডালপালা থাকতে পারে, ছাকনি দিয়ে ছেকে নিন", label: "ছাকনি ইউজ গাইড", next: getStep2() },
      { text: "আপনি কি গোল্ডেন প্যাক টা নিয়েছেন? ওটাতে ডালপালা কম থাকে।", label: "গোল্ডেন প্যাক সাজেস্ট", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "গোল্ডেন প্যাক তো অনেক দাম।" ,
      "আমি ভাবছিলাম এটা স্মুথ হবে।" ,
      "আমি কি এটা ফেরত দিয়ে ডাস্ট চা টা নিতে পারি?",
      "বিনিময় টা কিভাবে হবে?"
    ],
    replies: [
      { text: "জি ভাই আপনি এটা ব্যাক পাঠালে আমরা হাফ প্রাইসে ডাস্ট প্যাক অফার করছি", label: "হাফ প্রাইস অফার", next: getStep3() },
      { text: "দুঃখিত ফুড আইটেম একবার সিল অপেন করলে আমরা ব্যাক নিতে পারি না।", label: "সিল অপেন রিফিউজাল", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা আপনারা তো আগেই এটা বলেন নাই।" ,
      "ঠিক আছে আমি এটাই ট্রাই করছি।" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই, আশা করি স্বাদ ভালো লাগবে। পরবর্তী বার গোল্ডেন টা ট্রাই করবেন।", label: "টেস্ট ও সাজেশন", next: getStep4() }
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
