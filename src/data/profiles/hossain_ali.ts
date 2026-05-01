import { CustomerProfile, TreeScenarioNode } from './types';

export const hossain_ali: CustomerProfile = {
  id: "hossain-157",
  name: "Hossain Ali",
  phone: "01722883300",
  initials: "HA",
  color: "bg-blue-900",
  orderHistory: [
    { id: "ORD-157", status: "Delivered", date: "2024-04-26", items: ["Smart TV Remote"], total: "৳৩৫০" }
  ],
  issueType: "Technical",
  mood: "frustrated",
  tailMessage: "রিমোট টা তো কানেক্ট হচ্ছে না ভাই, লাল বাতি জ্বলছে শুধু!",
  tree: {
    customer: [
      "হ্যালো। আমি আপনাদের থেকে যে রিমোট টা নিলাম সেটা টিভিতে কাজ করছে না।" ,
      "প্যায়ারিং মোডে ধরলে লাল বাতি জ্বলছে কিন্তু টিভিতে কোনো রেসপন্স নাই।" ,
      "আমি কি ব্যাটারি চেঞ্জ করে দেখবো নাকি এটা ফেরত নিবেন?" ,
      "দ্রুত জানান।"
    ],
    replies: [
      { text: "ভাই অনুগ্রহ করে 'Home' ও 'Back' বাটন ৫ সেকেন্ড ধোরুন প্যায়ারিং এর জন্য।", label: "প্যায়ারিং কী হ্যাক", next: getStep2() },
      { text: "জি ভাই এটি সেন্সর ডিফেক্ট হতে পারে। আমরা কাল বদলে দিচ্ছি।", label: "সেন্সর ডিফেক্ট এক্সচেঞ্জ রিমোট", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "আমি বাটন চেপে ধরছি তাও কানেক্ট হচ্ছে না।" ,
      "কাল কি আপনি রাইডার পাঠাবেন ধানমন্ডিতে?",
      "সকাল ১০ টার মধ্যে আসলে ভালো হয়।" ,
      "জানাবেন ভাই।"
    ],
    replies: [
      { text: "জি ভাই কাল সকাল ১০টায় রাইডার নতুন একটি রিমোট নিয়ে গেটে থাকবে।", label: "সকাল ১০টা ধানমন্ডি রিমোট", next: getStep3() },
      { text: "আপনি কি শপে আসতে পারবেন আজ? আমরা চেক করে এখনই বদলে দিতাম।", label: "শোরুম সাপোর্ট রিমোট", next: getStep3() }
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
      { text: "জি ভাই রাইডার পুরাতন টা কালেক্ট করে নিবে। ধন্যবাদ হেল্প করার জন্য।", label: "কালেকশন ও শেষ রিমোট", next: getStep4() }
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
