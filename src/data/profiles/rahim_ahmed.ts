
import { CustomerProfile, TreeScenarioNode } from './types';


export const rahim_ahmed: CustomerProfile = {
  id: 'rahim-001',
  name: 'রহিম আহমেদ',
  phone: '+880 1700-112233',
  initials: 'RA',
  color: 'bg-indigo-600',
  issueType: 'Refund',
  mood: 'neutral',
  orderHistory: [{ id: '#BIL-102', status: 'Paid', date: '2024-04-20', items: ['Subscription'], total: '৳৫০০' }],
  tailMessage: "ধন্যবাদ ভাই।",
  tree: {
    customer: [
      "হ্যালো, আমার রিফান্ড নিয়ে কথা ছিল।",
      "অর্ডার নাম্বার #BIL-102 এর টাকা এখনো আসেনি কেন?",
      "আপনারা বলেছিলেন ৩ দিন লাগবে, এখন তো ৫ দিন হয়ে গেল।"
    ],
    replies: [
      {
        text: "দুঃখিত ভাই, আমাদের ব্যাংক সার্ভারে একটু সমস্যা ছিল",
        label: "সার্ভার ইস্যু",
        next: getStep2()
      },
      {
        text: "আসলে আপনার ট্রানজেকশনটা পেন্ডিং অবস্থায় আছে",
        label: "পেন্ডিং স্ট্যাটাস",
        next: getStep2()
      }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "ব্যাংকে সমস্যা হলে আমাকে তো আগে জানানোর দরকার ছিল।",
      "আমি তো এই টাকার অপেক্ষায় আছি।",
      "এখন কবে পাবো সেটা নিশ্চিত করে বলেন।"
    ],
    replies: [
      { text: "আমি এখনই একাউন্টস টিমের সাথে কথা বলে নিচ্ছি", label: "টিমের সাথে কথা", next: getStep3() },
      { text: "আগামীকাল দুপুরের মধ্যে আপনার টাকা পৌঁছে যাবে", label: "কালকের সময়", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "কালকে কি গ্যারান্টি আছে যে আসবেই?",
      "আপনারা তো আগেও ডেট মিস করেছেন।",
      "বিকাশ নাম্বারটা কি আবার চেক করবেন নাকি?"
    ],
    replies: [
      { text: "হ্যাঁ, নাম্বারটি দিন আমি মিলিয়ে নিচ্ছি", label: "নাম্বার চেক", next: getStep4() },
      { text: "আমাদের সিস্টেমে নাম্বারটি সেভ আছে, চিন্তা করবেন না", label: "সিস্টেম সেভ", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "নাম্বারটা হলো ০১৭০০১১২২৩৩।",
      "অ্যামাউন্ট তো পুরো ৫০০ টাকাই পাবো তাই না?",
      "কোনো চার্জ কাটবেন না তো আবার?"
    ],
    replies: [
      { text: "পুরো টাকাই রিফান্ড হবে, কোনো চার্জ নেই", label: "চার্জ ফ্রি", next: getStep5() },
      { text: "হ্যাঁ ভাই, ৫০০ টাকাই আপনার একাউন্টে যাবে", label: "কনফার্ম অ্যামাউন্ট", next: getStep5() }
    ]
  };
}

function getStep5(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা ঠিক আছে। পেমেন্ট পাওয়ার পর কি কোনো মেসেজ দিবেন?",
      "নাকি আমাকেই চেক করতে হবে বারবার?",
      "অ্যাপে কি কোনো নোটিফিকেশন আসবে?"
    ],
    replies: [
      { text: "সিস্টেম থেকে অটোমেটিক মেসেজ চলে যাবে", label: "অটো মেসেজ", next: getStep6() },
      { text: "আমি আলাদাভাবে আপনাকে কনফার্ম করে দিবো", label: "ম্যানুয়াল কনফার্ম", next: getStep6() }
    ]
  };
}

function getStep6(): TreeScenarioNode {
  return {
    customer: [
      "আপনার ব্যবহার অনেক ভালো, কিন্তু সিস্টেমটা একটু স্লো।",
      "পরের বার থেকে যেন এমন না হয় খেয়াল রাখবেন।",
      "আপনাদের থেকে আর অর্ডার করতে ভয় লাগছে।"
    ],
    replies: [
      { text: "এমন আর হবে না, আমরা সিস্টেম আপডেট করছি", label: "সিস্টেম আপডেট", next: getStep7() },
      { text: "আমাদের সাথে থাকার জন্য ধন্যবাদ, আমরা আরও সতর্ক হবো", label: "সতর্কতা", next: getStep7() }
    ]
  };
}

function getStep7(): TreeScenarioNode {
  return {
    customer: [
      "আশা করি তাই হবে। আচ্ছা রিফান্ড স্লিপ কি মেইল করবেন?",
      "যাতে কোনো সমস্যা হলে আমি দেখাতে পারি।",
      "রেফারেন্স নাম্বারটা কি দেওয়া যাবে?"
    ],
    replies: [
      { text: "রিফারেন্স নাম্বারটি হলো REF-9901", label: "রেফারেন্স দিন", next: getStep8() },
      { text: "আমরা আপনার ইমেইলে স্লিপটি পাঠিয়ে দিচ্ছি", label: "ইমেইল স্লিপ", next: getStep8() }
    ]
  };
}

function getStep8(): TreeScenarioNode {
  return {
    customer: [
      "ধন্যবাদ। ইমেইলটা পেলে আমি নিশ্চিন্ত হবো।",
      "আপনার নামটা কি জানতে পারি?",
      "ভবিষ্যতে দরকার হলে যেন আপনার সাথে কথা বলতে পারি।"
    ],
    replies: [
      { text: "আমার নাম আকাশ, আমি এখানে সাপোর্ট লিড", label: "নাম আকাশ", next: getStep9() },
      { text: "আমি কাস্টমার কেয়ার টিম থেকে বলছি, সবসময় পাশে আছি", label: "টিম মেম্বার", next: getStep9() }
    ]
  };
}

function getStep9(): TreeScenarioNode {
  return {
    customer: [
      "ঠিক আছে আকাশ ভাই। অনেক হেল্প করলেন।",
      "আশা করি আগামীকাল টাকাটা পেয়ে যাবো।",
      "আপনার দিনটি শুভ হোক।"
    ],
    replies: [
      { text: "আপনাকেও ধন্যবাদ ভাই, ভালো থাকবেন", label: "বিদায় ১", next: getStep10() },
      { text: "শুভ কামনা রইলো আপনার জন্য", label: "বিদায় ২", next: getStep10() }
    ]
  };
}

function getStep10(): TreeScenarioNode {
  return {
    customer: [
      "ধন্যবাদ। আসসালামু আলাইকুম!",
      "Chat Ended."
    ],
    replies: []
  };
}

