import { CustomerProfile, TreeScenarioNode } from './types';

export const farzana_akter: CustomerProfile = {
  id: "farzana-051",
  name: "Farzana Akter",
  phone: "01822114477",
  initials: "FA",
  color: "bg-orange-500",
  orderHistory: [
    { id: "ORD-051", status: "Shipped", date: "2024-04-26", items: ["Birthday Gift Box"], total: "৳১২০০" }
  ],
  issueType: "Late Delivery",
  mood: "stressed",
  tailMessage: "আজ আম্মুর জন্মদিন, গিফট টা কি পাবো না?",
  tree: {
    customer: [
      "হ্যালো, আমার গিফট বক্স টা কি আজ ডেলিভারি হবে?",
      "আজ আমার আম্মুর জন্মদিন, আমি চাইছিলাম বিকেলের ড্রিনারে উনাকে সারপ্রাইজ দিতে।" ,
      "এখনও রাইডারের কোনো হদিস নাই।" ,
      "আপনারা কি আজকের মধ্যে পৌঁছাতে পারবেন?"
    ],
    replies: [
      { text: "জি আপু, রাইডার অলরেডি আপনার এরিয়াতে আছে। ৪টার মধ্যে পেয়ে যাবেন", label: "৪টার মধ্যে কনফার্ম", next: getStep2() },
      { text: "আমি পার্সোনাললি লোক পাঠিয়ে দিচ্ছি আপনার বাসায় যাতে মিস না হয়", label: "স্পেশাল রানার", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "৪টা বাজতে তো আর ১ ঘণ্টা বাকি।" ,
      "রাইডারের নাম্বার টা কি মেসেজ করবেন?",
      "আমি একটু বাইরে যাবো ৩:৩০ এ। এর আগে কি দেওয়া সম্ভব?",
      "প্লিজ ভাই একটু দ্রুত দেখেন।"
    ],
    replies: [
      { text: "রাইডার কে কল দিয়েছি, উনি ১৫ মিনিটের মধ্যে আপনার গেটে থাকবে", label: "১৫ মিনিটে গেটে", next: getStep3() },
      { text: "আপনার বাসার দারোয়ান কে কি প্যাকেজ টা দিয়ে যেতে পারি?", label: "দারোয়ান রিফিউজাল", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "দারোয়ান কে দিলে তো সারপ্রাইজ টা মাটি হয়ে যাবে।" ,
      "আমি ১৫ মিনিট ওয়েট করছি। ধন্যবাদ।" ,
      "আশা করি আজ ই পাবো।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "শুভ জন্মদিন আপনার আম্মুকে। ধন্যবাদ সাথে থাকার জন্য।", label: "জন্মদিন শুভেচ্ছা", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ধন্যবাদ ভাই।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
