---
name: bangla-interface-writing
description: "Write and typeset Bangla for apps and websites so it sounds natural, fits the layout and renders correctly. Use when translating an interface into Bangla, reviewing Bangla copy, or when Bangla text looks broken, too small or too formal."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: content-seo
---

# Bangla interface writing

## Voice

- Write as a helpful shopkeeper speaks, in চলিত, never সাধু. "আপনার অর্ডার পাঠানো হয়েছে", not "প্রেরিত হইয়াছে".
- Choose আপনি or তুমি once for the whole product. আপনি is safe for shops, banks and health; তুমি suits games and learning apps for children.
- Keep words people really say: অর্ডার, অ্যাপ, পাসওয়ার্ড, ডেলিভারি. "সংকেতশব্দ" for password helps nobody.
- Buttons name the action: "অর্ডার করুন", "ছবি যোগ করুন". Same verb form everywhere.

## Do not translate word for word

| English | Stiff | Natural |
| --- | --- | --- |
| Add to cart | গাড়িতে যোগ করুন | ব্যাগে রাখুন |
| You're all set | আপনি সম্পূর্ণ প্রস্তুত | হয়ে গেছে |
| No results found | কোনো ফলাফল পাওয়া যায়নি | কিছু পাওয়া গেল না |
| Something went wrong | কিছু ভুল হয়েছে | একটা সমস্যা হয়েছে, আবার চেষ্টা করুন |

Read it aloud. If you would not say it to someone at the counter, rewrite it.

## Grammar that code gets wrong

- Counting words: ৩টি পণ্য, ২ জন যাত্রী, ৫ খানা বই. A single "{n} items" pattern is not enough.
- Case endings join the word: ঢাকায়, সিলেটে, খুলনায়. Do not build "{city}-এ" automatically; store the form, or write "শহর: ঢাকা".
- No plural after a number: ৩টি বই, not ৩টি বইগুলো.

## Setting the type

- 1 to 2 px larger than the English next to it, line height 1.6 to 1.8, letter spacing 0.
- No capitals and no real italics in Bangla. Emphasise with weight or colour.
- Break lines only at spaces, and never cut a string by character count: use `Intl.Segmenter` with `granularity: "grapheme"`, or ক্ষ falls apart.
- Normalise input with NFC. ড়, ঢ় and য় exist in two encodings, so searches miss without it.
- Digits: choose one kind per screen. Prices in ০-৯ look local, but codes and phone numbers are easier to copy in 0-9. Accept both as input.
- দাঁড়ি (।) ends sentences, not buttons or labels.

## Check

A native speaker reads each screen without the English beside it. Then look at the longest words on 320 px: অ্যাপয়েন্টমেন্ট and প্রেসক্রিপশন.
