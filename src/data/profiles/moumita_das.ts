import { CustomerProfile, TreeScenarioNode } from './types';

export const moumita_das: CustomerProfile = {
  id: "moumita-098",
  name: "Moumita Das",
  phone: "01944552233",
  initials: "MD",
  color: "bg-purple-400",
  orderHistory: [
    { id: "ORD-098", status: "Delivered", date: "2024-04-26", items: ["Diamond Cut Earrings"], total: "৳১২৫০" }
  ],
  issueType: "Damage",
  mood: "frustrated",
  tailMessage: "কানের দুলের হুকটা তো বাঁকা ভাই!",
  tree: {
    customer: [
      "হ্যালো। আমি আপনাদের থেকে ডায়মন্ড কাট দুল জোড়া নিলাম মাত্র।" ,
      "প্যাকেট খোলার পর দেখি বাম কানের দুলটার হুক একদম বাঁকা হয়ে আছে।" ,
      "এটা তো কানে লাগাতে পারছি না। ভেঙে যাওয়ার ভয় হচ্ছে সোজা করতে গেলে।" ,
      "আপনারা কি ফ্রেশ একটা পাঠাতে পারবেন আজ?"
    ],
    replies: [
      { text: "অত্যন্ত দুঃখিত আপু, আপনি একটু সফটলি সোজা করলেই হয়ে যাবে ইনশাআল্লাহ।", label: "সোজা করার অ্যাডভাইস", next: getStep2() },
      { text: "জ্বি আপু আমরা আপনার জন্য নতুন ১ জোড়া দুল এখনই লজিস্টিক এ দিচ্ছি।", label: "নতুন জোড়া লজিস্টিক", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "সোজা করতে গিয়ে যদি ভেঙে যায় তখন তো আপনারা বদলে দিবেন না।" ,
      "আপনারা কি ডেলিভারি চার্জ মেকআপ করবেন নেক্সট অর্ডারে?" ,
      "কাল একটা ঈদ এর দাওয়াতে যাবো তাই এটা কেনা।" ,
      "ধন্যবাদ তবে সাবধানে প্যাক করবেন।"
    ],
    replies: [
      { text: "অবশ্যই আপু, আপনার নেক্সট ডেলিভারি একদম ফ্রি থাকবে আমাদের পক্ষ থেকে।", label: "পরবর্তী শিপিং ফ্রি", next: getStep3() },
      { text: "রাইডার আজই বিকেলে যাবে, দয়া করে বাঁকা দুলটা তাকে ফেরত দিবেন।", label: "আজি বিকেলে এক্সচেঞ্জ", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "আজি বিকেলে হলে তো হয়ে যাবে।" ,
      "আমি কি বক্সে করে রাইডারকে দিবো নাকি শুধু দুল?" ,
      "ধন্যবাদ হেল্প করার জন্য।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জ্বি আপু বক্স সহ রাইডারকে হ্যান্ডওভার করবেন। অনেক ধন্যবাদ সাথে থাকার জন্য।", label: "বক্স সহ কালেকশন", next: getStep4() }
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
