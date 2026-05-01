import { CustomerProfile, TreeScenarioNode } from './types';

export const zarin_tasnim: CustomerProfile = {
  id: "zarin-096",
  name: "Zarin Tasnim",
  phone: "01344229988",
  initials: "ZT",
  color: "bg-purple-500",
  orderHistory: [
    { id: "ORD-096", status: "Delivered", date: "2024-04-26", items: ["Window Curtains Pair"], total: "৳৩২০০" }
  ],
  issueType: "Wrong Product",
  mood: "neutral",
  tailMessage: "পর্দার ঝুল টা একটু কম হয়ে গেছে ভাই!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই পর্দা গুলো হাতে পেলাম, কালার টা ছবির মতো দারুন।" ,
      "কিন্তু আমি ৭ ফুট অর্ডার করেছিলাম মনে হয় এটা ৬ ফুট ১০ ইঞ্চি বা ৭ ফুটের চেয়ে ছোট।" ,
      "আমার জানালার নিচের দিক দিয়ে আলো আসছে।" ,
      "আপনারা কি এটা বড় করে দিতে পারবেন? নাকি এক্সচেঞ্জ করতে হবে?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। সাধারণত পর্দার ঝুল ৩-৪ ইঞ্চি কম-বেশি হয় ডিজাইনের কারণে।", label: "ডিজাইন ভেরিয়েশন এক্সকিউজ", next: getStep2() },
      { text: "জি আপু আমরা ৭ ফুটের বদলে সাড়ে ৭ ফুট কাস্টমাইজ সাইজ পাঠিয়ে দিবো কাল।", label: "সাড়ে ৭ ফুট রিপ্লেসমেন্ট", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "সাড়ে ৭ ফুট হলে তো আবার লটকে যাবে। ৮ ফুটের পর্দা কি আছে?" ,
      "আলাদা কি পেমেন্ট করতে হবে?" ,
      "ডেলিভারি চার্জ ঢাকার মধ্যে কত?" ,
      "ধন্যবাদ ভাই।"
    ],
    replies: [
      { text: "৮ ফুট পর্দার জন্য অতিরিক্ত ১০০ টাকা পার পিস লাগবে আপু।", label: "অতিরিক্ত ১০০ টাকা চার্জ", next: getStep3() },
      { text: "ঢাকার মধ্যে ডেলিভারি ফ্রি থাকবে যেহেতু আমাদের মিস্টেক ছিল আপু।", label: "ডেলিভারি ফ্রি আশ্বাস", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা ঠিক আছে ৮ ফুটের ২টা পিস কুরিয়ারে পাঠায়েন কাল।" ,
      "পুরাতন টা কি রাইডার নিয়ে যাবে?" ,
      "ধন্যবাদ হেল্প করার জন্য।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি আপু রাইডার পুরাত টা ব্যাক নিয়ে আসবে। অনেক ধন্যবাদ। ধন্যবাদ।", label: "ব্যাক কালেকশন আশ্বাস", next: getStep4() }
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
