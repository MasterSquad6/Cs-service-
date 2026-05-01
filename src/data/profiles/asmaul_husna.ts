import { CustomerProfile, TreeScenarioNode } from './types';

export const asmaul_husna: CustomerProfile = {
  id: "asma-053",
  name: "Asmaul Husna",
  phone: "01900112233",
  initials: "AH",
  color: "bg-amber-600",
  orderHistory: [
    { id: "ORD-053", status: "Delivered", date: "2024-04-26", items: ["Ceramic Dinner Plate Set"], total: "৳১৮৫০" }
  ],
  issueType: "Damaged",
  mood: "angry",
  tailMessage: "প্লেট গুলা সব ভেঙে গুঁড়ো হয়ে আছে ভাই!",
  tree: {
    customer: [
      "ভাই আমি কি আপনাদের কোনো ক্ষতি করছি? আমাকে কেন ভাঙা প্লেট পাঠালেন?",
      "বক্স খোলার সময় দেখি ২টা প্লেট একদম চুরমার হয়ে আছে।" ,
      "প্যাকেজিং একদম ই ভালো ছিল না।",
      "আমি কি এটার রিপ্লেসমেন্ট পাবো নাকি ঝগড়া করতে হবে?"
    ],
    replies: [
      { text: "দুঃখিত ম্যাম, ট্রানজিটে হয়তো দুর্ঘটনা ঘটেছে। আমরা রিপ্লেসমেন্ট দিচ্ছি", label: "রিপ্লেসমেন্ট গ্যারান্টি", next: getStep2() },
      { text: "একদম চিন্তা করবেন না, ভাঙা টুকরোর একটি ছবি ইনবক্সে দিন প্লিজ", label: "ছবির রিকোয়েস্ট", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "ছবি এখনই দিচ্ছি। দেখেন ডাইনিং এ কি বিচ্ছিরি অবস্থা হয়ে আছে।" ,
      "কাঁচের গুঁড়ো হাতে লেগে রক্ত বের হয়ে গেছে।" ,
      "টাকা কি ফেরত পাবো? আমি আর প্লেট নিবো না আপনাদের থেকে।",
      "আপনাদের সিইও এর নাম্বার টা কি দেওয়া যাবে?"
    ],
    replies: [
      { text: "অত্যন্ত দুঃখিত আপনার আঘাতের জন্য। আমরা পূর্ণ টাকা রিফান্ড করে দিচ্ছি", label: "পূর্ণ রিফান্ড ও দুঃখ প্রকাশ", next: getStep3() },
      { text: "সিইও স্যার হয়তো এই মুহূর্তে ব্যস্ত, আমি কাস্টমার হেড কে বলছি", label: "কাস্টমার হেড কানেকশন", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "টাকা টা বিকাশে (০১৯০০xxxxxx) সেন্ড করে দেন ১ ঘণ্টার মধ্যে।" ,
      "আমার খুব মেজাজ খারাপ হয়ে আছে।" ,
      "আপনারা নেক্সট এ এমন না করলে ভালো হবে।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি ম্যাম ১ ঘণ্টার মধ্যেই টাকা চলে যাবে। আবারো অনেক দুঃখিত।", label: "দ্রুত রিফান্ড কনফার্ম", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ওকে।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
