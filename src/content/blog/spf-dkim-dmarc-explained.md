---
title: "SPF, DKIM, and DMARC Explained in Plain English"
description: "Why legitimate business emails land in spam, and the three DNS records that fix deliverability for small businesses."
pubDate: 2026-12-02
category: "Google Workspace"
draft: false
---

Have you ever sent a quote, invoice, or follow-up from your business email, only for your customer to say they never got it, or found it days later in their spam folder? Since the most popular email providers (Gmail, Yahoo, Outlook, and iCloud Mail) have rolled out much stricter security and authentication rules, ensuring your DNS records are set up properly is non-negotiable in today's digital landscape.

## Why Email Authentication Is Important for Your Business

Without proper email authentication, the messages you send to customers—whether a service quote, invoice, or newsletter—can end up buried in spam or rejected before they ever arrive. Even worse, an unauthenticated domain makes it easier for scammers to spoof your address and send fraudulent emails pretending to be your business.

Keeping your business email aligned with current industry standards is no longer an optional bonus—it is a core requirement. Neglecting it actively hurts customer communication and undermines your outreach before a message is even opened.

## SPF, DKIM, and DMARC: The Holy Trinity of Email Authentication and Security

SPF (**S**ender **P**olicy **F**ramework), DKIM (**D**omain**K**eys **I**dentified **M**ail), and DMARC (**D**omain-based **M**essage **A**uthentication, **R**eporting, and **C**onformance) are the three industry-standard email authentication protocols that work together to improve email deliverability and stop phishing.

### How Do They Work?

SPF, DKIM, and DMARC are DNS (**D**omain **N**ame **S**ystem)-based email authentication protocols. For anyone who doesn't live in IT, DNS is a fancy acronym for a digital phone book that matches numerical IP addresses (like `31.13.80.8`) to human-friendly domain names (`facebook.com`).

Besides pointing a name to an address, a website's DNS acts like a public bulletin board. SPF, DKIM, and DMARC records are like special security stickers posted on that board so other email providers can confirm your messages are legitimate.

Each record works a little differently:

#### SPF (Sender Policy Framework): The Postmark Stamp of Approval

Imagine you receive a letter in your mailbox supposedly from your Grandma, where she writes that the nursing home has no heating and only $500 from you can fix it. You notice the postmark stamp on the envelope says "United Scammers of America" instead of "United States Post Office." Instead of opening your wallet, you start making some calls.

SPF is the digital DNS version of this. It lists the mail servers and IP addresses allowed to send email from your domain name. Not on the list of approved senders? Not going in the inbox.

The catch? A scammer can still forge the visible return address—and if a receiving server doesn't check strictly enough, or a message gets forwarded, SPF alone isn't always enough. That's where DKIM and DMARC come into play.

#### DKIM (DomainKeys Identified Mail): The Unique Wax Seal

Some time passes and you get another letter from Grandma begging for bingo money. This time, the postmark is legitimately from USPS and the return address says Grandma's house, but something still seems fishy. Grandma always seals her envelopes with a cursive "G" pressed into red wax using a one-of-a-kind signet ring—but this time it's just printed on in black and white, and the letter inside clearly wasn't written by her. You start making some calls.

DKIM acts as that unique wax seal in emails, attaching an encrypted digital signature to the message header. Receiving servers compare that signature against the public "key" listed in your DNS records to verify who sent the email and confirm nothing inside was altered after it left your outbox.

It's great that you caught it, but unfortunately several family members already fell for shady step-grandson Shawn's scheme. This time, Grandma is lucid—and she's not going to let this stand...

#### DMARC (Domain-based Message Authentication, Reporting, and Conformance): Grandma Calls the Post Office

Your calls worked. Grandma, outraged that a step-grandson could do such a thing, calls the post office and lays down the law: "If a letter claims to be from me, the outside return address better match my name, and it better have my approved postmark or my real red wax seal. If it doesn't, shred it immediately and call me back!" The next time Shawn tries his bingo-money scam, the post office spots the mismatch, destroys the letter before it ever reaches your mailbox, and sends Grandma the evidence to turn him in.

DMARC ties SPF and DKIM together: it verifies that your visible "From" address aligns with the domain authenticated by SPF or DKIM, tells receiving servers whether to let a message through, quarantine it to spam, or reject it outright, and sends you reports on who is sending email using your domain.

## Step-by-Step: How to Check Your Setup

You don't need to dig into server logs to see whether your business email passes modern security checks. You can inspect your domain's public "bulletin board" in less than five minutes:

1. **Run a free DNS authentication check:** Head to a free lookup tool like [MXToolbox](https://mxtoolbox.com/SuperTool.aspx) or [Google Admin Toolbox CheckMX](https://toolbox.googleapps.com/apps/checkmx/), type in your domain name (for example, `yourbusiness.com`), and run a check. Look for green checkmarks next to **SPF**, **DKIM**, and **DMARC**.
2. **Send a test email to a personal Gmail account:** Send a quick test message from your business address to a personal `@gmail.com` inbox, open the message, click the three dots (`⋮`) in the top-right corner, and choose **Show original**. At the top of the page, Gmail displays a summary table showing `PASS` or `FAIL` next to SPF, DKIM, and DMARC.
3. **Check for common red flags:** If you see `FAIL`, `NONE`, or missing records, the most common culprits are:
   - **No DMARC record at all** (meaning no policy tells receiving servers how to handle spoofed mail).
   - **Two separate SPF records** published on the same domain—which actually breaks SPF completely instead of combining them.
   - **Third-party tools left off your SPF list**, such as invoicing platforms (QuickBooks), email newsletters (Mailchimp), or website contact forms that send email on your behalf.

> **Tip:** If you are setting up DMARC for the first time, start with a monitoring policy (`p=none`) for a few weeks so you can verify every legitimate tool you use passes authentication before switching to stricter quarantine or reject rules.

## When to Bring in a Second Set of Eyes

If your lookup comes back green across SPF, DKIM, and DMARC, your domain is already ahead of most small businesses. If you run into missing records, aren't sure where your DNS is currently hosted, or use multiple tools—like invoicing software, a CRM, and website contact forms—that all send email from your domain, it's worth having someone untangle the records carefully so legitimate messages don't break in the process.