import { CustomerProfile, TreeScenarioNode } from './types';

export const rayhan_mahmud: CustomerProfile = {
  id: "rayhan-143",
  name: "Rayhan Mahmud",
  phone: "01822331199",
  initials: "RM",
  color: "bg-slate-700",
  orderHistory: [
    { id: "ORD-143", status: "Delivered", date: "2024-04-26", items: ["LED Table Lamp"], total: "৳১২৫০" }
  ],
  issueType: "Damage",
  mood: "frustrated",
  tailMessage: "ল্যাম্পের স্ট্যান্ড টা তো বাঁকা ভাই, সোজা হয়ে দাড়ায় না!",
  tree: {
    customer: [
      "হ্যালো। আমি আজ আপনাদের থেকে ল্যাম্প টা পেলাম দপোরে।" ,
      "বক্স খুলে দেখি ল্যাম্পের নিচের স্ট্যান্ড টা এক দিকে বাঁকা।" ,
      "টেবিলে রাখলে এটা কাত হয়ে পরে যায়।" ,
      "খুব শখ করে নিয়েছিলাম কিন্তু মেজাজ টা খারাপ হয়ে গেল।"
    ],
    replies: [
      { text: "অত্যন্ত দুঃখিত ভাই, কুরিয়ারে হয়তো চাপ লেগেছিল। বদলে দিচ্ছি এখনই।", label: "কুরিয়ার ড্যামেজ ও এক্সচেঞ্জ", next: getStep2() },
      { text: "ভাই আপনি কি একটু চাপ দিয়ে সোজা করতে পারবেন? ওটা ফ্লেক্সিবল অ্যালুমিনিয়াম।", label: "সেলফ রিপেয়ার ট্রাই", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "আমি ট্রাই করছি কিন্তু মনে হচ্ছে গোঁড়া থেকে ভেঙে যাবে।" ,
      "আজ বিকেলের মধ্যে কি এক্সচেঞ্জ সম্ভব? উত্তরায় বাসা।" ,
      "চেক করে পাঠাবেন দয়া করে এবার।" ,
      "জানান জলদি।"
    ],
    replies: [
      { text: "জি ভাই আজ বিকেল ৫টার মধ্যে রাইডার ফ্রেশ পিস পৌঁছে দিবে গেটে।", label: "৫টা গেট এক্সচেঞ্জ", next: getStep3() },
      { text: "আমরা আপনার লস এর জন্য পরবর্তী অর্ডারে ৫০ টাকা ক্যাশব্যাক দিবো।", label: "৫০ টাকা ক্যাশব্যাক অফার", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ক্যাশব্যাক লাগবে না জাস্ট ভালো ল্যাম্প পাঠালেই হবে।" ,
      "রাইডার আসার আগে কল দিতে বইলেন।" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই রাইডার অবশ্যই কল দিবে। আবারো অনেক দুঃখিত। ধন্যবাদ।", label: "কল আশ্বাস ও ফিনিশ", next: getStep4() }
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
