import { CustomerProfile, TreeScenarioNode } from './types';

export const tanvir_ahmed: CustomerProfile = {
  id: "tanvir-083",
  name: "Tanvir Ahmed",
  phone: "01333444555",
  initials: "TA",
  color: "bg-blue-600",
  orderHistory: [
    { id: "ORD-083", status: "Inquiry", date: "2024-04-27", items: ["Office Supplies Bulk"], total: "৳১২০০০" }
  ],
  issueType: "Sales",
  mood: "polite",
  tailMessage: "অফিসের জানালের জন্য অনেকগুলো স্ট্যাপলার লাগবে। ডিসকাউন্ট হবে?",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই আমাদের অফিসের জন্য প্রায় ৫০টা স্ট্যাপলার আর কিছু ফাইল লাগবে।",
      "আপনাদের ওয়েবসাইট থেকে দেখলাম রেটগুলো ফিক্সড।" ,
      "আমি কি বড় অর্ডারে কোনো ইনভয়েস ডিসকাউন্ট পাবো?",
      "আপনারা কি ব্যাংক ট্রান্সফার পেমেন্ট নেন?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। ৫০টির অর্ডারে আমরা ১০% করপোরেট ডিসকাউন্ট দিতে পারি", label: "১০% করপোরেট ছাড়", next: getStep2() },
      { text: "জি ভাইয়া অবশ্যই ব্যাংক ট্রান্সফার বা ক্রেডিট কার্ড সাপোর্ট আছে।", label: "ব্যাংক ট্রান্সফার কনফার্ম", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "১০% ডিসকাউন্ট দিলে ইনভয়েসটা আমাদের মেইলে পাঠিয়ে দেন।" ,
      "সাথে কি ডেলিভারি চার্জ ফ্রি হবে?",
      "আমাদের অফিস তেজগাঁও-এ।" ,
      "কাল কি আসা সম্ভব?"
    ],
    replies: [
      { text: "আপনার তেজগাঁও অফিসের জন্য ডেলিভারি একদম ফ্রি থাকবে ভাইয়া।", label: "ফ্রি ডেলিভারি তেজগাঁও", next: getStep3() },
      { text: "জ্বি কাল দুপুরের মধ্যেই ক্যাশ অন বিফোর ডেলিভারি হয়ে যাবে।", label: "কাল দুপুর ডেলিভারি", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা আমি মেইল এড্রেস দিচ্ছি ডিটেইলস পাঠান।" ,
      "আপনাদের সার্ভিস রেসপন্স অনেক জলদি।" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জ্বি আপনার মেইল এড্রেস চ্যাটে দিন। ধন্যবাদ সাথে থাকার জন্য।", label: "মেইল রিকোয়েস্ট", next: getStep4() }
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
