import { CustomerProfile, TreeScenarioNode } from './types';

export const shima_chowdhury: CustomerProfile = {
  id: "shima-109",
  name: "Shima Chowdhury",
  phone: "01300998877",
  initials: "SC",
  color: "bg-orange-500",
  orderHistory: [
    { id: "ORD-109", status: "Delivered", date: "2024-04-26", items: ["Organic Honey 500g"], total: "৳৬৫০" }
  ],
  issueType: "Damage",
  mood: "annoyed",
  tailMessage: "মধুর জার টা তো ফেটে সব মেঝেতে মাখামাখি হয়ে আছে!",
  tree: {
    customer: [
      "হ্যালো। আমি আপনাদের থেকে খাঁটি সরিষার মধু নিলাম আজ।" ,
      "প্যাকেট টা যখন কুরিয়ার থেকে আনলাম দেখি নিচে একদম ভিজে এবং সব লিকেজ।" ,
      "জার টা কাঁচের ছিল তাই মনে হয় ট্রানজিটে কোথাও লেগে ফেটে গেছে।" ,
      "আপনারা কি নেক্সট টাইম প্লাস্টিক এর জারে দিতে পারেন?"
    ],
    replies: [
      { text: "অত্যন্ত দুঃখিত আপু, কাঁচের জারে দিলে গুণগত মান ভালো থাকে। বদলে দিচ্ছি।", label: "কোয়ালিটি বনাম এক্সচেঞ্জ", next: getStep2() },
      { text: "প্লাস্টিক জার আমাদের আছে, পরের বার ওটাতেই দিবো আপু। ইনশাআল্লাহ ফ্রেশ পাবেন।", label: "প্লাস্টিক জার অপশন", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "এখনকার টা কি করবো তাহলে? আমি তো কুরিয়ারে ৮০০ টাকা চার্জ সহ ফুল পেমেন্ট দিছি।" ,
      "আপনারা কি ফ্রিতে নেক্সট টা পাঠাবেন নাকি আমাকে আবার কুরিয়ার চার্জ দিতে হবে?" ,
      "খুব বিরক্তি লাগছে মধু পরিষ্কার করতে।" ,
      "সব মাছি চলে আসছে রুম এ।"
    ],
    replies: [
      { text: "আপু নেক্সট টা আমরা একদম ফ্রি শিপিং এ পাঠিয়ে দিবো আজ বিকেলেই।", label: "ফ্রি শিপিং এক্সচেঞ্জ", next: getStep3() },
      { text: "আমরা আপনার লস টুকু বিকাশে রিফান্ড করে দিচ্ছি মধু পরিমাণের ওপর ভিত্তি করে।", label: "লুস রিফান্ড বোনাস", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "রিফান্ড লাগবে না মধুই লাগবে। প্লাস্টিক জারে দয়াকরে পাঠায়েন।" ,
      "উত্তরা আজমপুর লোকেশন।" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি আপু আজমপুরে বিকালের মধ্যেই পৌঁছাবে। ধন্যবাদ সাথে থাকার জন্য।", label: "আজমপুর বিকালের প্রতিশ্রুতি", next: getStep4() }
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
