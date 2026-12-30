import type { Metadata } from "next";
import Link from "next/link";
import { ArticleLayout, Quote, ResultBox, h2, linkStyle } from "@/components/ArticleLayout";
import { posts, site } from "@/lib/site";

const post = posts.find((p) => p.slug === "brand-awareness-lead-generation")!;
const description =
  "Why businesses people already recognise get more, and better, inquiries, and how to build brand awareness in Addis Ababa that turns into real leads.";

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
      kicker="Lead generation"
      standfirst="People rarely contact a business the first time they see it. They contact the one they already know. That is why awareness and lead generation work best together."
      description={description}
      takeaways={[
        "People contact the businesses they already recognise.",
        "Awareness makes every later ad and post work harder.",
        "Show up often, look the same every time, and be helpful.",
        "Always give people a clear, easy next step.",
        "Measure awareness and inquiries side by side.",
      ]}
      ctaTitle="Want more people in Addis to know your name?"
      source="Article: brand awareness and lead generation"
    >
      <p>
        <span style={{ float: "left", fontSize: 88, lineHeight: 0.8, fontWeight: 800, color: "var(--green)", padding: "8px 12px 0 0" }}>T</span>hink about the last time you needed a dentist, a school or a supplier. You probably didn&apos;t search from scratch. You thought of a name you had already seen: on a sign, in a friend&apos;s message, in your social media feed. That name got your call before anyone else had a chance.
      </p>
      <p>
        That is brand awareness at work. Many business owners treat it as something nice to have, separate from the &ldquo;real&rdquo; job of getting leads. In practice, the two are closely linked. The better known your business is, the more inquiries you get, and the better those inquiries tend to be.
      </p>

      <h2 style={h2}>What brand awareness really means</h2>
      <p>
        Brand awareness is simply how many of the right people know your business exists, recognise it when they see it, and remember what you do. Notice the words &ldquo;the right people&rdquo;. A clinic in Bole does not need to be famous everywhere. It needs to be known by the people who might need it.
      </p>
      <p>
        Awareness is built slowly, through repetition. One post or one advert rarely sticks. Seeing the same name, the same colours and the same message again and again is what makes people remember.
      </p>

      <h2 style={h2}>Why known businesses get more inquiries</h2>
      <p>There are three simple reasons.</p>
      <p>
        <b>Trust comes first.</b> People are careful with their money. They feel safer contacting a business they have seen many times than one they have never heard of. Familiarity feels like a track record.
      </p>
      <p>
        <b>Decisions get shorter.</b> When someone already knows your name and what you do, they skip much of the comparing. They are ready to call sooner.
      </p>
      <p>
        <b>Every other effort works harder.</b> An advert from a business people recognise is more likely to be noticed and clicked. A recommendation from a friend lands better when the person has already seen your name. Awareness makes your other marketing more effective.
      </p>
      <Quote>Nobody calls a business they have never heard of.</Quote>

      <h2 style={h2}>What it looks like in practice</h2>
      <p>
        Here is an awareness campaign we ran for Maryland International College in Addis Ababa. The aim was for as many people in the city as possible to see the college&apos;s name and message in a short period.
      </p>
      <ResultBox client="Maryland International College" note="A 7-day awareness campaign in Addis Ababa" stats={[["2.46M", "views in 7 days"], ["1.2M+", "people reached"], ["147", "clicked to learn more"]]} />
      <p>
        Notice the shape of those numbers. Millions of views, over a million people reached, and a much smaller group who clicked to learn more straight away. That is normal, and it is the point. Most people who see an awareness campaign won&apos;t act that day. But now they know the name. When they are ready, it is the name they remember.
      </p>
      <p>
        Awareness can also be built steadily. For Birhan Ethiopia Clinic, three months of helpful social media posts gathered more than 3.5 million views. Useful, regular content kept the clinic in front of people long before they needed a clinic.
      </p>

      <h2 style={h2}>Where to build awareness in Addis Ababa</h2>
      <p>
        Go where your customers already spend their attention. For most businesses in Addis Ababa today, that means social media, especially short videos, alongside the places people physically pass every day. A few questions help you choose:
      </p>
      <ul style={list}>
        <li><b>Who exactly are you trying to reach?</b> Parents, young professionals, other businesses? Each group uses different platforms in different ways.</li>
        <li><b>Where do they look when they need you?</b> Some customers search; others ask friends or scroll until something catches their eye.</li>
        <li><b>What can they understand in a few seconds?</b> Awareness content is usually seen quickly, so one clear message beats a long explanation.</li>
      </ul>
      <p>
        You don&apos;t need to be everywhere. Being seen often in two or three of the right places works better than appearing once in ten.
      </p>

      <h2 style={h2}>How long does it take?</h2>
      <p>
        There is no single answer, because it depends on how well known you are today, how competitive your market is and how often you show up. A focused campaign can put your name in front of a large audience within days, as the Maryland example shows. Turning that attention into a steady flow of inquiries usually takes longer, because people contact you when they are ready, not when your campaign starts. Plan in months, not days, and review the numbers regularly so you can see the trend.
      </p>

      <h2 style={h2}>How to turn awareness into leads</h2>
      <p>Awareness on its own is not enough. You also need to make it easy for people to take the next step. These five habits connect the two:</p>
      <ul style={list}>
        <li><b>Look the same everywhere.</b> Use the same logo, colours and tone on every post, sign and page. A clear <Link href="/services/branding" style={linkStyle}>brand identity</Link> makes you easier to remember.</li>
        <li><b>Show up regularly.</b> A steady flow of content beats a burst of activity followed by silence.</li>
        <li><b>Be helpful, not only promotional.</b> Tips, answers and behind-the-scenes posts give people a reason to keep watching.</li>
        <li><b>Always include a next step.</b> A phone number, a Telegram link, a booking form or directions. Make contacting you one tap away.</li>
        <li><b>Have somewhere to send people.</b> A simple, fast <Link href="/services/web-development" style={linkStyle}>website</Link> gives interested people the details they need before they call.</li>
      </ul>

      <h2 style={h2}>Common mistakes to avoid</h2>
      <ul style={list}>
        <li><b>Judging awareness only by today&apos;s sales.</b> Its effect builds over time. Look at inquiries over weeks and months.</li>
        <li><b>Chasing likes instead of the right people.</b> A large audience that will never buy from you does not help.</li>
        <li><b>Stopping too soon.</b> Awareness fades if you disappear. Consistency is what makes people remember.</li>
        <li><b>Forgetting the next step.</b> If people know your name but can&apos;t find your number, the effort is wasted.</li>
      </ul>

      <h2 style={h2}>Measure both sides</h2>
      <p>
        To see whether awareness is turning into leads, track two things side by side: how many of the right people are seeing your business (views and reach), and how many are getting in touch (messages, calls, form inquiries and visits). When awareness grows and inquiries follow, you know the two are working together. When they don&apos;t, look at the next step: is it clear and easy enough?
      </p>
      <p>
        This is how we plan <Link href="/services/digital-marketing" style={linkStyle}>digital marketing</Link> at Amolex: we agree a view target before we start, then report every month on both reach and inquiries. If you would like a plan like that for your business, <Link href="/contact" style={linkStyle}>talk to us</Link>.
      </p>
    </ArticleLayout>
  );
}
