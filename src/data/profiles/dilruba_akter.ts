import { CustomerProfile, TreeScenarioNode } from './types';

export const dilruba_akter: CustomerProfile = {
  id: "dilruba-145",
  name: "Dilruba Akter",
  phone: "01955110022",
  initials: "DA",
  color: "bg-red-600",
  orderHistory: [
    { id: "ORD-145", status: "Delivered", date: "2024-04-26", items: ["Non-stick Frying Pan"], total: "৳১২৫০" }
  ],
  issueType: "Damage",
  mood: "angry",
  tailMessage: "কড়াইয়ের হাতল টা তো নড়ছে ভাই, স্ক্রু নাই মনে হয়!",
  tree: {
    customer: [
      "হ্যালো। আমি আজ আপনাদের থেকে ফ্রাই প্যান টা পেলাম।" ,
      "প্যাকেট খোলার পর দেখি প্লাস্টিকের হাতল টা ঢিলেঢালা, নড়ছে।" ,
      "রান্না করতে গেলে তো হাতল খুলে পরবে মনে হচ্ছে।" ,
      "আপনারা কি ফ্রেশ একটা পাঠাতে পারবেন নাকি রিফান্ড দিবেন?"
    ],
    replies: [
      { text: "অত্যন্ত দুঃখিত আপু, রাইডার হয়তো চেক করতে গিয়ে লুজ করেছে। বদলে দিচ্ছি।", label: "রাইডার এরর ও এক্সচেঞ্জ", next: getStep2() },
      { text: "আপু আপনি কি বাসার কোনো স্ক্রু ড্রাইভার দিয়ে টাইট করে নিতে পারেন?", label: "স্ক্রু টাইট হ্যাক সাজেশন", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "স্ক্রু টাইট হবে না ভাই কারণ ভেতরের প্যাঁচ টা কাঁটা মনে হচ্ছে।" ,
      "আজ বিকেলের মধ্যে কি রাইডার পাঠাবেন মিরপুরে?",
      "কাল আমার মেহমান আসবে।" ,
      "জানান দ্রুত।"
    ],
    replies: [
      { text: "জি আপু আজ বিকেল ৪ টায় রাইডার গিয়ে বদলে দিয়ে আসবে। দুঃখিত।", label: "বিকেল ৪টা মিরপুর ড্রপ", next: getStep3() },
      { text: "আমরা এই প্যানের টাকা বিকাশে রিফান্ড করে দিচ্ছি আপু। সরি।", label: "ফুল রিফান্ড অপশন", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "রিফান্ড লাগবে না আমি ফ্রাই প্যান টাই নিতে চাই কালকের জন্য।" ,
      "রাইডার আসার আগে কল দিতে বইলেন।" ,
      "ধন্যবাদ ভাই।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি আপু অবশ্যই। ধন্যবাদ আমাদের সাথে থাকার জন্য। ধন্যবাদ।", label: "ধন্যবাদ ও শেষ", next: getStep4() }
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
