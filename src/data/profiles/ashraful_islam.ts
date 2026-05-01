import { CustomerProfile, TreeScenarioNode } from './types';

export const ashraful_islam: CustomerProfile = {
  id: "ashraf-095",
  name: "Ashraful Islam",
  phone: "01788229988",
  initials: "AI",
  color: "bg-red-700",
  orderHistory: [
    { id: "ORD-095", status: "Delivered", date: "2024-04-26", items: ["Gaming Headset X2"], total: "৳৪৫০০" }
  ],
  issueType: "Technical",
  mood: "annoyed",
  tailMessage: "হেডসেটের মাইক টা তো অনেক নয়েজ করে ভাই!",
  tree: {
    customer: [
      "ভাই আপনাদের থেকে ৪ হাজার টাকার গেমিং হেডসেট নিলাম।" ,
      "টিমওয়ার্ক এ যখন কথা বলি বন্ধুরা বলে আমার সাউন্ড অনেক দূর থেকে আসতেছে।" ,
      "সাথে শুধু বাতাসের শব্দ আর নয়েজ যায়।" ,
      "আপনারা কি এটা বদলে দিবেন নাকি ওয়ারেন্টি চেক করতে হবে?"
    ],
    replies: [
      { text: "ভাই আপনি কি ইউএসবি ড্রাইভার টা আপডেট করেছেন? একটু চেক করুন", label: "ড্রাইভার আপডেট চেক", next: getStep2() },
      { text: "দুঃখিত ভাই, এটার কানেকশন বা জ্যাকে জং ধরলে এমন হতে পারে। নতুন বদলে দিচ্ছি।", label: "নতুন বদলে দিচ্ছি আশ্বাস", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "উইন্ডোজ এ সব আপডেট করা ভাই। জ্যাকে জং ধরার তো প্রশ্নই আসে না নতুন প্রোডাক্ট।" ,
      "আমি কি আপনাদের উত্তরা শপ এ গিয়ে ওখানেই বদলে নিতে পারি আজই?" ,
      "রাতে আমার গেমিং সেশন আছে একটা।" ,
      "তাড়াতাড়ি বলেন।"
    ],
    replies: [
      { text: "জি ভাই উত্তরায় স্টকে শেষ পিস আছে, এখনই গিয়ে রনিকে বললে বদলে দিবে।", label: "উত্তরা রনি কন্টাক্ট", next: getStep3() },
      { text: "কাল সকালে রাইডার পাঠাতে পারবো, আজ শপে অনেক ভিড় ভাই।", label: "কাল সকাল এক্সচেঞ্জ", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ওকে আমি উত্তরায় আসছি ২০ মিনিটের মধ্যে।" ,
      "রনিকে বলে রাইখেন যেন আর ঝামেলা না হয়।" ,
      "ধন্যবাদ হেল্প করার জন্য।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই আমি রনিকে অলরেডি কল দিয়ে জানিয়ে দিয়েছি। দেখা হবে ভাই।", label: "রনিকে কল কনফার্ম", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "থ্যাংকস ভাই।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
