import { CustomerProfile, TreeScenarioNode } from './types';

export const maruf_billah: CustomerProfile = {
  id: "maruf-155",
  name: "Maruf Billah",
  phone: "01722990011",
  initials: "MB",
  color: "bg-slate-700",
  orderHistory: [
    { id: "ORD-155", status: "Delivered", date: "2024-04-26", items: ["Electric Kettle 1.8L"], total: "৳১২৫০" }
  ],
  issueType: "Damage",
  mood: "angry",
  tailMessage: "কেতলিটা তে একটা ডেন্ট আছে ভাই, মনে হয় চাপা খেছে!",
  tree: {
    customer: [
      "হ্যালো। আমি আজ আপনাদের থেকে কেতলি টা পেলাম দপোরে।" ,
      "প্যাকেট খুলে দেখি কেতলির এক সাইডে বেশ বড় একটা ডেন্ট।" ,
      "এটা তো দেখতে খুব খারাপ লাগছে। চেক করে পাঠানোর কথা ছিল না?",
      "আপনারা কি ফ্রেশ একটা পাঠাতে পারবেন আজই?"
    ],
    replies: [
      { text: "অত্যন্ত দুঃখিত ভাই, ট্রানজিটে ধাক্কা লেগে এমন হতে পারে। বদলে দিচ্ছি।", label: "ট্রানজিট ডেন্ট ও এক্সচেঞ্জ", next: getStep2() },
      { text: "ভাই আপনি কি একটু চাপ দিয়ে সোজা করতে পারবেন ভেতরে হাত দিয়ে?", label: "ডেন্ট সোজা করার ট্রাই", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "আমি সোজা করতে পারবো না ভাই স্টিল অনেক শক্ত।" ,
      "আজ বিকেলের মধ্যে কি রাইডার পাঠাবেন উত্তরায়?",
      "কাল আমার মেহমান আসবে।" ,
      "জানান জলদি।"
    ],
    replies: [
      { text: "জি ভাই আজ বিকেল ৫টার মধ্যে রাইডার ফ্রেশ পিস পৌঁছে দিবে গেটে।", label: "৫টা গেট এক্সচেঞ্জ কেতলি", next: getStep3() },
      { text: "আমরা এই লসের জন্য পরবর্তী অর্ডারে ১০০ টাকা ক্যাশব্যাক দিবো।", label: "১০০ টাকা ক্যাশব্যাক কেতলি", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ক্যাশব্যাক লাগবে না জাস্ট ভালো কেতলি পাঠালেই হবে।" ,
      "রাইডার আসার আগে কল দিতে বইলেন।" ,
      "ধন্যবাদ।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ভাই রাইডার অবশ্যই কল দিবে। আবারো অনেক দুঃখিত। ধন্যবাদ।", label: "কল আশ্বাস ও ফিনিশ কেতলি", next: getStep4() }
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
