import { CustomerProfile, TreeScenarioNode } from './types';

export const ariful_islam: CustomerProfile = {
  id: "ariful-001",
  name: "Ariful Islam",
  phone: "01711223344",
  initials: "AI",
  color: "bg-blue-500",
  orderHistory: [
    { id: "ORD-101", status: "In Transit", date: "2024-04-20", items: ["Gaming Mouse"], total: "৳1200" }
  ],
  issueType: "Late Delivery",
  mood: "neutral",
  tailMessage: "ধন্যবাদ ভাই, আশা করি দ্রুত আসবে।",
  tree: {
    customer: [
      "আসসালামু আলাইকুম, ভাই আমার মাউসটা এখনো আসলো না কেন?",
      "২০ তারিখে অর্ডার করেছি, আজকে ২৭ তারিখ।",
      "ডেলিভারি তো ৫ দিনের মধ্যে হওয়ার কথা ছিল।"
    ],
    replies: [
      { text: "ওয়ালাইকুম আসসালাম ভাই, রাইডারের বাইকে একটু সমস্যা হয়েছিল", label: "রাইডার ইস্যু", next: getStep2() },
      { text: "আসলে বৃষ্টির কারণে আমাদের ডেলিভারি একটু স্লো হয়ে গেছে", label: "বৃষ্টির বাধা", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "বাইক নষ্ট হলে অন্য কাউকে পাঠাতে পারতেন।",
      "আমার কালকের মধ্যে মাউসটা খুব দরকার।",
      "আপনারা কি আজকের মধ্যে পাঠাতে পারবেন?"
    ],
    replies: [
      { text: "আমি এমার্জেন্সি রিকোয়েস্ট পাঠিয়ে দিচ্ছি", label: "এমার্জেন্সি", next: getStep3() },
      { text: "আজ বিকেলের মধ্যে আপনার কাছে পৌঁছে যাবে", label: "আজই পৌঁছাবে", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "বিকেলে না আসলে কিন্তু আমি অর্ডার ক্যান্সেল করে দিবো।",
      "আগেও একবার এমন হয়েছে আপনাদের সাথে।",
      "ডেলিভারি ম্যান কি কল দিবে আসার আগে?"
    ],
    replies: [
      { text: "অবশ্যই, আসার ৩০ মিনিট আগে সে কল দিবে", label: "কল দিবে", next: getStep4() },
      { text: "রাইডারকে আপনার নাম্বার দেওয়া আছে, সে যোগাযোগ করবে", label: "যোগাযোগ হবে", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "আচ্ছা ঠিক আছে। মাউসের বক্সটা ঠিক থাকবে তো?",
      "কুরিয়ার কোম্পানিগুলো অনেক সময় বক্স নষ্ট করে ফেলে।",
      "ভিতরে বাবল র‍্যাপ আছে তো?"
    ],
    replies: [
      { text: "জ্বি ভাই, আমরা ডাবল লেয়ার বাবল র‍্যাপ দিয়েছি", label: "প্যাকিং কনফার্ম", next: getStep5() },
      { text: "চিন্তা করবেন না, পার্সেলটি একদম সুরক্ষিত আছে", label: "সুরক্ষিত আছে", next: getStep5() }
    ]
  };
}

function getStep5(): TreeScenarioNode {
  return {
    customer: [
      "ঠিক আছে। পেমেন্ট তো ক্যাশে করা যাবে, তাই না?",
      "আমি কি কার্ডে পে করতে পারি এখন?",
      "অনলাইন পেমেন্ট করলে কি কোনো ডিসকাউন্ট আছে?"
    ],
    replies: [
      { text: "ক্যাশ অন ডেলিভারি এবং অনলাইন পেমেন্ট দুইটাই আছে", label: "পেমেন্ট অপশন", next: getStep6() },
      { text: "বিকাশে পেমেন্ট করলে ৫% ক্যাশব্যাক পেতে পারেন", label: "বিকাশ অফার", next: getStep6() }
    ]
  };
}

function getStep6(): TreeScenarioNode {
  return {
    customer: [
      "ক্যাশব্যাক দিলে তো ভালোই। আমি বিকাশেই দিয়ে দিবো।",
      "আচ্ছা, ডেলিভারি হওয়ার পর কি কোনো ওয়ারেন্টি কার্ড পাবো?",
      "১ বছরের ওয়ারেন্টি তো লেখা ছিল।"
    ],
    replies: [
      { text: "ইনভয়েসের সাথেই ওয়ারেন্টি কার্ড স্ট্যাম্প করা আছে", label: "ওয়ারেন্টি কার্ড", next: getStep7() },
      { text: "জ্বি ১ বছর অফিসিয়াল ওয়ারেন্টি পাবেন", label: "অফিসিয়াল পাবেন", next: getStep7() }
    ]
  };
}

function getStep7(): TreeScenarioNode {
  return {
    customer: [
      "ধন্যবাদ। আপনার ব্যবহার অনেক ভালো লাগল।",
      "ভবিষ্যতে যেন ডেলিভারি আরেকটু ফাস্ট হয় এটা খেয়াল রাখবেন।",
      "আর কোনো চার্জ নেই তো?"
    ],
    replies: [
      { text: "আমরা আমাদের ডেলিভারি টিমকে আরও আপডেট করছি", label: "টিম আপডেট", next: getStep8() },
      { text: "না ভাই, ইনভয়েসে যা আছে তাই", label: "আর চার্জ নেই", next: getStep8() }
    ]
  };
}

function getStep8(): TreeScenarioNode {
  return {
    customer: [
      "ঠিক আছে ভাই। আসসালামু আলাইকুম।",
      "Chat Ended."
    ],
    replies: []
  };
}
