import { CustomerProfile, TreeScenarioNode } from './types';

export const asif_iqbal_v2: CustomerProfile = {
  id: "asif-161",
  name: "Asif Iqbal",
  phone: "01700112233",
  initials: "AI",
  color: "bg-blue-800",
  orderHistory: [
    { id: "ORD-161", status: "Delivered", date: "2024-04-26", items: ["Smart LED Bulb RGB"], total: "৳৮৫০" }
  ],
  issueType: "Technical",
  mood: "frustrated",
  tailMessage: "বাল্ব টা তো ওয়াইফাই এ কানেক্ট হচ্ছে না ভাই!",
  tree: {
    customer: [
      "হ্যালো। আমি আপনাদের থেকে যে স্মার্ট বাল্ব টা নিলাম সেটা অ্যাপে কানেক্ট হচ্ছে না।" ,
      "বাল্ব টা ব্লিংক করছে না পিলারিং এর জন্য।" ,
      "আমি কি সুইচ ৩ বার অন অফ করে ট্রাই করবো নাকি বাল্ব ই খারাপ?" ,
      "দ্রুত জানান।"
    ],
    replies: [
      { text: "ভাই অনুগ্রহ করে সুইচ ৫ বার অন অফ করুন বাল্ব টা ব্লিংক হওয়া পর্যন্ত।", label: "৫ বার সুইচ হ্যাক", next: getStep2() },
      { text: "জি ভাই এটি সফটওয়্যার ডিফেক্ট হতে পারে। আমরা বদলে দিচ্ছি।", label: "ডিফেক্ট এক্সচেঞ্জ বাল্ব", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "৫ বার ট্রাই করছি এখন ব্লিংক করছে কিন্তু অ্যাপ এ ডিভাইস খুঁজে পাচ্ছে না।" ,
      "কাল কি আপনি রাইডার পাঠাবেন ধানমন্ডিতে?",
      "সকাল ১০ টার মধ্যে আসলে ভালো হয়।" ,
      "জানাবেন ভাই।"
    ],
    replies: [
      { text: "জি ভাই কাল সকাল ১০টায় রাইডার নতুন একটি বাল্ব নিয়ে গেটে থাকবে।", label: "সকাল ১০টা ধানমন্ডি বাল্ব", next: getStep3() },
      { text: "আপনি কি শপে আসতে পারবেন আজ? আমরা চেক করে এখনই বদলে দিতাম।", label: "শোরুম সাপোর্ট স্মার্ট বাল্ব", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "শপে আসা সম্ভব না কাল পাঠায়েন ১০টায়।" ,
      "পুরাতন টা কি সাথে নিয়ে যাবে?",
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই রাইডার পুরাতন টা কালেক্ট করে নিবে। ধন্যবাদ হেল্প করার জন্য।", label: "কালেকশন ও শেষ বাল্ব", next: getStep4() }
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
