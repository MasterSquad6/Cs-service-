import { CustomerProfile, TreeScenarioNode } from './types';

export const raisa_akter: CustomerProfile = {
  id: "raisa-133",
  name: "Raisa Akter",
  phone: "01944111333",
  initials: "RA",
  color: "bg-pink-600",
  orderHistory: [
    { id: "ORD-133", status: "Delivered", date: "2024-04-26", items: ["Silk Scarf Pink"], total: "৳৪৫০" }
  ],
  issueType: "Wrong Product",
  mood: "frustrated",
  tailMessage: " স্কার্ফটা তো ছেড়া ভাই একদম মাঝখানে!",
  tree: {
    customer: [
      "হ্যালো। আমি আপনাদের থেকে স্কার্ফ টা নিলাম মাত্র প্যাকেট খোলার পর দেখি মাঝখানে গোল হয়ে ছেড়া।" ,
      "মনে হচ্ছে পোকা কেটে ফেলছে বা প্যাকিং এ মিস্টেক ছিল।" ,
      "এটা তো পড়ার একদম যোগ্য না। চেক করে পাঠানোর কথা ছিল না?",
      "আপনারা কি ফ্রেশ একটা পাঠাতে পারবেন আজ?"
    ],
    replies: [
      { text: "অত্যন্ত দুঃখিত আপু, মেবি স্টোরে কোয়ালিটি চেক এ গাফিলতি হয়েছে। সরি।", label: "কোয়ালিটি ফেইল সরি", next: getStep2() },
      { text: "জি আপু আজ বিকেলেই রাইডার দিয়ে বদলে ফ্রেশ পিস পাঠিয়ে দিচ্ছি।", label: "বিকেলে এক্সচেঞ্জ কনফার্ম", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "বিকেল ৪টার মধ্যে আসলে ভালো। রাইডারকে আগে কল দিতে বইলেন।" ,
      "পুরাতন টা কি রাইডার নিয়ে যাবে এখনই?",
      "উত্তরা আজমপুর লোকেশন।" ,
      "ধন্যবাদ ভাই।"
    ],
    replies: [
      { text: "জি আপু ৪টায় রাইডার গেটে কল দিবে এবং পুরাতন টা নিয়ে নিবে।", label: "৪টা ডেডলাইন আজমপুর", next: getStep3() },
      { text: "আমরা কি আপনার কষ্টের জন্য নেক্সট অর্ডারে ২০% ডিসকাউন্ট দিতে পারি?", label: "২০% প্রোমো অফার", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ডিসকাউন্ট লাগবে না বদলে দিলেই হবে যদি পরেরটা ভালো হয়।" ,
      "আপনার রাইডার আসলে আমারা এটাকে দিয়া দিবো।" ,
      "ধন্যবাদ হেল্প করার জন্য।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি আপু আমরা ৩ বার চেক করে কাল পাঠাবো। ইনশাআল্লাহ ফ্রেশ পাবেন। ধন্যবাদ।", label: "চেক ও বিদায়", next: getStep4() }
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
