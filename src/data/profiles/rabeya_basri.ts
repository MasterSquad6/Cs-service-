import { CustomerProfile, TreeScenarioNode } from './types';

export const rabeya_basri: CustomerProfile = {
  id: "rabeya-059",
  name: "Rabeya Basri",
  phone: "01400223344",
  initials: "RB",
  color: "bg-amber-500",
  orderHistory: [
    { id: "ORD-059", status: "Inquiry", date: "2024-04-27", items: ["Gold Plated Necklace"], total: "৳৫০০০" }
  ],
  issueType: "Sales",
  mood: "polite",
  tailMessage: "কালকে কি নেকলেস টা কাস্টমাইজ করে দিতে পারেন?",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। আপনাদের কাস্টমাইজ নেকলেসের কি কোনো চার্জ আলাদা করে নিতে হয়?",
      "আমার একটা নাম লিখতে হবে নেকলেসের ওপর।" ,
      "কতক্ষণ লাগবে এটা তৈরি করতে?",
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। নাম লেখার জন্য আলাদা ৩০০ টাকা চার্জ দিতে হয়", label: "৩০০ টাকা কাস্টম চার্জ", next: getStep2() },
      { text: "কাস্টম অর্ডারের জন্য ৪-৫ দিন সময় লাগে ম্যাম কোয়ালিটি ফিনিশিং এর জন্য", label: "৪-৫ দিন প্রোডাকশন সময়", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "৪-৫ দিন তো অনেক। সামনে শুক্রবারে আমার ফ্রেন্ড এর মেহেন্দি।" ,
      "এর আগে কি কোনোভাবেই দেওয়া সম্ভব না? ২ দিন পরে দিলেও হবে।" ,
      "কি কাঠ ব্যবহার করেন আপনারা?",
      "ডেলিভারি কি বাসায় দিবেন?"
    ],
    replies: [
      { text: "আমরা আপনার জন্য সর্বোচ্চ চেষ্টা করে ৩ দিনের মধ্যে রেডি করার চেষ্টা করবো", label: "৩ দিনে ডেলিভারি টার্গেট", next: getStep3() },
      { text: "এটা পিতলের ওপর ২৪ ক্যারাট গোল্ড প্লেটিং করা থাকে, অনেক স্থায়ি হবে।", label: "২৪ ক্যারাট প্লেটিং আশ্বাস", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "৩ দিনে হলে তো হয়ে যাবে ইনশাআল্লাহ।" ,
      "নামটা হবে ‘Rabeya’। ফন্ট কি আমাকে চেনা যাবে?",
      "টাকা কি আগে পে করতে হবে?" ,
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "জি ম্যাম কাস্টম অর্ডারে ৫০% এডভান্স করতে হয়। আমি ফন্ট স্যাম্পল দিচ্ছি।", label: "৫০% এডভান্স ও স্যাম্পল", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ওকে ফন্ট পাঠান।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
