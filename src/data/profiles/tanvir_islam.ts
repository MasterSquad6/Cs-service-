
import { CustomerProfile, TreeScenarioNode } from './types';

export const tanvir_islam: CustomerProfile = {
  id: 'tanvir-003',
  name: 'তানভীর ইসলাম',
  phone: '+880 1912-334455',
  initials: 'TI',
  color: 'bg-green-600',
  issueType: 'Technical',
  mood: 'neutral',
  orderHistory: [{ id: '#SUB-505', status: 'Active', date: '2024-04-15', items: ['Premium Plan'], total: '৳৯৯৯' }],
  tailMessage: "ধন্যবাদ, অনেক উপকার হলো।",
  tree: {
    customer: [
      "আসসালামু আলাইকুম, আমি লগইন করতে পারছি না।",
      "পাসওয়ার্ড রিসেট দিয়েছি কিন্তু ইমেইলে কোড আসছে না।",
      "আমার অনেক জরুরি কাজ আটকে আছে।",
      "আপনারা কি একটু দেখবেন কোনো সমস্যা হয়েছে কি না?"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম ভাই, আপনি স্প্যাম ফোল্ডার চেক করেছেন?", label: "স্প্যাম চেক", next: getStep2() },
      { text: "আসলে আজ ইমেল সার্ভারে একটু লোড বেশি ছিল", label: "সার্ভার লোড", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "জ্বি স্প্যাম ফোল্ডার দেখেছি, সেখানেও নেই।",
      "আমার প্রোফাইলে কি কোনো সমস্যা হয়েছে?",
      "১০ মিনিট ধরে ট্রাই করছি কোড আসছে না কেন?",
      "ফোনে ওটিপি পাঠানো যাবে?"
    ],
    replies: [
      { text: "আমি ম্যানুয়ালি ইমেইলে কোড পাঠিয়ে দিচ্ছি", label: "ম্যানুয়াল ইমেইল", next: getStep3() },
      { text: "জ্বি আপনার ফোনে ওটিপি পাঠানো হয়েছে", label: "ফোন ওটিপি", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "হ্যাঁ কোড এসেছে। ৬ ডিজিটের কোড তো এটাই?",
      "এখন সাবমিট দিয়ে পাসওয়ার্ড রিসেট করছি।",
      "পরের বার থেকে কি ফিঙ্গারপ্রিন্ট দেওয়া যাবে?",
      "লগইন ইমেইলটা কি পাল্টানো সম্ভব?"
    ],
    replies: [
      { text: "অবশ্যই, সেটিংসে গিয়ে ইমেইল পাল্টাতে পারবেন", label: "ইমেইল চেঞ্জ", next: getStep4() },
      { text: "ফিঙ্গারপ্রিন্ট সুবিধা আমাদের অ্যাপে যোগ করা হয়েছে", label: "বায়োমেট্রিক সুবিধা", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা থ্যাংক ইউ। এবার লগইন হলো।",
      "কাস্টমার সাপোর্ট তো দেখি অনেক ফাস্ট!",
      "আশা করি আমার প্রিমিয়াম প্ল্যান টা কাজ করবে এখন।",
      "একটা কনফিগারেশন এর ব্যাপার ছিল।"
    ],
    replies: [
      { text: "আপনার প্রিমিয়াম প্ল্যান এখন সচল আছে", label: "প্ল্যান এর চেক", next: getStep5() },
      { text: "কনফিগারেশন এর জন্য আমি গাইড পাঠিয়ে দিচ্ছি", label: "গাইড দিন", next: getStep5() }
    ]
  };
}

function getStep5(): TreeScenarioNode {
  return {
    customer: [
      "ঠিক আছে। গাইডটা মেইল এ আসবে তো?",
      "আজকের মতো কাজ হয়ে গেছে।",
      "ধন্যবাদ ভাই হেল্পের জন্য।"
    ],
    replies: [
      { text: "আপনাকেও ধন্যবাদ ভাই, শুভ দিন", label: "বিদায় ১", next: getStep6() },
      { text: "কোনো সমস্যা হলে আবার সরাসরি নক দিবেন", label: "বিদায় ২", next: getStep6() }
    ]
  };
}

function getStep6(): TreeScenarioNode {
  return {
    customer: [
      "অবশ্যই জানাবো। আপনাদের সার্ভিস আসলেই টপ লেভেল।",
      "ধন্যবাদ ভাই, আসসালামু আলাইকুম।"
    ],
    replies: []
  };
}
