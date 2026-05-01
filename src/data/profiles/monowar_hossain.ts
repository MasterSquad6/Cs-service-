import { CustomerProfile, TreeScenarioNode } from './types';

export const monowar_hossain: CustomerProfile = {
  id: "monowar-130",
  name: "Monowar Hossain",
  phone: "01788220011",
  initials: "MH",
  color: "bg-blue-800",
  orderHistory: [
    { id: "ORD-130", status: "Delivered", date: "2024-04-26", items: ["Keyboard Clean Kit"], total: "৳৩৫০" }
  ],
  issueType: "Wrong Product",
  mood: "neutral",
  tailMessage: "ভাই কিট টা তো প্যাকেট এ খোলা ছিল!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই কিবোর্ড ক্লিনার কিট টা হাতে পেলাম আজ।" ,
      "বক্স টার সিল করা থাকলেও ভেতরের ব্রাশটা মনে হচ্ছে একটু ইউজড বা আলগা ছিল।" ,
      "আপনারা কি ফ্রেশ পিস পাঠিয়েছিলেন? আমি ভেরিফাই করতে পারছি না।" ,
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। ভাই এটা একদম নতুন, ট্রানজিটে হয়তো নড়ে গেছে।", label: "ট্রানজিট মুভমেন্ট এক্সকিউজ", next: getStep2() },
      { text: "দুঃখিত ভাই, মেবি কোয়ালিটি চেক এ মিস্টেক হয়েছে। বদলে দিচ্ছি।", label: "কোয়ালিটি মিস্টেক এক্সচেঞ্জ", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "বদলানোর দরকার নেই যদি কাজ করে। জাস্ট জানালাম ভবিষ্যতে সাবধানে থাকবেন।" ,
      "আপনাদের থেকে নেক্সট অর্ডারে কোনো গিফট থাকবে?",
      "আপনারা কি ল্যাপটপ এর স্কিন ও বিক্রি করেন?" ,
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "জি ভাই নেক্সট অর্ডারে রি-অর্ডার কুপন ইউজ করলে নিশ্চিত গিফট পাবেন।", label: "রি-অর্ডার গিফট কুপন", next: getStep3() },
      { text: "জি ল্যাপটপ স্কিন আমাদের ক্যাটালগে আছে, চেক করে দেখতে পারেন।", label: "স্কিন ক্যাটালগ প্রমোট", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ওকে ক্যাটালগ টা দেখি তাহলে।" ,
      "ধন্যবাদ রেসপন্স করার জন্য।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই কোনো দরকার হলে নক দিবেন। ধন্যবাদ সাথে থাকার জন্য।", label: "ধন্যবাদ ও শেষ", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "থ্যাংক ইউ ভাই।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
