import { CustomerProfile, TreeScenarioNode } from './types';

export const mustafizur_rahman: CustomerProfile = {
  id: "mustafiz-123",
  name: "Mustafizur Rahman",
  phone: "01700998811",
  initials: "MR",
  color: "bg-blue-900",
  orderHistory: [
    { id: "ORD-123", status: "Delivered", date: "2024-04-26", items: ["Electric Kettle 1.5L"], total: "৳১২৯৯" }
  ],
  issueType: "Technical",
  mood: "stressed",
  tailMessage: "কেতলিটা তো অন হচ্ছে না ভাই, প্লাগে দিলেই ট্রিপ মারছে!",
  tree: {
    customer: [
      "হ্যালো ভাই। আপনাদের কেতলিটা আজ ট্রাই করলাম কিন্তু এটা তো অনই হচ্ছে না।" ,
      "সুইচ অন করতেই রুমের মেইন সুইচ অফ হয়ে যাচ্ছে (ট্রিপ মারছে)।" ,
      "মনে হয় তারে কোথাও শর্ট সার্কিট আছে।" ,
      "আমি কি এটা বদলে পাবো নাকি সার্ভিসিং পাঠাতে হবে?"
    ],
    replies: [
      { text: "দুঃখিত ভাই, দয়া করে আর প্লাগ করবেন না। আমরা সরাসরি বদলে দিচ্ছি।", label: "ইমিডিয়েট এক্সচেঞ্জ আশ্বাস", next: getStep2() },
      { text: "আপনার ভোল্টেজ কি চেক করেছেন? অনেক সময় লো ভোল্টেজে এমন হয়।", label: "ভোল্টেজ চেক অ্যাডভাইস", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "আমার এখানে ভোল্টেজ ঠিক আছে ভাই। অন্য কেতলি দিয়ে হচ্ছে।" ,
      "কাল কি আপনি রাইডার পাঠাবেন মিরপুর ৬ নাম্বারে?",
      "সকাল ১০ টার মধ্যে হলে সুবিধা হতো, আমি অফিসে যাই ১১ টায়।" ,
      "জানাবেন ভাই।"
    ],
    replies: [
      { text: "জি ভাই কাল সকাল ১০টায় রাইডার ফ্রেস পিস নিয়ে আপনার গেটে থাকবে।", label: "সকাল ১০টা মিরপুর ডেলিভারি", next: getStep3() },
      { text: "আপনি কি শপে আসতে পারবেন আজ? এখনই বদলে দিতাম আমরা।", label: "শোরুম এক্সচেঞ্জ অফার", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "শপে যাওয়া সম্ভব না। রাইডার পাঠান ১০টায়।" ,
      "পুরাতন টা কি রাইডার নিয়ে যাবে?",
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই রাইডার পুরাতন টা কালেক্ট করে নিবে। ধন্যবাদ হেল্প করার জন্য।", label: "কালেকশন ও শেষ", next: getStep4() }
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
