import { CustomerProfile, TreeScenarioNode } from './types';

export const riffat_kabir: CustomerProfile = {
  id: "riffat-069",
  name: "Riffat Kabir",
  phone: "01822445566",
  initials: "RK",
  color: "bg-indigo-600",
  orderHistory: [
    { id: "ORD-069", status: "Delivered", date: "2024-04-26", items: ["Mechanical Keyboard RGB"], total: "৳৪৫০০" }
  ],
  issueType: "Technical",
  mood: "neutral",
  tailMessage: "কীবোর্ডের লাইট জ্বলছে না ভাই।",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই কীবোর্ড টা কানেক্ট করার পর সব কি কাজ করছে।",
      "কিন্তু আরজিবি লাইট গুলা জ্বলছে না।" ,
      "কোনো সফটওয়্যার কি ইন্সটল করতে হবে?" ,
      "নাকি হার্ডওয়্যার মিস্টেক?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। আপনি কি Fn+Insert কি চেপে ট্রাই করেছেন?", label: "Fn+Insert শর্টকাট", next: getStep2() },
      { text: "আমাদের ওয়েবসাইট থেকে ড্রইভার সফটওয়্যার টা ডাউনলোড করে ট্রাই করুন", label: "ড্রাইভার ডাউনলোড", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "Fn+Insert দিলে তো শুধু এক কালার হচ্ছে।" ,
      "আমি চাচ্ছিলাম রেইনবো ইফেক্ট টা দিতে।" ,
      "সফটওয়্যার টা কি উইন্ডোজ ১১ এ চলবে?",
      "একটু লিংক টা কি এখানে দিবেন?"
    ],
    replies: [
      { text: "জ্বি উইন্ডোজ ১১ সাপোর্ট করবে। আমি লিংক টা ইনবক্সে দিচ্ছি ভাই", label: "ইনবক্স ডাউনলোড লিংক", next: getStep3() },
      { text: "আপনি Fn+PgUp চেপে ব্রাইটনেস বারিয়ে চেক করে দেখতে পারেন।", label: "ব্রাইটনেস চেক", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "জি এবার হয়েছে! মোড চেঞ্জ হচ্ছে।" ,
      "ধন্যবাদ ভাই।" ,
      "আপনাদের এই মডেল টা অনেক স্মুথ টাইপিং এ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "অসংখ্য ধন্যবাদ ভাই। গেম খেলার সময় কীবোর্ড টা আরো এনজয় করবেন। ধন্যবাদ।", label: "গেম এনজয়মেন্ট", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ওকে ভাই।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
