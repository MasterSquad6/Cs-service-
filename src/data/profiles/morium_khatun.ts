import { CustomerProfile, TreeScenarioNode } from './types';

export const morium_khatun: CustomerProfile = {
  id: "morium-072",
  name: "Morium Khatun",
  phone: "01300991122",
  initials: "MK",
  color: "bg-purple-400",
  orderHistory: [
    { id: "ORD-072", status: "Processing", date: "2024-04-27", items: ["Hair Dryer Pro"], total: "৳১৮৫০" }
  ],
  issueType: "Address Update",
  mood: "stressed",
  tailMessage: "ভাই ঠিকানা টা অফিস না দিয়ে বাসা দিলে ভালো হতো।",
  tree: {
    customer: [
      "হ্যালো, আমি হেয়ার ড্রায়ার টা অর্ডার করার সময় আমার অফিসের ঠিকানা দিয়েছিলাম।",
      "কাল অর্ডারের দিন তো ছুটির দিন, অফিস বন্ধ থাকবে।" ,
      "ঠিকানা টা কি আমার বাসার টা করে দিবেন?",
      "বাসা হলো মোহাম্মদপুরে।"
    ],
    replies: [
      { text: "জি আপু অবশ্যই। মোহাম্মদপুরের সঠিক হাউজ নাম্বার টা একটু কাইন্ডলি বলবেন?", label: "হাউজ নাম্বার রিকোয়েস্ট", next: getStep2() },
      { text: "পার্সেল টা অলরেডি শুলশান পয়েন্ট এ চলে গেছে, রি-রুট করতে একদিন বেশি লাগতে পারে", label: "রুট চেঞ্জ ১ দিন দেরি", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "হাউজ হলো ২৫/এ, রোড ৪, ব্লক সি।" ,
      "একদিন বেশি লাগলে সমস্যা নাই, যেন কালকে শুলশানে গিয়ে কেউ ফেরত না আনে।" ,
      "রাইডার এর নাম্বার টা কি দিবে কাল সকালে?",
      "ধন্যবাদ ভাই।"
    ],
    replies: [
      { text: "জি আমি নোট করে দিয়েছি। রাইডার মোহাম্মদপুর জোনেই আপনাকে কল দিবে।", label: "মোহাম্মদপুর জোন নোট", next: getStep3() },
      { text: "রাইডার নাম্বার কাল সকাল ১১ টায় মেসেজ আকারে যাবে আপনার কাছে।", label: "১১ টায় রাইডার নাম্বার", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ঠিক আছে ধন্যবাদ।" ,
      "আপনাদের সার্ভিস টা অনেক হেল্পফুল।" ,
      "কাল পর্যন্ত অপেক্ষা করছি।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "ধন্যবাদ আপু আমাদের সাথে থাকার জন্য। শুভ দিন।", label: "শুভ দিন ও শেষ", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "থ্যাংক ইউ।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
