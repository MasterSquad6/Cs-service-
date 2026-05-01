import { CustomerProfile, TreeScenarioNode } from './types';

export const rony_talukdar: CustomerProfile = {
  id: "rony-011",
  name: "Rony Talukdar",
  phone: "01722334455",
  initials: "RT",
  color: "bg-amber-600",
  orderHistory: [
    { id: "ORD-011", status: "Processing", date: "2024-04-15", items: ["Basketball Shoe"], total: "৳4500" }
  ],
  issueType: "Late Delivery",
  mood: "neutral",
  tailMessage: "ধন্যবাদ, আশা করি কাল যেন পাই।",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। আমার অর্ডার টা কবে আসবে কেউ বলতে পারবেন?",
      "১৫ তারিখে অর্ডার করেছি আজকে ১২ দিন হতে চলল।",
      "স্ট্যাটাস তো এখনো 'Processing' এ আটকে আছে।",
      "আপনারা কি জুতা টা পাঠাবেন না কি?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম ভাই, স্টকে একটু সমস্যা ছিল তাই দেরি হয়েছে", label: "স্টক ইস্যু", next: getStep2() },
      { text: "দুঃখিত আমাদের লজিস্টিক পার্টনার এর কারণে একটু ডিলে হচ্ছে", label: "লজিস্টিক ডিলে", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "স্টক ছিল না তো অর্ডার কেন নিলেন?",
      "আমি একটা ম্যাচের জন্য জুতা টা নিয়েছিলাম।",
      "ম্যাচ তো শেষ হয়ে যাবে এভাবে।",
      "কালকের মধ্যে কি সম্ভব দেওয়া?"
    ],
    replies: [
      { text: "আমি এখনই আপনার পার্সেলটি হাতে হাতে রাইডারকে দিচ্ছি", label: "হাতে হাতে ডেলিভারি", next: getStep3() },
      { text: "কাল বিকেলের মধ্যে আপনি মাস্ট পাবেন, আমি গ্যারান্টি দিচ্ছি", label: "কাল বিকেলে গ্যারান্টি", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "গ্যারান্টি তো আগেও অনেকবার শুনেছিলাম কল দিয়ে।",
      "আপনারা কি কোনো ডিসকাউন্ট দিবেন এবার?",
      "দেরি হওয়ার জন্য অনেক ঝামেলায় পড়েছি আমি।"
    ],
    replies: [
      { text: "আপনার ডেলিভারি চার্জ ফ্রি করে দিচ্ছি ভাই", label: "ফ্রি ডেলিভারি চার্জ", next: getStep4() },
      { text: "পরের অর্ডারে আপনি ২০% ফিক্সড ডিসকাউন্ট পাবেন", label: "২০% কুফন", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ডেলিভারি চার্জ তো অলরেডি পেমেন্ট করা অনলাইনে।",
      "টাকাটা কি আমাকে ক্যাশ ব্যাক দিবে রাইডার?",
      "নাকি আমার ওয়ালেটে অ্যাড হবে?"
    ],
    replies: [
      { text: "আপনার ওয়ালেটে ১০০ টাকা ক্রেডিট হয়ে যাবে এখন", label: "ওয়ালেট ক্রেডিট", next: getStep5() },
      { text: "রাইডার আপনাকে ক্যাশ ব্যাক দিয়ে আসবে ১০০ টাকা", label: "ক্যাশ রিফান্ড", next: getStep5() }
    ]
  };
}

function getStep5(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা ওয়ালেটে দিলেই হবে পরের বার কেনা যাবে।",
      "জুতার সাইজ কিন্তু ৪৩ হবে, ইউরো সাইজ টা খেয়াল রাখবেন।",
      "প্যাকেট টাইট করে দিবেন যেন না খুল যায়।"
    ],
    replies: [
      { text: "জ্বি ৪৩ সাইজ ই কনফার্ম করা আছে, আমি নো ইনবোটিং দিয়েছি", label: "৪৩ সাইজ কনফার্ম", next: getStep6() },
      { text: "প্যাকেজিং একদম সিকিউর থাকবে ওয়াটারপ্রুফ ব্যাগে", label: "ওয়াটারপ্রুফ প্যাকিং", next: getStep6() }
    ]
  };
}

function getStep6(): TreeScenarioNode {
  return {
    customer: [
      "ঠিক আছে। আপনাদের রাইডার আসার আগে কি কল দিবে?",
      "আমি তো মাঠে খেলতে যাই রেগুলার ৩টার দিকে।",
      "৩টার আগে আসলে ভালো হয়।"
    ],
    replies: [
      { text: "আমি রাইডারকে বলছি দুপুর ১টা থেকে ২টার মধ্যে পৌঁছালে ভালো", label: "দুপুর টাইম রিকোয়েস্ট", next: getStep7() },
      { text: "রাইডার কল দিয়ে আসবে আপনার সুবিধা মত সময়ে", label: "আপনার সুবিধামত", next: getStep7() }
    ]
  };
}

function getStep7(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা ধন্যবাদ ভাই সাহায্যের জন্য।",
      "আমি কাল দুপুর পর্যন্ত ওয়েট করছি।",
      "রেসপন্স অনেক ফাস্ট ছিল এবার।"
    ],
    replies: [
      { text: "ধন্যবাদ ভাই আপনার ধৈর্য ধরার জন্য। আসসালামু আলাইকুম।", label: "বিদায় ১", next: getStep8() },
      { text: "ভালো থাকবেন ভাই।", label: "বিদায় ২", next: getStep8() }
    ]
  };
}

function getStep8(): TreeScenarioNode {
  return {
    customer: [
      "ওয়ালাইকুম আসসালাম।",
      "Chat Ended."
    ],
    replies: []
  };
}
