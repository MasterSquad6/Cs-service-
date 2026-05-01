import { CustomerProfile, TreeScenarioNode } from './types';

export const emon_ahmed: CustomerProfile = {
  id: "emon-046",
  name: "Emon Ahmed",
  phone: "01788221144",
  initials: "EA",
  color: "bg-teal-600",
  orderHistory: [
    { id: "ORD-046", status: "Active", date: "2024-04-27", items: ["Subscription Plan"], total: "৳৫০০" }
  ],
  issueType: "Technical",
  mood: "frustrated",
  tailMessage: "অ্যাপ এ লগিন হচ্ছে না ভাই!",
  tree: {
    customer: [
      "ভাই আমি আপনাদের অ্যাপ টা ইউজ করতে পারছি না ২ দিন ধরে।",
      "লগিন করলে শুধু 'Invalid Credentials' দেখাচ্ছে।",
      "পাসওয়ার্ড রিসেট দিয়েছি তারপরও মেইল আসে নাই।",
      "কি করবো এখন?"
    ],
    replies: [
      { text: "দুঃখিত ভাই, আপনার রেজিস্টার্ড ইমেইল টা একটু বলবেন কি?", label: "ইমেইল চেক", next: getStep2() },
      { text: "সার্ভারে মেইনটেন্যান্স চলছিল এজন্য হয়তো দেরি হচ্ছে। আমি ম্যানুয়ালি দেখছি", label: "সার্ভার আপডেট", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "আমার ইমেইল emon123@gmail.com।" ,
      "মেইল অনেকবার চেক করেছি স্প্যাম ফোল্ডারেও নাই।" ,
      "আমার সাবস্ক্রিপশন কি ক্যান্সেল হয়ে গেল?",
      "জলদি চেক করেন ভাই।"
    ],
    replies: [
      { text: "আমি আপনার পাসওয়ার্ড রিসেট লিংক টা ইনবক্সে পাঠিয়েছি, চেক করুন", label: "ইনবক্স লিংক", next: getStep3() },
      { text: "আপনার ইমেইল টা ডাবল স্পেলিং চেক করুন তো ঠিক আছে কিনা", label: "স্পেলিং চেক", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "জি এবার মেইল এসেছে। ধন্যবাদ।" ,
      "পাসওয়ার্ড সেট করেছি। এখন অ্যাপ এ ঢুকা যাচ্ছে।",
      "আপনাদের সাপোর্টেড ডিভাইসে কি একই সাথে ইউজ করা যায়?",
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই, সর্বোচ্চ ২টা ডিভাইসে একই সাথে ইউজ করা যাবে। ধন্যবাদ।", label: "২টি ডিভাইস লিমিট", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ওকে ঠিক আছে।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
