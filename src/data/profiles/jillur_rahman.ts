import { CustomerProfile, TreeScenarioNode } from './types';

export const jillur_rahman: CustomerProfile = {
  id: "jillur-108",
  name: "Jillur Rahman",
  phone: "01788334466",
  initials: "JR",
  color: "bg-slate-900",
  orderHistory: [
    { id: "ORD-108", status: "Delivered", date: "2024-04-26", items: ["Smart Door Lock"], total: "৳১২৫০০" }
  ],
  issueType: "Technical",
  mood: "frustrated",
  tailMessage: "লক টা তো কাজই করে না, শুধু লাল বাতি জ্বলে!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই আপনাদের স্মার্ট ডোর লক টা আজ ইনস্টল করলাম।" ,
      "ডোর টা লক করার পর ফিঙ্গারপ্রিন্ট দিলে শুধু বিট বিট শব্দ করে আর লাল বাতি জ্বলে।" ,
      "লক তো খুলছেই না। এটা কি ডিটেক্ট করতে পারছে না নাকি ব্যাটারি প্রবলেম?",
      "আপনারা কি লোক পাঠাতে পারবেন উত্তরা ৪ নাম্বারে?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম ভাই। মেবি ফিঙ্গারপ্রিন্ট সেট করার সময় এরর হয়েছিল।", label: "ফিঙ্গারপ্রিন্ট এরর চেক", next: getStep2() },
      { text: "আমাদের টেকনিশিয়ান রানা উত্তরাতেই আছেন, আমি ওনাকে আধঘণ্টায় পাঠাচ্ছি।", label: "রানা টেকনিশিয়ান ৩০ মিনিট", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "আমি ৩বার রিকোয়েস্ট পাঠালাম তাও খুলছে না।" ,
      "আমার গেস্টরা বাইরে দাঁড়িয়ে আছে ভাই। ইমারজেন্সি দরকার ছিল।" ,
      "রানা যদি ৩০ মিনিটে না আসে তবে আমাকে তালাটা ভেঙে ফেলতে হবে।" ,
      "দ্রুত ব্যবস্থা নেন।"
    ],
    replies: [
      { text: "ভাই দয়া করে তালা ভাঙবেন না, আমি রানার সাথে কথা বলে এখনই আপনার কল দিচ্ছি।", label: "তালা না ভাঙার রিকোয়েস্ট", next: getStep3() },
      { text: "আপনি মাস্টার কি দিয়ে ট্রাই করুন আপাতত, রানা অলরেডি রওনা দিয়ে দিছে।", label: "মাস্টার কি অ্যাডভাইস", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "মাস্টার কি দিয়ে খুলছে না। ওটা মনে হয় জাম হয়ে আছে।" ,
      "রানা আসলে ভালো। ওনার নাম্বার টা দিয়ে রাখেন।" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জ্বি রানার নাম্বার ০১৭০০-xxxxxx। উনি ৫ মিনিটের মধ্যেই আপনার কল দিবে। ধন্যবাদ।", label: "রানা কন্টাক্ট ইনফো", next: getStep4() }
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
