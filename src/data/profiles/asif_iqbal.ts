import { CustomerProfile, TreeScenarioNode } from './types';

export const asif_iqbal: CustomerProfile = {
  id: "asif-147",
  name: "Asif Iqbal",
  phone: "01722883399",
  initials: "AI",
  color: "bg-blue-800",
  orderHistory: [
    { id: "ORD-147", status: "Delivered", date: "2024-04-26", items: ["Bluetooth Speakers"], total: "৳১৫০০" }
  ],
  issueType: "Technical",
  mood: "frustrated",
  tailMessage: "স্পিকারের সাউন্ড ফেটে যাচ্ছে ভাই, বেস একদমই নেই!",
  tree: {
    customer: [
      "হ্যালো। আমি আজ আপনাদের থেকে স্পিকার টা নিলাম কিন্তু সাউন্ড কোয়ালিটি খুব বাজে।" ,
      "ভলিউম ৫০% এর উপরে দিলেই করকর শব্দ হচ্ছে।" ,
      "এটা কি আপনারা চেক করে পাঠিয়েছিলেন? আমি খুব আপসেট।" ,
      "আমি কি এটা বদলে পাবো?"
    ],
    replies: [
      { text: "অত্যন্ত দুঃখিত ভাই, মেবি ইকুয়ালাইজার এ মিস্টেক ছিল। বদলে দিচ্ছি।", label: "ইকুয়ালাইজার এরর এক্সচেঞ্জ", next: getStep2() },
      { text: "ভাই আপনি কি মুড চেঞ্জ করে দেখেছেন? অনেক সময় টিডব্লিউএস মুডে এমন হয়।", label: "মুড চেঞ্জ এর পরামর্শ", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "আমি সব মুড চেক করছি কাজ হচ্ছে না।" ,
      "কাল কি আপনি রাইডার পাঠাবেন উত্তরায়?",
      "সকাল ১০ টার মধ্যে হলে ভালো হয়।" ,
      "জানাবেন ভাই।"
    ],
    replies: [
      { text: "জি ভাই কাল সকাল ১০টায় রাইডার নতুন একটি স্পিকার নিয়ে গেটে থাকবে।", label: "সকাল ১০টা উত্তরা ডেলিভারি", next: getStep3() },
      { text: "আপনি কি শপে আসতে পারবেন আজ? আমরা চেক করে এখনই বদলে দিতাম।", label: "শোরুম সাপোর্ট অফার স্পিকার", next: getStep3() }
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
