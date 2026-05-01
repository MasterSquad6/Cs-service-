import { CustomerProfile, TreeScenarioNode } from './types';

export const sumaiya_ferdous: CustomerProfile = {
  id: "sumaiya-113",
  name: "Sumaiya Ferdous",
  phone: "01911442233",
  initials: "SF",
  color: "bg-pink-700",
  orderHistory: [
    { id: "ORD-113", status: "Delivered", date: "2024-04-26", items: ["Organic Hair Oil"], total: "৳৭৫০" }
  ],
  issueType: "Damage",
  mood: "worried",
  tailMessage: "তেল তো পুরো চুবে গেছে ভাই হাত দিলেই তেল লাগছে!",
  tree: {
    customer: [
      "হ্যালো ভাই। আপনাদের হেয়ার অয়েল টা হাতে পেলাম আজ দুপুরে।" ,
      "প্যাকেট টাই দেখি ভিজে তেলের গন্ধে ভরে আছে।" ,
      "বক্স টার সিল মনে হয় লুজ ছিল তাই অর্ধেক তেল পরে গেছে প্যাকেটের ভেতরে।" ,
      "এটা কি আমি ইউজ করবো নাকি বদলে দিবেন?"
    ],
    replies: [
      { text: "দুঃখিত আপু, রাইডার হয়তো অনেক জোরে ঝাকিয়েছে। বদলে দিচ্ছি আমরা।", label: "ঝাঁকানো মিস্টেক ও এক্সচেঞ্জ", next: getStep2() },
      { text: "তেল কি অর্ধেকের বেশি পরে গেছে? দয়া করে একটি ছবি দিবেন কি ইনবক্সে?", label: "ছবির রিকোয়েস্ট অয়েল", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "ছবি এখনই পাঠিয়েছি দেখেন প্যাকের ভেতর সব মাখামাখি।" ,
      "আমি কি এই তেল টা ইউজ করলে রেজাল্ট পাবো নাকি এক্সপায়ার হয়ে গেছে?" ,
      "নতুন টা কি কাল সকালে পাবো?",
      "ধন্যবাদ ব্যবস্থা নেওয়ার জন্য।"
    ],
    replies: [
      { text: "জ্বি আপু কাল সকাল ঠিক ১০টার মধ্যে রাইডার নতুন বোতল নিয়ে হাজির হবে।", label: "কাল ১০টা রিপ্লেসমেন্ট", next: getStep3() },
      { text: "রিফান্ড চাইলে আমরা ৫ মিনিটের মধ্যেই বিকাশে পেমেন্ট ফেরত দিতে পারি।", label: "ইমিডিয়েট রিফান্ড অফার", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "রিফান্ড লাগবে না তেল টাই লাগবে, সবাই খুব সুনাম করেছে এটার।" ,
      "কাল ১০ টায় আমি থাকবো রাইডার কে কল দিতে বইলেন।" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি আপু রাইডার কনফার্ম করে কল দিবে। ভালো রেজাল্ট পাবেন আশা করি। ধন্যবাদ।", label: "রাইডার কনফার্ম ও টিপস", next: getStep4() }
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
