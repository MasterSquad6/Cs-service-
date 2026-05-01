import { CustomerProfile, TreeScenarioNode } from './types';

export const srabonti_das: CustomerProfile = {
  id: "srabonti-002",
  name: "Srabonti Das",
  phone: "01822334455",
  initials: "SD",
  color: "bg-pink-500",
  orderHistory: [
    { id: "ORD-202", status: "Cancelled", date: "2024-04-15", items: ["Skincare Set"], total: "৳2500" }
  ],
  issueType: "Refund",
  mood: "angry",
  tailMessage: "অপেক্ষা করছি ইমেইলটার জন্য।",
  tree: {
    customer: [
      "আমার রিফান্ডের টাকা এখনো আসেনি কেন?",
      "১৫ তারিখে অর্ডার ক্যান্সেল করেছি।",
      "আপনাদের থেকে তো কোনো রেসপন্স পাচ্ছি না।"
    ],
    replies: [
      { text: "দুঃখিত আপু, আমাদের ব্যাংক সাইডে একটু টেকনিক্যাল প্রবলেম ছিল", label: "ব্যাংক প্রবলেম", next: getStep2() },
      { text: "আসলে রিফান্ড রিকোয়েস্টটি পেন্ডিং অবস্থায় ছিল", label: "পেন্ডিং রিকোয়েস্ট", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "টেকনিক্যাল প্রবলেম কি সারাজীবন চলবে?",
      "আমি তো এই টাকাটা দিয়ে অন্য কাজ করবো।",
      "এখন কতক্ষণ লাগবে সেটা বলেন।"
    ],
    replies: [
      { text: "আমি এখনই একাউন্টস টিমের সাথে কথা বলে রিসলভ করছি", label: "টিমের সাথে কথা", next: getStep3() },
      { text: "আগামী ২৪ ঘণ্টার মধ্যে আপনার টাকা পৌঁছে যাবে", label: "২৪ ঘণ্টা সময়", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "২৪ ঘণ্টা পর না আসলে আমি কিন্তু লিগ্যাল ব্যবস্থা নিবো।",
      "আপনাদের ফেসবুক পেজেও আমি রিভিউ দিয়ে দিবো।",
      "বিকাশ নাম্বারে কি টাকাটা যাবে?"
    ],
    replies: [
      { text: "জ্বি, আপনার যে নাম্বার থেকে পেমেন্ট হয়েছিল সেটাই যাবে", label: "সেম নাম্বার", next: getStep4() },
      { text: "আপনি যদি অন্য নাম্বারে চান তাও সম্ভব", label: "অন্য নাম্বার", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ঐ নাম্বারেই পাঠান। ০১৮২২৩৩৪৪৫৫।",
      "ট্রানজেকশন আইডি টা কি আমাকে মেসেজ করবেন?",
      "আমি তো কোনো প্রুফ পাবো না না হলে।"
    ],
    replies: [
      { text: "অবশ্যই, আপনার ফোনে এসএমএস চলে যাবে", label: "এসএমএস আসবে", next: getStep5() },
      { text: "আমরা একটা ইমেইলও পাঠিয়ে দিবো কনফার্মেশনের জন্য", label: "ইমেইল পাবে", next: getStep5() }
    ]
  };
}

function getStep5(): TreeScenarioNode {
  return {
    customer: [
      "ইমেইলটা তাড়াতাড়ি পাঠান।",
      "আর আপনাদের কাস্টমার কেয়ারে কল করলে কেউ রিসিভ করে না কেন?",
      "আমি কি সবসময় চ্যাটেই কথা বলবো?"
    ],
    replies: [
      { text: "দুঃখিত আপু, কল ভলিউম অনেক বেশি ছিল", label: "কল ভলিউম", next: getStep6() },
      { text: "আমাদের কাস্টমার কেয়ার টিম মেম্বার আরও বাড়াচ্ছি", label: "টিম বাড়ছে", next: getStep6() }
    ]
  };
}

function getStep6(): TreeScenarioNode {
  return {
    customer: [
      "আশা করি নেক্সট টাইম এমন হবে না।",
      "প্রোডাক্টটা তো অনেকদিন পরে আসবে না কি?",
      "আমি যদি আবার অর্ডার করি?"
    ],
    replies: [
      { text: "নেক্সট অর্ডারে আপনি ১০% এক্সট্রা ডিসকাউন্ট পাবেন", label: "অফার ডিসকাউন্ট", next: getStep7() },
      { text: "জ্বি, আমরা দ্রুত ডেলিভারি করার চেষ্টা করবো", label: "দ্রুত ডেলিভারি", next: getStep7() }
    ]
  };
}

function getStep7(): TreeScenarioNode {
  return {
    customer: [
      "ডিসকাউন্ট কুপন কোডটা আজকেই দিন।",
      "আমি ইমেইলটা চেক করছি এখন।",
      "ধন্যবাদ।"
    ],
    replies: [
      { text: "ইমেইলটি চেক করুন, আমি পাঠিয়ে দিয়েছি", label: "পাঠিয়ে দিয়েছি", next: getStep8() },
      { text: "কুপন কোডটি হলো REFUND10", label: "কুপন কোড", next: getStep8() }
    ]
  };
}

function getStep8(): TreeScenarioNode {
  return {
    customer: [
      "পেয়েছি। ভালো থাকবেন।",
      "Chat Ended."
    ],
    replies: []
  };
}
