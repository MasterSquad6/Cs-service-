import { CustomerProfile, TreeScenarioNode } from './types';

export const tanzina_moni: CustomerProfile = {
  id: "tanzina-068",
  name: "Tanzina Moni",
  phone: "01911998844",
  initials: "TM",
  color: "bg-violet-500",
  orderHistory: [
    { id: "ORD-068", status: "Delivered", date: "2024-04-26", items: ["Kitchen Knife Set"], total: "৳১২৫০" }
  ],
  issueType: "Wrong Product",
  mood: "frustrated",
  tailMessage: "ভাই ছুরির সেট টা তো আলাদা!",
  tree: {
    customer: [
      "হ্যালো। আমি অর্ডার করেছিলাম ৬ পিসের স্টিল কালার নাইফ সেট।",
      "আপনারা পাঠাইছেন কালারড নাইফ সেট যেটা আমার একদম পছন্দ না।" ,
      "ডেলিভারি ম্যান কে আমি বলেছিলাম কিন্তু উনি বললেন আপনারা অফিস থেকে পাঠাইছেন।" ,
      "আমি এটা এখন ই বদলে চাই। কাল মেহমান আসবে।"
    ],
    replies: [
      { text: "দুঃখিত আপু, স্টোরে মিস্টেক হয়েছে। আমি কাল সকালেই রাইডার পাঠাচ্ছি", label: "কাল সকালে এক্সচেঞ্জ", next: getStep2() },
      { text: "কালারড সেট টাও কিন্তু অরিজিনাল জার্মান স্টিলের, কোয়ালিটি একই", label: "কোয়ালিটি একই অজুহাত", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "কোয়ালিটি এক হলেও আমার কিচেনের থিমের সাথে রঙিন টা যায় না।" ,
      "স্টিল সেট টা কাল সকাল ১০টার মধ্যে কি পাওয়া সম্ভব?" ,
      "রাইডার কি এটা নিয়ে যাবে ওই সময়?",
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "জ্বি রাইডার ১০টার মধ্যেই সঠিক সেট আপনার হাতে পৌঁছে দিবে।", label: "সকাল ১০টা টার্গেট", next: getStep3() },
      { text: "আপনি রঙিন টা ইউজ করতে চাইলে আমরা ১০০ টাকা রিফান্ড অফার করতে পারি।", label: "১০০ টাকা ক্যাশব্যাক অফার", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "রিফান্ড লাগবে না ভাই। সেট টাই বদলে দিয়েন।" ,
      "রাইডার আসার আগে কল দিতে বইলেন।" ,
      "ধন্যবাদ দ্রুত রেসপন্স করার জন্য।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি আপু রাইডার অবশ্যই কল দিবে। আবারো অনেক দুঃখিত। ধন্যবাদ।", label: "রাইডার কল আশ্বাস", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ওকে।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
