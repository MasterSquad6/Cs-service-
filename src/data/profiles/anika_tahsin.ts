import { CustomerProfile, TreeScenarioNode } from './types';

export const anika_tahsin: CustomerProfile = {
  id: "anika-049",
  name: "Anika Tahsin",
  phone: "01444555666",
  initials: "AT",
  color: "bg-emerald-500",
  orderHistory: [
    { id: "ORD-049", status: "Processing", date: "2024-04-27", items: ["Skincare Set"], total: "৳৩৫০০" }
  ],
  issueType: "Payment",
  mood: "worried",
  tailMessage: "বিকাশ থেকে ২ বার টাকা কেটে নিল ভাই!",
  tree: {
    customer: [
      "ভাই আমি আপনাদের থেকে স্কিনকেয়ার সেট কিনলাম মাত্র।",
      "পেমেন্ট করার সময় আমার বিকাশ থেকে ২ বার ৩৫০০ টাকা করে কাটা হলো!",
      "কিন্তু অর্ডারে দেখাচ্ছে একটা টোটাল ই পেড।" ,
      "অতিরিক্ত ৩৫০০ টাকা কি ফেরত পাবো?"
    ],
    replies: [
      { text: "নিশ্চয়ই পাবেন ম্যাম। ট্রানজ্যাকশন আইডি ২টা আমাদের এখানে পাঠান", label: "ট্রানজ্যাকশন আইডি", next: getStep2() },
      { text: "বিকাশ এপ এ গিয়ে হিস্টোরি এর একটা স্ক্রিনশট দিতে পারেন কি?", label: "স্ক্রিনশট রিকোয়েস্ট", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "স্ক্রিনশট দিয়েছি দেখেন।" ,
      "২ বার ই সাকসেসফুল দেখাচ্ছে।" ,
      "আমার টাকা রিফান্ড হতে কতক্ষণ লাগবে?",
      "খুব টেনশন হচ্ছে।"
    ],
    replies: [
      { text: "আমরা আপনার ডাটা পেয়েছি। ২৪ ঘণ্টার মধ্যে আপনার বিকাশে রিফান্ড চলে যাবে", label: "২৪ ঘণ্টায় রিফান্ড", next: getStep3() },
      { text: "বিকাশ গেটওয়ে এর টেকনিক্যাল প্রবলেমে এটা হয়েছে। চিন্তা করবেন না।", label: "গেটওয়ে ইস্যু আশ্বাস", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "জ্বি ধন্যবাদ ভাই।" ,
      "রিফান্ড হয়ে গেলে কি কনফার্মেশন মেসেজ পাবো?",
      "দ্রুত করার চেষ্টা করেন।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি অবশ্যই ম্যাম। রিফান্ড সাকসেসফুল হলে মেসেজ পাবেন। শুভ দিন।", label: "মেসেজ আশ্বাস", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "থ্যাংক ইউ।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
