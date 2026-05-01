import { CustomerProfile, TreeScenarioNode } from './types';

export const sumon_rezwan: CustomerProfile = {
  id: "sumon-061",
  name: "Sumon Rezwan",
  phone: "01711223344",
  initials: "SR",
  color: "bg-emerald-600",
  orderHistory: [
    { id: "ORD-061", status: "Inquiry", date: "2024-04-27", items: ["Combo Pack A"], total: "৳১২৯৯" }
  ],
  issueType: "Promotion",
  mood: "curious",
  tailMessage: "আপনাদের বাই ওয়ান গেট ওয়ান অফার টা কি এখনও আছে?",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই আপনাদের এডের মধ্যে দেখলাম বাই ওয়ান গেট ওয়ান অফার চলছে।",
      "আমি কি আজ অর্ডার করলে এটা পাবো?",
      "অফার টা কি শুধু কম্বো প্যাকের জন্য নাকি সব কিছুর ওপর?",
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম ভাই। জ্বি অফার টা আজ রাত ১২টা পর্যন্ত চলবে", label: "আজ রাত ১২টা পর্যন্ত", next: getStep2() },
      { text: "এই অফার টি শুধুমাত্র আমাদের 'বিউটি কম্বো' ক্যাটাগরির জন্য প্রযোজ্য", label: "স্পেসিফিক ক্যাটাগরি", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা আমি কম্বো প্যাক বি টা নিতে চাই।" ,
      "এটার সাথে কি কোনো গিফট ভাউচার আছে?",
      "ডেলিভারি দিতে কয় দিন লাগবে?",
      "কালকের মধ্যে কি পাবো?"
    ],
    replies: [
      { text: "ইনশাআল্লাহ কাল বিকেলের মধ্যেই ঢাকার ভেতরে ডেলিভারি পাবেন", label: "কাল বিকেলে ডেলিভারি", next: getStep3() },
      { text: "দুঃখিত ভাই, অফার চলাকালীন ডেলিভারিতে ২-৩ দিন সময় লাগতে পারে", label: "অফারে ২-৩ দিন সময়", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা ৩ দিন হলে সমস্যা নাই। আমি অর্ডার কনফার্ম করতে চাই।" ,
      "লিংক টা কি দিবেন? নাকি এখানে ডিটেইলস লিখবো?",
      "বিকাশ এ কি পেমেন্ট করা যাবে?",
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "জ্বি আপনি চ্যাটেই নাম, ঠিকানা আর ফোন নাম্বার দিয়ে দিন। বিকাশে পেমেন্ট সম্ভব।", label: "চ্যাটে ডিটেইলস রিকোয়েস্ট", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ওকে দিচ্ছি এখনই।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
