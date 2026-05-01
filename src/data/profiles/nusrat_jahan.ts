import { CustomerProfile, TreeScenarioNode } from './types';

export const nusrat_jahan: CustomerProfile = {
  id: "nusrat-070",
  name: "Nusrat Jahan",
  phone: "01511223399",
  initials: "NJ",
  color: "bg-rose-600",
  orderHistory: [
    { id: "ORD-070", status: "Inquiry", date: "2024-04-27", items: ["Bridal Makeup Kit"], total: "৳৫০০০" }
  ],
  issueType: "Promotion",
  mood: "polite",
  tailMessage: "মেকআপ কিটে কি কোনো গিফট আছে?",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। আমি ব্রাইডাল মেকআপ কিট টা অর্ডার করতে চাচ্ছি।",
      "শুনেছিলাম এটার সাথে একটা ফ্রী মেকআপ ব্যাগ গিফট পাবেন?" ,
      "অফার টা কি এখনও আছে?",
      "ঢাকার বাইরে কি ডামি পেমেন্ট করা যাবে?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। জ্বি ম্যাম মেকআপ ব্যাগ গিফট অফার এখনও চলছে", label: "ব্যাগ গিফট কনফার্ম", next: getStep2() },
      { text: "দুঃখিত কালকে আমাদের ব্যাগ এর স্টক শেষ হয়েছে, তবে ১টি লিপস্টিক গিফট পাবেন", label: "লিপস্টিক গিফট অফার", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "লিপস্টিক হলে তো হবে না। আমার মেকআপ ব্যাগ টাই খুব দরকার ছিল।" ,
      "ব্যাগ টা আবার কবে আসবে স্টকে?" ,
      "সব প্রোডাক্ট অরিজিনাল কিনা সেটা কিভাবে শিওর হবো?",
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "আগামী ২ দিনের মধ্যে ব্যাগ স্টক হবে, আমরা পার্সেল হোল্ড করে পাঠাবো", label: "২ দিন হোল্ড ও ব্যাগ", next: getStep3() },
      { text: "সব প্রোডাক্টের কিউআর কোড স্ক্যান করে আপনি অরিজিনালিটি চেক করতে পারবেন।", label: "কিউআর কোড চেক", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা ২ দিন আমি ওয়েট করছি। অবশ্যই ব্যাগ টা দিয়েন।" ,
      "আমার এড্রেস টা ইনবক্সে দিচ্ছি।" ,
      "ধন্যবাদ হেল্প করার জন্য।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জ্বি অবশ্যই ব্যাগ টা যোগ করে দিবো। ঠিকানা পাঠিয়ে দিন। ধন্যবাদ।", label: "ব্যাগ সহ ঠিকানা রিকোয়েস্ট", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ওকে দিচ্ছি।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
