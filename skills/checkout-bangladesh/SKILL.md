---
name: checkout-bangladesh
description: "Design an online checkout that suits how people in Bangladesh order and pay, with cash on delivery, bKash, Nagad, phone-first identity and local addresses. Use when building or reviewing checkout, delivery or payment screens for Bangladeshi customers."
license: MIT
metadata:
  author: 001rafsan
  version: "1.0.0"
  category: pages
---

# Checkout for Bangladesh

## What is different here

- The phone number is the identity. Many customers have no email they read.
- Cash on delivery is often the first choice, especially for a first order from an unknown shop.
- Addresses are descriptions: "beside the mosque, third floor". Postcodes are rarely known.
- Mobile wallets (bKash, Nagad, Rocket) are common; cards are less so.
- Most orders come from mid-range Android phones on mobile data.

## Fields, in this order

1. **Phone.** Accept `01…`, `+8801…`, `8801…`, spaces, dashes and Bangla digits. Store one form, `+8801XXXXXXXXX`.
2. **Name.**
3. **Area.** Search box over district and thana in English and Bangla, for example "mirpur" and "মিরপুর". It sets the delivery price and time.
4. **Address** in one large box with a hint: house, road, floor, a landmark.
5. **Note for the rider,** optional.

No account needed. After the order, offer to save the details against the phone number.

## Money

- Show product total, delivery and grand total before asking anything. A delivery charge that appears at the end is a common reason to leave.
- Say when: "Inside Dhaka: tomorrow. Outside: 2 to 4 days".
- Write amounts as ৳1,25,000 with South Asian grouping: `new Intl.NumberFormat("en-IN")`.

## Payment

| Method | Watch for |
| --- | --- |
| Cash on delivery | confirm by SMS or call for a first or large order; some shops take the delivery fee in advance |
| Wallet through the official gateway | the person leaves to a hosted page and may never return; the server must check the payment status itself |
| "Send money" by hand | ask for the last digits and transaction ID; mark the order as waiting, never as paid, until someone has checked |
| Card | hosted by a licensed gateway; card numbers never touch your server |

Never ask for a wallet PIN or one-time code on your own page, and say so in one line. It builds trust and fights fraud.

## After ordering

Order number, what happens next, who will call and from which number, how to cancel. The same facts by SMS in under 160 Latin characters; Bangla SMS uses Unicode with a limit of 70 per part.

## Check

Complete an order one-handed on a small phone, in Bangla, on a slow connection, and return to the page after paying in a wallet app that closed the browser.
