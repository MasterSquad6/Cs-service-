import { CustomerProfile, TreeScenarioNode } from './types';

export const tania_sultana: CustomerProfile = {
  id: "tania-131",
  name: "Tania Sultana",
  phone: "01300994455",
  initials: "TS",
  color: "bg-orange-500",
  orderHistory: [
    { id: "ORD-131", status: "Delivered", date: "2024-04-26", items: ["Baby Lotions Pack"], total: "৳১২৫০" }
  ],
  issueType: "Damage",
  mood: "worried",
  tailMessage: "লোশনের সিল টা ছেড়া ভাই, বাচ্চা ইউজ করবে রিস্ক ই তো!",
  tree: {
    customer: [
      "হ্যালো। আমি আজ আপনাদের থেকে বেবি লোশন এর ৩টা প্যাক নিলাম।" ,
      "একটা প্যাকের সিল একদম ছেড়া এবং মুখ খোলা মনে হচ্ছে।" ,
      "বাচ্চার স্কিন সেনসিটিভ, খোলা লোশন ইউজ করানো কি ঠিক হবে?" ,
      "আপনারা কি এটা ফ্রেশ পিস পাঠিয়ে বদলে দিতে পারবেন কাল সকালে?"
    ],
    replies: [
      { text: "অত্যন্ত দুঃখিত আপু, রাইডার হয়তো চেক করতে গিয়ে ছিড়েছে। বদলে দিচ্ছি।", label: "রাইডার এরর ও এক্সচেঞ্জ", next: getStep2() },
      { text: "জি আপু কাল সকালেই আমরা ১টি নতুন ফ্রেশ সিলড প্যাক আপনার বাসায় পাঠাবো।", label: "সকাল ১০টা প্যাক ড্রপ", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "সকাল ১০ টার মধ্যে আসলে ভালো। রাইডারকে একটু জলদি আসতে বোলায়েন।" ,
      "টাকা কি আগের টাতেই হবে নাকি বেশি লাগবে?",
      "আপনার অফিসের ঠিকানা টা কি বনানীতে?" ,
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "পেমেন্ট আগেরটাই আপু। কোনো অতিরিক্ত পেমেন্ট লাগবে না। সরি।", label: "সেম প্রাইস নো এক্সট্রা", next: getStep3() },
      { text: "অফিস বনানীতেই, রাইডার গেটে কল দিলে শুধু প্যাকেট হ্যান্ডওভার করবেন।", label: "প্যাকেট হ্যান্ডওভার গাইড", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা ঠিক আছে ১০টার জন্য ওয়েট করছি।" ,
      "নতুন প্যাক টা যেন অবশ্যই সিল করা থাকে।" ,
      "ধন্যবাদ ভাই।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি আপু আমরা ৩ বার চেক করে কাল পাঠাচ্ছি। অনেক ধন্যবাদ। ধন্যবাদ।", label: "চেক ও বিদায়", next: getStep4() }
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
