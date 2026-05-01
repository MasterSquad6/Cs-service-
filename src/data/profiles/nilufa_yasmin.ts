import { CustomerProfile, TreeScenarioNode } from './types';

export const nilufa_yasmin: CustomerProfile = {
  id: "nilufa-151",
  name: "Nilufa Yasmin",
  phone: "01855110033",
  initials: "NY",
  color: "bg-teal-700",
  orderHistory: [
    { id: "ORD-151", status: "Delivered", date: "2024-04-26", items: ["Face Serum Vitamin C"], total: "৳১২৫০" }
  ],
  issueType: "Damage",
  mood: "worried",
  tailMessage: "সিরামের মুখ টা তো লুজ ভাই, সব নিচে পরে ভিজে গেছে!",
  tree: {
    customer: [
      "হ্যালো। আমি আপনাদের থেকে যে সিরাম টা নিলাম সেটার বোতল প্যাকেট থেকে বের করেই দেখি ভেজা।" ,
      "বোতলের মুখ টা ঠিক মতো লাগানো ছিল না মনে হয়।" ,
      "সিরাম তো অর্ধেকের বেশি প্যাকেটে ঢুকে গেছে।" ,
      "আপনারা কি ফ্রেশ এক প্যাকেট বোতল পাঠাবেন?"
    ],
    replies: [
      { text: "অত্যন্ত দুঃখিত আপু, ট্রানজিটে ধাক্কা লেগে ক্যাপ লুজ হয়ে থাকতে পারে। বদলে দিচ্ছি।", label: "ক্যাপ লুজ ড্যামেজ এক্সচেঞ্জ", next: getStep2() },
      { text: "ক্ষমা চাচ্ছি এই অনাকাঙ্ক্ষিত অঘটনে। রাইডার আজ বিকেলেই গেটে যাবে এক্সচেঞ্জ করতে।", label: "বিকেলের এক্সচেঞ্জ আশ্বাস সিরাম", next: getStep2() }
    ]
  }
};

function getStep2(): TreeScenarioNode {
  return {
    customer: [
      "বিকেল ৩টার আগে আসলে ভালো। আমি ৪টায় বের হবো।" ,
      "নতুন টা কি লিকপ্রুফ প্যাকেটিং করে দিবেন দয়াকরে?" ,
      "আমার খুব শখ ছিল এটা ইউজ করার।" ,
      "ধন্যবাদ ভাই।"
    ],
    replies: [
      { text: "জি আপু বাবল র‍্যাপ করে হার্ড বক্স এ দিবো এবার। ৩টার আগেই পৌঁছাবে।", label: "বাবল র‍্যাপ ৩টা ড্রপ সিরাম", next: getStep3() },
      { text: "রাইডার যাওয়ার আগে কল দিবে। আপনার কাঁচের বোতল টা দয়া করে তাকে দিবেন।", label: "পুরাতন বোতল কালেকশন সিরাম", next: getStep3() }
    ]
  };
}

function getStep3(): TreeScenarioNode {
  return {
    customer: [
      "ফাটা বোতল কি কাজে লাগবে আপনাদের?" ,
      "আমি ৩টার অপেক্ষায় থাকবো।" ,
      "ধন্যবাদ হেল্প করার জন্য।" ,
      "Chat Ended."
    ],
    replies: [
      { text: "জি আপু আমরা ওটা স্টোর ইনভেন্টরি চেক এর জন্য রাখি। ধন্যবাদ সাথে থাকার জন্য।", label: "ইনভেন্টরি চেক রিজন সিরাম", next: getStep4() }
    ]
  };
}

function getStep4(): TreeScenarioNode {
  return {
    customer: [
      "ওকে থ্যাংক ইউ।" ,
      "Chat Ended."
    ],
    replies: []
  };
}
