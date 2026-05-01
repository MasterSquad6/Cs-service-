import { CustomerProfile, TreeScenarioNode } from './types';

export const lubna_akter: CustomerProfile = {
  id: "lubna-066",
  name: "Lubna Akter",
  phone: "01722998877",
  initials: "LA",
  color: "bg-teal-500",
  orderHistory: [
    { id: "ORD-066", status: "Inquiry", date: "2024-04-27", items: ["Silk Saree Blue"], total: "৳৪৫০০" }
  ],
  issueType: "Sales",
  mood: "polite",
  tailMessage: "শাড়ির লংক কালার টা কি হবে?",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই আপনাদের যে ব্লু সিল্ক শাড়ি টা আছে সেটার ঝুলের মাপ কত?",
      "আমার হাইট ৫ ফুট ৬ ইঞ্চি, এটা কি ছোট হবে?" ,
      "ব্লাউজ পিস কি সাথে আছে?",
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। শাড়িটি প্রায় ১৩ হাত লম্বা, স্ট্যান্ডার্ড সাইজ।", label: "১৩ হাত লম্বা", next: getStep2() },
      { text: "জি আপু শাড়ির সাথে ১ গজ ব্লাউজ পিস অ্যাটাচ করা আছে।", label: "ব্লাউজ পিস সহ", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "১৩ হাত হলে তো হয়ে যাবে ইনশাআল্লাহ।" ,
      "কালার কি একদম ছবির মতোন ডিপ ব্লু হবে?" ,
      "পলিশ কি গ্লসি হবে নাকি ম্যাট?",
      "ডেলিভারি চার্জ কত?"
    ],
    replies: [
      { text: "জি একদম ছবির মতো গর্জিয়াস ডিপ ব্লু এবং সেমি-গ্লসি ফিনিশ।", label: "সেমি-গ্লসি ও ডিপ ব্লু", next: getStep3() },
      { text: "ঢাকার মধ্যে ডেলিভারি চার্জ মাত্র ৬০ টাকা। ক্যাশ অন ডেলিভারি পাবেন।", label: "৬০ টাকা ডেলিভারি", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা আমি অর্ডার করতে চাই।" ,
      "উত্তরা হাউজ বিল্ডিং এ কি কালকে ডেলিভারি দেওয়া সম্ভব?",
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি অবশ্যই, উত্তরা আমাদের রেগুলার রুট। কাল বিকালের মধ্যেই পাবেন।", label: "উত্তরা কাল বিকেল", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ওকে দিচ্ছি ঠিকানা।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
