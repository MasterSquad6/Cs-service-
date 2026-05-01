import { CustomerProfile, TreeScenarioNode } from './types';

export const mita_chowdhury: CustomerProfile = {
  id: "mita-142",
  name: "Mita Chowdhury",
  phone: "01911445566",
  initials: "MC",
  color: "bg-pink-500",
  orderHistory: [
    { id: "ORD-142", status: "Delivered", date: "2024-04-26", items: ["Cotton Apron Set"], total: "৳৮৫০" }
  ],
  issueType: "Wrong Product",
  mood: "neutral",
  tailMessage: "অ্যাপ্রনটা তো অনেক বড় ভাই, এটা কি XL সাইজ?",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই অ্যাপ্রন টা হাতে পেলাম কিন্তু এটা তো অনেক বড়।" ,
      "আমি চাচ্ছিলাম মিডিয়াম সাইজ কিন্তু আপনারা পাঠিয়েছেন এক্স এল।" ,
      "এটা তো পরলে ঝুলে থাকে অনেক।" ,
      "আপনারা কি এম সাইজ বদলে দিতে পারবেন?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। আপু আমাদের মিডিয়াম সাইজ আজই স্টকে আসছে, বদলে দিবো।", label: "মিডিয়াম স্টক কনফার্ম", next: getStep2() },
      { text: "দুঃখিত আপু মিস্টেক হয়েছে। আপনি চাইলে দর্জি দিয়ে অল্টার করে নিতে পারেন।", label: "অল্টার করার সাজেশন", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "অল্টার করলে ফিনিশিং নষ্ট হয়ে যাবে। বদলে দিলেই বেটার।" ,
      "কবে পাঠাবেন রাইডার বনানীতে?",
      "ডেলিভারি চার্জ কি আবার লাগবে?" ,
      "জানাবেন।"
    ],
    replies: [
      { text: "জি আপু কাল দুপুর ১ টায় রাইডার গিয়ে বদলে দিয়ে আসবে। চার্জ ফ্রি।", label: "কাল ১টা বনানী এক্সচেঞ্জ", next: getStep3() },
      { text: "রাইডার যাওয়ার আগে কল দিবে। দয়া করে প্যাকেট টা ফ্রেশ রাখবেন।", label: "প্যাকেট ফ্রেশ রিকোয়েস্ট", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ঠিক আছে আমি ১টার জন্য ওয়েট করবো।" ,
      "ধন্যবাদ হেল্প করার জন্য।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি আপু অবশ্যই। ধন্যবাদ আমাদের সাথে থাকার জন্য।", label: "ধন্যবাদ ও শেষ", next: getStep4() }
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
