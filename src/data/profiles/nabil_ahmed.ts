import { CustomerProfile, TreeScenarioNode } from './types';

export const nabil_ahmed: CustomerProfile = {
  id: "nabil-126",
  name: "Nabil Ahmed",
  phone: "01711223344",
  initials: "NA",
  color: "bg-indigo-700",
  orderHistory: [
    { id: "ORD-126", status: "Delivered", date: "2024-04-26", items: ["Wireless Earbuds"], total: "৳১২৫০" }
  ],
  issueType: "Technical",
  mood: "neutral",
  tailMessage: "ভাই ডান কানের বাড টা তো চার্জ হচ্ছে না!",
  tree: {
    customer: [
      "হ্যালো। আমি আপনাদের থেকে যে ইয়ারবাড নিলাম সেটার ডান পাশের টা কাজ করছে না।" ,
      "বক্সে ভলে থাকলেও লাল বাতি জ্বলে থাকে কিন্তু চার্জ ফুল হচ্ছে না।" ,
      "বাম পাশের টা একদম ঠিক আছে।" ,
      "এটার রিপ্লেসমেন্ট এর জন্য কি করতে হবে?"
    ],
    replies: [
      { text: "ভাই অনুগ্রহ করে বাডের পিন টা একটু পরিষ্কার করে আবার বক্সে রাখুন।", label: "পিন ক্লিন অ্যাডভাইস", next: getStep2() },
      { text: "জি ভাই এটি ম্যানুফ্যাকচারিং ডিফেক্ট হতে পারে। আমরা বদলে দিচ্ছি।", label: "ডিফেক্ট ও এক্সচেঞ্জ", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "আমি পিন পরিষ্কার করছি স্পিরিট দিয়ে তাও হচ্ছে না।" ,
      "কাল সকালে কি আপনারাও লোক পাঠাবেন উত্তরায়?",
      "বিকাশে কি টাকা ব্যাক পেতে পারি?",
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "জি ভাই রাইডার কাল ১০টায় যাবে এক্সচেঞ্জ করতে। চেক করে নিবেন।", label: "কাল ১০টা উত্তরা এক্সচেঞ্জ", next: getStep3() },
      { text: "আপনার কি অন্য ব্র‍্যান্ড ট্রাই করার ইচ্ছা আছে? অপশন দিতে পারি।", label: "ব্র্যান্ড সুইচ অফার", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "অন্য ব্র্যান্ড লাগবে না এটাই ভালো ছিল যদি কাজ করতো।" ,
      "রাইডার আসার আগে কল দিতে বইলেন।" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই অবশ্যই ঠিক সময়ে পৌঁছাবে। দুঃখিত অসুবিধার জন্য।", label: "টাইমিং ও সরি", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ওকে থ্যাংক ইউ।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
