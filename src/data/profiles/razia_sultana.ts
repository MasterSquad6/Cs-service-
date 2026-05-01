import { CustomerProfile, TreeScenarioNode } from './types';

export const razia_sultana: CustomerProfile = {
  id: "razia-094",
  name: "Razia Sultana",
  phone: "01944112288",
  initials: "RS",
  color: "bg-blue-400",
  orderHistory: [
    { id: "ORD-094", status: "Delivered", date: "2024-04-26", items: ["Baby Diapers XL 50pcs"], total: "৳১২৫০" }
  ],
  issueType: "Wrong Product",
  mood: "frustrated",
  tailMessage: "ভাই ডায়াপার টা ছোট পাঠাইছেন অর্ডারের চেয়ে!",
  tree: {
    customer: [
      "আসসালামু আলাইকুম। ভাই আমি আপনাদের সাথে ফোনে কথা বলে এক্সএল সাইজ অর্ডার করলাম।",
      "ডেলিভারি হয়ে গেল এল সাইজ। আমার বাচ্চার গায়ে এটা একদম হচ্ছে না।" ,
      "প্যাকেটটা আমি অলরেডি একটা ছিড়েছি চেক করার জন্য।" ,
      "আপনারা কি বাকি প্যাকেট গুলো বদলে দিবেন?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম। খোলা প্যাকেট ছাড়া বাকি সব বদলে দিচ্ছি।", label: "বাকিটা বদলে দিবো", next: getStep2() },
      { text: "আমাদের স্টোরে এক্সএল সাইজ শেষ মেবি, এল সাইজ রিফান্ড করে দিবো কি?", label: "এল রিফান্ড অপশন", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "রিফান্ড লাগবেনা ভাই বদলে দিয়েন। বাচ্চা প্রস্রাব করে ভিজে যাইতেছে।",
      "আমি কি এই প্যাকেট টা ফেরত দিয়ে টাকা ব্যাক পেতে পারি?" ,
      "আপনারা কি রাইডার পাঠাবেন নাকি আমাকে বনানীতে যেতে হবে?",
      "ধন্যবাদ ভাই।"
    ],
    replies: [
      { text: "রাইডার আজ বিকেলেই আপনার ঠিকানায় গিয়ে এক্সচেঞ্জ করে দিয়ে আসবে।", label: "আজ বিকেলেই এক্সচেঞ্জ", next: getStep3() },
      { text: "৫০০ টাকা পেমেন্ট রিফান্ড বিকাশে এখনই করে দিচ্ছি অভিযোগের জন্য।", label: "৫০০ টাকা বোনাস রিফান্ড", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ধন্যবাদ ভাই হেল্প করার জন্য।" ,
      "রাইডারের নাম্বারটা কি মেসেজ করে দিবেন?",
      "বিকেল ৩টার আগে আসলে ভালো হয়।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি আপু রাইডার অবশ্যই ৩টার আগে পৌঁছাবে। আবারো অনেক দুঃখিত। ধন্যবাদ।", label: "৩টার ডেডলাইন কনফার্ম", next: getStep4() }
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
