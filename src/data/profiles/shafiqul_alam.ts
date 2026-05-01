import { CustomerProfile, TreeScenarioNode } from './types';

export const shafiqul_alam: CustomerProfile = {
  id: "shafiq-058",
  name: "Shafiqul Alam",
  phone: "01333221100",
  initials: "SA",
  color: "bg-blue-600",
  orderHistory: [
    { id: "ORD-058", status: "Delivered", date: "2024-04-26", items: ["TP-Link Router"], total: "৳১৮৫০" }
  ],
  issueType: "Technical",
  mood: "frustrated",
  tailMessage: "রাউটার টা সেটআপ করতে পারছি না ভাই!",
  tree: {
    customer: [
      "ভাই আমি আপনাদের থেকে কাল একটা টিপি-লিংক রাউটার নিলাম।",
      "সব কানেকশন দিলাম কিন্তু ইন্টারনেটে কানেক্ট হচ্ছে না।" ,
      "ক্যাবলের লাইভ জ্বলে কিন্তু অ্যাপ এ নট কানেক্টেড দেখায়।",
      "একটু হেল্প করবেন কি?"
    ],
    replies: [
      { text: "ভাই আপনি কি পিপিওইউজারনেম এবং পাসওয়ার্ড সেটআপ করেছেন?", label: "PPPoE সেটআপ চেক", next: getStep2() },
      { text: "রাউটারের পেছনের রিসেট বাটন টা ১০ সেকেন্ড চেপে ধরে আবার ট্রাই করুন", label: "রিসেট রিকোয়েস্ট", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "পিপিওইউজারনেম কি সেটা তো জানি না ভাই।" ,
      "রিসেটও করেছি তাও হচ্ছে না।" ,
      "আপনাদের থেকে কি কেউ এসে সেট করে দিতে পারবে?",
      "বাসায় ছোট বাচ্চা আছে নেট না হলে গান দেখতে পারে না।"
    ],
    replies: [
      { text: "আমাদের টেকনিক্যাল টিম রিমোটলি হেল্প করতে পারবে না, আপনি কি কল দিতে চান?", label: "রিমোট সাপোর্ট", next: getStep3() },
      { text: "আপনার আইএসপি (ইন্টারনেট) প্রোভাইডার কে কল দিলে উনারা দ্রুত করে দিবে।", label: "আইএসপি কানেকশন", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা আমি তাহলে আমার নেট এর লোক কে ফোন দিচ্ছি।" ,
      "যদি রাউটারে কোনো হার্ডওয়্যার সমস্যা থাকে তাহলে কি বদলে দিবেন?",
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই অবশ্যই, হার্ডওয়্যার মিস্টেক থাকলে ১ বছরের রিপ্লেসমেন্ট ওয়ারেন্টি আছে।", label: "১ বছর ওয়ারেন্টি", next: getStep4() }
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
