import { CustomerProfile, TreeScenarioNode } from './types';

export const mostafa_kamal: CustomerProfile = {
  id: "mostafa-097",
  name: "Mostafa Kamal",
  phone: "01788556633",
  initials: "MK",
  color: "bg-green-700",
  orderHistory: [
    { id: "ORD-097", status: "Delayed", date: "2024-04-25", items: ["Organic Fertilizer 20kg"], total: "৳১২৯৯" }
  ],
  issueType: "Late Delivery",
  mood: "stressed",
  tailMessage: "ভাই আমার চাষের জন্য সার টা আজই লাগবে!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই আমি আপনাদের সাথে ৩ দিন আগে কথা বলে সার অর্ডার দিলাম।" ,
      "আজ চাষের জমিতে সার দেওয়ার দিন কিন্তু এখনও কুরিয়ারের পাত্তাই নেই।" ,
      "কাল বৃষ্টি হওয়ার কথা, আজ না দিলে তো আমার চাষ নষ্ট হয়ে যাবে।" ,
      "কুরিয়ারে চেক করে দেখেন তো কোথায় আছে পার্সেল টা?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম ভাই। রেডএক্স কুরিয়ারে পার্সেল টা যমুনা জংশনে আটকে আছে।", label: "কুরিয়ার লোকেশন আপডেট", next: getStep2() },
      { text: "আমরা পার্সোনালি একজন রানার পাঠাচ্ছি বাইকে করে আজ বিকালের মধ্যে।", label: "পার্সোনাল রানার বাইক", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "রানা যদি আসতে পারে ৩টার মধ্যে তবে তো অনেক উপকার হয়।" ,
      "আমার জমি মানিকগঞ্জ এর পাশে সাভারে।" ,
      "বাইকে আসতে কতক্ষণ লাগবে ভাই?",
      "আপনার লোক আসলে আমি বকশিশ দিবো যদি তাড়াতাড়ি আসে।"
    ],
    replies: [
      { text: "রানিং রানার ১ ঘণ্টার মধ্যে পৌঁছাবে ইনশাআল্লাহ। বকশিশ প্রয়োজন নেই ভাই।", label: "১ ঘণ্টার ট্রানজিট", next: getStep3() },
      { text: "আমরা দ্রুত করার সর্বোচ্চ চেষ্টা করছি। আপনার জমির লোকেশনটা আবার দিন।", label: "লোকেশন রিকোয়েস্ট কৃষি", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "লোকেশন শেয়ার করলাম চ্যাটে। দেখেন।" ,
      "ধন্যবাদ ভাই অনেক টেনশনে ছিলাম।" ,
      "অর্ডারটা অনেক বড় ছিল তাই ভরসা রাখলাম আপনাদের ওপর।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জ্বি ভাই আমরা কৃষি কাজের গুরুত্ব বুঝি। রাইডার আপনার গেটে কল দিবে। ধন্যবাদ।", label: "কৃষি সাপোর্ট কনফার্ম", next: getStep4() }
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
