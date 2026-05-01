import { CustomerProfile, TreeScenarioNode } from './types';

export const shahadat_hossain_v2: CustomerProfile = {
  id: "shahadat-140",
  name: "Shahadat Hossain",
  phone: "01722883344",
  initials: "SH",
  color: "bg-blue-700",
  orderHistory: [
    { id: "ORD-140", status: "Delivered", date: "2024-04-26", items: ["Automatic Plant Waterer"], total: "৳১২৫০" }
  ],
  issueType: "Technical",
  mood: "frustrated",
  tailMessage: "ভাই পানি তো পরছে না, মোটরের শব্দ হচ্ছে শুধু!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই আপনাদের অটোমেটিক ওয়াটারার টা আজ ট্রাই করলাম।" ,
      "পাইপ সব সেট করলাম কিন্তু মোটর ঘুরছে বিট বিট শব্দ হচ্ছে কিন্তু পানি বের হচ্ছে না।" ,
      "মনে হয় পাম্প এ বাতাস আটকে আছে বা ডিফেক্ট।" ,
      "আপনারা কি এটা বদলে দিবেন নাকি কাল টেকনিশিয়ান পাঠাবেন?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। ভাই আপনি কি পাইপ আগে পানি দিয়ে ভর্তি করেছেন?", label: "পাইপ প্রমিং অ্যাডভাইস", next: getStep2() },
      { text: "দুঃখিত ভাই, মেবি ইমপেলার এ মিস্টেক ছিল। আমরা বদলে দিচ্ছি আজই।", label: "ইমপেলার ডিফেক্ট এক্সচেঞ্জ", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "আমি সব রকম ট্রাই করছি ভাই কাজ হয়নি।" ,
      "আজ বিকেলের মধ্যে কি এক্সচেঞ্জ সম্ভব? আমি কাল ভোরে ট্যুর এ যাবো।" ,
      "বিকাশে কি পেমেন্ট ফেরত পেতে পারি যদি বদলে না পারেন?" ,
      "দ্রুত জানান।"
    ],
    replies: [
      { text: "জি ভাই আজ বিকেল ৫টার মধ্যে রাইডার ফ্রেশ পিস পৌঁছে দিবে গেটে।", label: "৫টা গেট এক্সচেঞ্জ", next: getStep3() },
      { text: "রিফান্ড চাইলে এখনই ১০ মিনিটে আপনার বিকাশে টাকা ফেরত যাবে ভাই।", label: "১০ মিনিট রিফান্ড কনফার্ম", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "রিপ্লেসমেন্ট ই লাগবে, গাছ গুলোর জন্য জরুরি।" ,
      "৫টায় আসলে ভালো। রাইডারকে আগে কল দিতে বইলেন।" ,
      "ধন্যবাদ হেল্প করার জন্য।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই ৫টায় রাইডার আপনার গেটে কল দিবে। ধন্যবাদ সাথে থাকার জন্য।", label: "৫টা ডেডলাইন ও শেষ", next: getStep4() }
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
