import { CustomerProfile, TreeScenarioNode } from './types';

export const shahanaj_parvin: CustomerProfile = {
  id: "shahanaj-146",
  name: "Shahanaj Parvin",
  phone: "01611335500",
  initials: "SP",
  color: "bg-green-600",
  orderHistory: [
    { id: "ORD-146", status: "Delivered", date: "2024-04-26", items: ["Organic Honey 500g"], total: "৳৬৫০" }
  ],
  issueType: "Feedback",
  mood: "polite",
  tailMessage: "মধু টা একদম খাঁটি ছিল ভাই, খুব সুন্দর ঘ্রাণ!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই আপনাদের মধু টা ট্রাই করলাম।" ,
      "আমার নাতি খেয়ে বলছে একদম সুন্দরবনের মধুর মতো স্বাদ পাওয়া যাচ্ছে।" ,
      "আপনারা কি ১ কেজির প্যাক স্টকে আছে এই মুহূর্তে?" ,
      "ধন্যবাদ ভালো প্রোডাক্ট দেওয়ার জন্য।"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। জি ১ কেজি স্টকে আছে। অর্ডার কি নিবো এখনই?", label: "১ কেজি লভ্যতা চেক", next: getStep2() },
      { text: "ধন্যবাদ ফিডব্যাক এর জন্য। আমরা নেক্সট সপ্তাহে নতুন স্টক ছাড়ছি বনফুল মধুর।", label: "বনফুল মধু প্রমোট", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "১ কেজি অর্ডার করছি তাহলে। ঢাকার বাইরে পাঠাতে কত দিন লাগবে?",
      "পেমেন্ট কি অগ্রিম করতে হবে?" ,
      "ধন্যবাদ ভাই।" ,
      "শুভকামনা।"
    ],
    replies: [
      { text: "ঢাকার বাইরে ৩ দিন সময় লাগবে। পেমেন্ট অগ্রিম ১৫০ টাকা বিকাশ করতে হবে।", label: "৩ দিন ও ১৫০ অগ্রিম", next: getStep3() },
      { text: "আপনি কি কিস্তিতে নিতে চান? আমাদের ২ কেজির উপর ৩ মাস কিস্তি আছে।", label: "মধু ইএমআই অফার", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "কিস্তি লাগবে না আমি বিকাশে টাকা দিচ্ছি ফুল।" ,
      "সার্ভিস টা সবসময় এমন ভালো রেখেন।" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জ্বি অবশ্যই আমাদের সার্ভিস কোয়ালিটি নিয়ে চিন্তা করবেন না। ধন্যবাদ।", label: "ধন্যবাদ ও শেষ", next: getStep4() }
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
