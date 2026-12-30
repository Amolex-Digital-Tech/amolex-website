import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout, Quote, h2, linkStyle } from "@/components/ArticleLayout";
import { posts, site } from "@/lib/site";

const post = posts.find((p) => p.slug === "choose-digital-marketing-company-ethiopia")!;
const description =
  "What to ask, what to expect and which warning signs to watch for when you choose a digital marketing company in Ethiopia. A practical guide for owners.";

export const metadata: Metadata = {
  title: post.title,
  description,
  alternates: { canonical: `/blog/${post.slug}` },
  openGraph: { type: "article", url: `/blog/${post.slug}`, title: post.title, description, siteName: site.name, publishedTime: post.published },
};

const list: React.CSSProperties = { margin: 0, paddingLeft: 24, display: "flex", flexDirection: "column", gap: 10 };

export default function Article() {
  return (
    <ArticleLayout
      post={post}
      kicker="Digital marketing"
      standfirst="There are more agencies in Addis Ababa every year, and most of them promise the same things. Here is how to tell which one will actually help your business grow."
      description={description}
      takeaways={[
        "Decide what you want to achieve before you meet anyone.",
        "Ask for real results with real numbers, not just nice designs.",
        "Agree how success will be measured and reported.",
        "Walk away from guarantees of followers or overnight success.",
        "Choose the team that asks the most about your business.",
      ]}
      ctaTitle="Want a plan with a target you can check?"
      source="Article: choosing a digital marketing company"
    >
      <p>
        <span style={{ float: "left", fontSize: 88, lineHeight: 0.8, fontWeight: 800, color: "var(--green)", padding: "8px 12px 0 0" }}>C</span>hoosing a digital marketing company is a bit like hiring a new manager. You are trusting someone with your money, your reputation and the way customers first meet your business. Pick well and you get a partner who helps you grow. Pick badly and you can spend months paying for posts that nobody remembers.
      </p>
      <p>
        This guide is for business owners in Ethiopia who want to make that choice with their eyes open. It works whether you end up working with us or with someone else. The goal is simple: help you find a team that brings you customers, not just activity.
      </p>

      <h2 style={h2}>1. Start with what you want to achieve</h2>
      <p>
        Before you speak to any agency, write down what you want marketing to do for you. &ldquo;Be more active on social media&rdquo; is not a goal. &ldquo;Get more parents to visit our school before registration&rdquo; or &ldquo;fill our clinic&apos;s afternoon appointments&rdquo; is.
      </p>
      <p>
        A clear goal makes every later conversation easier. You can ask each agency how they would reach it, compare their answers, and later check whether it happened. If an agency never asks about your goal, that tells you something too.
      </p>

      <h2 style={h2}>2. Ask to see results, not just designs</h2>
      <p>
        Every agency can show you attractive posts and videos. Good-looking work matters, but it is not the same as work that brings customers. Ask for examples where they can tell you what happened after the work went out: how many people saw it, how many got in touch, and over what period.
      </p>
      <p>
        Be wary of results with no context. &ldquo;We reached a million people&rdquo; means little unless you know for which business, over how long, and what came of it. A trustworthy agency will happily explain its numbers, including the ones that were less impressive.
      </p>

      <h2 style={h2}>3. Agree how success will be measured</h2>
      <p>
        This is where many partnerships go wrong. The business expects more calls. The agency reports more likes. Both feel let down.
      </p>
      <p>
        Agree the measure before any work starts. That might be views, people reached, messages, calls, website visits or sales. Then agree how often you will see a report and what it will contain. A short monthly report in plain language is far more useful than a long document full of charts nobody reads.
      </p>
      <Quote>If you can&apos;t check it, you can&apos;t manage it.</Quote>

      <h2 style={h2}>4. Understand what you are paying for</h2>
      <p>
        Prices for digital marketing in Ethiopia vary widely, and the cheapest offer is not always the best value. Instead of comparing only the monthly fee, compare what is included. Ask these questions:
      </p>
      <ul style={list}>
        <li>How many posts, videos or campaigns are included each month?</li>
        <li>Is the money spent on ads included in the fee, or paid separately?</li>
        <li>Who owns the pages, the ad accounts and the content you create?</li>
        <li>How long is the contract, and what happens if you want to stop?</li>
      </ul>
      <p>
        Clear answers to these questions will save you from surprises later. If an agency avoids them, take that seriously.
      </p>

      <h2 style={h2}>5. Find out who will actually do the work</h2>
      <p>
        Some agencies impress you in the first meeting, then hand your account to someone you never meet. Ask who will plan your campaigns, who will create the content and who you will talk to each week. If your business also needs a <Link href="/services/web-development" style={linkStyle}>website</Link> or a stronger <Link href="/services/branding" style={linkStyle}>brand</Link>, ask whether the same team can help, or whether you will need to manage several different suppliers.
      </p>

      <h2 style={h2}>6. Watch for these warning signs</h2>
      <p>Most agencies are honest. Still, a few warning signs come up often enough to mention:</p>
      <ul style={list}>
        <li><b>Guaranteed followers or likes.</b> Large numbers can be bought, but they rarely turn into customers.</li>
        <li><b>Promises of overnight success.</b> Good marketing builds over weeks and months.</li>
        <li><b>No questions about your business.</b> A plan made without understanding your customers is a guess.</li>
        <li><b>Vague reports.</b> If you can&apos;t tell from the report whether things are improving, ask why.</li>
        <li><b>Long contracts with no agreed goal.</b> Commitment is fine, as long as you both know what you are working towards.</li>
      </ul>

      <h2 style={h2}>7. Agency, freelancer or your own team?</h2>
      <p>
        An agency is not the only option. A skilled freelancer can be a good, affordable choice for a small business with simple needs. Hiring your own marketing staff makes sense once marketing is a large, permanent part of your business. An agency fits best when you need several skills at once, such as strategy, design, video and advertising, without hiring a full team. Be honest about which of these fits your size and budget today.
      </p>

      <h2 style={h2}>What a good first month looks like</h2>
      <p>
        Once you choose a partner, the first few weeks tell you a lot. A good agency will spend time learning about your business before posting anything: who your customers are, what makes you different and what has or hasn&apos;t worked before. You should see a plan in writing, with the goal and the measure you agreed. Content should come to you for approval before it goes out, at least at the start. And by the end of the month you should receive your first report, even if the numbers are still small.
      </p>
      <p>
        If the first month passes with no plan, no report and little contact, raise it early. Problems are easier to fix in week four than in month six.
      </p>

      <h2 style={h2}>Questions to take to your first meeting</h2>
      <ul style={list}>
        <li>What would you aim to achieve for us in the first three months?</li>
        <li>How will we both know whether it is working?</li>
        <li>Can you show me a result you are proud of, and explain how you got it?</li>
        <li>Who will work on our account day to day?</li>
        <li>What do you need from us to succeed?</li>
      </ul>

      <h2 style={h2}>How we approach it at Amolex</h2>
      <p>
        Since you are reading this on our site, here is how we answer those questions. We agree a view target with you before we start, then report every month on how close we are, with a 3-month summary in plain language. Our team, founded by engineers, covers <Link href="/services/digital-marketing" style={linkStyle}>digital marketing</Link>, branding, websites and apps in one place. You can see our results, with the numbers, on our <Link href="/portfolio" style={linkStyle}>portfolio</Link>.
      </p>
      <p>
        Whoever you choose, use the questions above. A good agency will welcome them. If you would like to put them to us, <Link href="/contact" style={linkStyle}>get in touch</Link> and we will answer every one.
      </p>
    </ArticleLayout>
  );
}
