import { CustomerProfile, TreeScenarioNode } from './types';

export const jannatul_ferdous: CustomerProfile = {
  id: "jannat-088",
  name: "Jannatul Ferdous",
  phone: "01944558877",
  initials: "JF",
  color: "bg-pink-600",
  orderHistory: [
    { id: "ORD-088", status: "Delivered", date: "2024-04-26", items: ["Cotton Saree Green"], total: "৳১২৫০" }
  ],
  issueType: "Damage",
  mood: "angry",
  tailMessage: "শাড়ির পাড়টা একটু ছেড়া ভাই!",
  tree: {
    customer: [
      "ভাই আমি তো আপনাদের রেগুলার কাস্টমার কিন্তু আজ খুব খারাপ শাড়ি পাঠাইছেন।",
      "শাড়ির পাড় এর একদম শেষ মাথায় জালের মতো ছেড়া।" ,
      "এটা তো পড়ার যোগ্য না। চেক করে পাঠানোর কথা ছিল না?",
      "আমি কি ফেরত রিফান্ড পাবো?"
    ],
    replies: [
      { text: "অত্যন্ত দুঃখিত আপু, রাইডার হয়তো হ্যান্ডেল করতে গিয়ে ভুল করেছে। বদলে দিচ্ছি।", label: "এক্সচেঞ্জ আশ্বাস", next: getStep2() },
      { text: "আপনি কি শাড়ির ছেড়া জায়গার একটা ছবি তুলে দিতে পারবেন ইনবক্সে?", label: "ছবির রিকোয়েস্ট", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "ছবি এখনই দিচ্ছি দেখেন।" ,
      "আমি কাল একটা ইভেন্টে যাবো তাই এই শাড়িটা নিয়েছিলাম।" ,
      "কাল সকালে কি আপনি রেডএক্স দিয়ে না এসে পার্সোনাল রাইডার পাঠাবেন?",
      "আপনার অফিসের ঠিকানাটা কি আমাকে ইনবক্স করবেন?"
    ],
    replies: [
      { text: "জি আপু আমাদের লোক আগামীকাল ১১টার মধ্যে পৌঁছে যাবে এক্সচেঞ্জ করতে।", label: "পার্সোনাল রাইডার ১১টা", next: getStep3() },
      { text: "আমাদের অফিস পুরানা পল্টন, আপনি কাল সকাল ১০টার পর আসতে পারেন।", label: "পল্টন অফিস লোকেশন", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "পল্টন অনেক দূর হবে। রাইডার পাঠায়েন ১১টার মধ্যে।" ,
      "নতুন শাড়িটা যেন অবশ্যই ফ্রেশ থাকে।" ,
      "ধন্যবাদ ভাই।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি আপু আমরা ৩ বার কোয়ালিটি চেক করে কাল পাঠাবো। ইনশাআল্লাহ ফ্রেশ পাবেন।", label: "ভারী কোয়ালিটি চেক", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ওকে থ্যাংক ইউ।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
