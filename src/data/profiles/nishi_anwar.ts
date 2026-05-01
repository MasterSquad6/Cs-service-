import { CustomerProfile, TreeScenarioNode } from './types';

export const nishi_anwar: CustomerProfile = {
  id: "nishi-137",
  name: "Nishi Anwar",
  phone: "01944223366",
  initials: "NA",
  color: "bg-pink-400",
  orderHistory: [
    { id: "ORD-137", status: "Delivered", date: "2024-04-26", items: ["Makeup Storage Box"], total: "৳১২৫০" }
  ],
  issueType: "Damage",
  mood: "upset",
  tailMessage: "বক্সের কোণায় একটু ফাটল আছে ভাই!",
  tree: {
    customer: [
      "হ্যালো। আমি আজ দুপুরে আপনাদের থেকে মেকআপ বক্স টা নিলাম।" ,
      "খোলার পর দেখি নিচের বাঁকে একটু লম্বা ফাটল দেখা যাচ্ছে।" ,
      "এটা তো ভেঙে যেতে পারে কয়েকদিন ইউজ করলে।" ,
      "আপনারা কি ফ্রেশ একটা পাঠাতে পারবেন আজ?"
    ],
    replies: [
      { text: "অত্যন্ত দুঃখিত আপু, রাইডার হয়তো হ্যান্ডেল করতে গিয়ে মিস্টেক হয়েছে। বদলে দিচ্ছি।", label: "রাইডার এরর ও এক্সচেঞ্জ", next: getStep2() },
      { text: "আপনি কি বক্সের ড্যামেজ জায়গার একটি ছবি ইমেইল বা ইনবক্স করতে পারবেন?", label: "ছবির রিকোয়েস্ট ড্যামেজ", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "ছবি এখনই পাঠিয়েছি দেখেন প্যাকের নিচে পুরাটা ফাটল।" ,
      "আমি কাল ভোরে ট্যুর এ যাবো তাই এই বক্স টা নিয়েছিলাম দরকার ছিল।" ,
      "আজ সন্ধ্যার মধ্যে কি রাইডার পাঠাবেন উত্তরায়?",
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "জি আপু আজ সন্ধ্যা ৭টার মধ্যে রাইডার ফ্রেশ পিস পৌঁছে দিবে গেটে।", label: "সন্ধ্যা ৭টা ডেডলাইন", next: getStep3() },
      { text: "আমরা আপনার লস এর জন্য পরবর্তী অর্ডারে ১০০ টাকা ছাড় দিচ্ছি।", label: "১০০ টাকা ছাড় অফার", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ছাড় লাগবে না ফ্রেশ বক্স ই লাগবে সন্ধ্যার মধ্যে।" ,
      "রাইডার আসার আগে কল দিতে বইলেন।" ,
      "ধন্যবাদ হেল্প করার জন্য।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি আপু রাইডার অবশ্যই কল দিবে। আবারো অনেক দুঃখিত। ধন্যবাদ।", label: "রাইডার কল আশ্বাস ও ফিনিশ", next: getStep4() }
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
