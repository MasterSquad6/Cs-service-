import { CustomerProfile, TreeScenarioNode } from './types';

export const farhana_akter_laboni: CustomerProfile = {
  id: "farhana-115",
  name: "Farhana Akter Laboni",
  phone: "01344112233",
  initials: "FAL",
  color: "bg-indigo-600",
  orderHistory: [
    { id: "ORD-115", status: "Delivered", date: "2024-04-26", items: ["Kitchen Set Cabinet"], total: "৳৪৫০০০" }
  ],
  issueType: "Late Delivery",
  mood: "frustrated",
  tailMessage: "ভাই টেকনিশিয়ান তো আজ আসার কথা ছিল, ১০টা বেজে গেল!",
  tree: {
    customer: [
      "হ্যালো ভাই। আপনাদের কিচেন সেট টা তো ড্রইং রুমে পরে আছে কাল থেকে।" ,
      "আজ সকালে আসার কথা ছিল টেকনিশিয়ান টিম এর কিন্তু এখনও ফোন পেলাম না উনাদের।" ,
      "আমার রান্নাঘর তো পুরা অগোছালো হয়ে আছে।" ,
      "কখন আসবে উনারা একটু বলবেন?"
    ],
    replies: [
      { text: "দুঃখিত আপু, উনারা আজিমপুর এ একটা কাজ এ ফেঁসে গেছেন। ১১টায় যাবেন।", label: "আজিমপুর ম্যালফাংশন ১১টা", next: getStep2() },
      { text: "আমরা দ্রুত ৩ জনের শক্তিশালী টিম আপনার ঠিকানায় পাঠাচ্ছি ১২টার মধ্যে।", label: "৩ জন টিম ১২টা", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "১১টা ও অনেক দেরি। আমার ১টার মধ্যে রান্না শেষ করতে হবে।" ,
      "আপনারা কেন কথা দিয়ে কথা রাখেন না ভাই?" ,
      "যদি উনারা ১টার মধ্যে শেষ করতে না পারে তবে আমি পুরো টাকা রিফান্ড চাই।" ,
      "তাড়াতাড়ি ব্যবস্থা নেন।"
    ],
    replies: [
      { text: "জি আপু আমরা টেকনিশিয়ানের সাথে কন্টাক্ট করেছি, উনি ২০ মিনিটে ঢুকছেন।", label: "টেকনিশিয়ান ২০ মিনিট", next: getStep3() },
      { text: "আমরা কি আপনার রান্নার জন্য লাঞ্চ এর রিফান্ড বোনাস টা অ্যাড করবো ম্যাম?", label: "লাঞ্চ বোনাস প্রস্তাব", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "লাঞ্চ এর রিফান্ড কি হবে ভাই? তাড়াতাড়ি লোক পাঠান।" ,
      "উনারা আসলে কল দিতে পাইয়েন।" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি আপু টেকনিশিয়ান কল দিবে এখনই। আমরা লাইন এ আছি। ধন্যবাদ।", label: "লাইন এ মনিটরিং কনফার্ম", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "থ্যাংক ইউ ভাই।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
