# Twins — Roadmap to the Real Version

*A plain-English plan for turning the prototype into a real, working nonprofit website.*

> **Decided so far:** This is a **true nonprofit** (not a for-profit). Artists **donate** their art — no cash
> payouts to sellers. Running costs (and eventually a fair founder *salary*, which a nonprofit is allowed to
> pay) come from a small **~5–10% operating commission**, plus optional bidder-covered payment/shipping fees,
> sponsors, and grants. Artists are thanked in **non-cash** ways (features, certificates, first pick of a box).

---

## Where we are now

What we've built is a **showroom**: beautiful, clickable, bilingual — perfect for showing people the idea.
But it has no **back office** yet. Right now:

- Bids are "pretend" and saved only in *your own* browser (nobody else sees them).
- No real accounts, no real photos, no real money.

The real version adds the back office: a brain that remembers everything for everyone, handles real money,
and runs the auctions automatically.

---

## The one insight that makes this much easier

Because artists **donate** their artwork and **all proceeds go to the Fund**, we do **not** have to pay
individual artists. That means we skip the hardest, most legal-heavy part of most auction sites (paying
lots of sellers, tax forms for each one). It's really: *"someone buys a donated item, the money goes to the
cause."* Much simpler. 🎉

---

## The building blocks (in plain English)

| # | Piece | What it does | Why we need it |
|---|-------|--------------|----------------|
| 1 | **Database** | A permanent memory for accounts, artworks, bids, winners | Today it only remembers in your browser |
| 2 | **Accounts & login** | Real, verified artists and bidders | So bids are trustworthy |
| 3 | **Real photo uploads** | Actual artwork photos stored online | Replace the colorful placeholders |
| 4 | **Payments (Stripe)** | Charges the winning bidder; money goes to the Fund | The whole point — raising money |
| 5 | **Auction engine** | Real countdowns, auto-closing, picks the winner | Runs without you watching |
| 6 | **Emails** | "You've been outbid," "You won!", receipts | Keeps people coming back |
| 7 | **Shipping** | Collects the winner's address, figures out postage | Mailing the painting |
| 8 | **Admin area** | You & your sisters approve submissions, see money raised | Running it day-to-day |
| 9 | **Real AI pricing** *(optional)* | Claude looks at the photo, suggests price + description | The "smart" upgrade |

---

## The real-world setup (not code, but important)

These happen alongside the building — worth knowing early:

- **How money is held.** To accept donations and give tax-deductible receipts, you usually need registered
  nonprofit status (a *501(c)(3)* in the US) **or** a *fiscal sponsor* (an existing nonprofit that "hosts"
  you so you can start immediately). A fiscal sponsor is the fastest way to begin.
- **A bank account** for the Fund (Stripe pays into it).
- **Shipping policy.** Decide who pays postage (build it into the bid, or charge the winner). Start with one
  country to keep it simple; add international later.
- **Guardian consent** for artists under 18 (the form already asks for a guardian's email — good).
- **Reviewing submissions** before they go live (the form already says "submitted for review" — good).

> None of these block us from starting to build. We can build while you sort the nonprofit side.

---

## Recommended tools (beginner-friendly — I write the code, you make decisions)

You won't need to become an engineer. I'll write the code and give you exact steps to run. We keep the
current design — it carries straight over.

- **Next.js** — the website framework (grown-up version of our HTML). Hosted **free** on **Vercel**.
- **Supabase** — one tool that handles **accounts + database + photo storage**. Generous free tier.
- **Stripe** — payments. No monthly fee; ~**2.9% + 30¢** per transaction (nonprofit discounts exist).
- **Resend** — sends the emails. Free tier covers a lot.
- **Claude API** — optional AI pricing/description. Pennies per image.

---

## The roadmap, in phases

### Phase 0 — Foundations *(can overlap with Phase 1)*
- Buy the domain name (~$12/year).
- Decide: register as a nonprofit **or** use a fiscal sponsor to start fast.
- Open the Fund's bank account + a Stripe account.

### Phase 1 — The real core (MVP = smallest real version that works)
- Accounts & login.
- Real artwork upload + your admin approval screen.
- Real bids saved in the database (everyone sees the same live bids).
- Auctions that **close automatically** and pick the highest bidder.
- Winner pays through Stripe; confirmation email.
- **Launch** with a handful of your sisters' real paintings. 🎉

### Phase 2 — Trust & polish
- "You've been outbid" emails.
- Shipping address collection + postage.
- Live "raised so far" counter (real numbers).
- A transparency page for the Twins Fund + a "Donate without bidding" button.

### Phase 3 — Nice-to-haves
- Real AI pricing & auto-descriptions with Claude.
- Artist profiles and past sales.
- Care-box tracking (the "340 boxes mailed" stat becomes real).
- More currencies / more shipping countries.

---

## Rough cost

- **Domain:** ~$12/year.
- **Everything else:** free to start (free tiers), roughly **$20–60/month** once you're busy.
- **Stripe:** ~3% per sale (comes out of each payment, no upfront cost).
- **Shipping:** real postage cost — passed to the winner or budgeted from proceeds.

**You can start the real version for about the price of a domain name.**

---

## Honest expectations

This is a real step up from a one-file demo — but very doable, and we go one small piece at a time.
You'll always have something working at the end of each step. We'd start with Phase 1 and get a real,
money-accepting auction live with a few paintings before adding the fancy extras.
