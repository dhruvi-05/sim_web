import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { PageHeader } from "../components/ui";
import { usePageMeta } from "../lib/meta";
import { accessLabel, priceLabel } from "../data/pricing";

const Prose = ({ children }: { children: ReactNode }) => (
  <div className="container-x py-12"><div className="prose-copy max-w-3xl space-y-5 text-lg [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-semibold [&_li]:mt-1 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:marker:text-accent">{children}</div></div>
);

export function About() {
  usePageMeta({ title: "About Us", description: "LuvUphysics makes Physics more intuitive and engaging through interactive simulations that help students visualise phenomena and explore relationships between variables.", path: "/about" });
  return (
    <>
      <PageHeader title="About LuvUphysics" crumbs={[{ label: "Home", to: "/" }, { label: "About Us" }]} />
      <Prose>
        <p>LuvUphysics aims to make Physics more intuitive and engaging through interactive simulations. It gives students the chance to visualise physical phenomena, explore relationships between variables and strengthen their conceptual understanding.</p>
        <h2>Learning by exploring</h2>
        <p>The platform is built around three habits that make Physics easier to understand:</p>
        <ul>
          <li><strong>Exploration.</strong> Start with a question and look around the system before you reach for a formula.</li>
          <li><strong>Experimentation.</strong> Change one quantity at a time and see what follows.</li>
          <li><strong>Visualisation.</strong> Put a picture to each equation, so it describes something you can see.</li>
        </ul>
        <p>Every simulation is a standalone interactive page that opens in your browser. The library grows as each new simulation is completed and tested.</p>
        <h2>Why LuvUphysics?</h2>
        <ul>
          <li><strong>Beyond formulas.</strong> See why concepts work instead of only memorising equations.</li>
          <li><strong>Visual &amp; interactive.</strong> Adjust variables in real time and watch how systems respond.</li>
          <li><strong>Safe experimentation.</strong> Test “what if?” ideas freely alongside your classes, labs, and textbooks.</li>
        </ul>
      </Prose>
    </>
  );
}

import { Box, Eye, LineChart, SlidersHorizontal } from "lucide-react";

const WHY = [
  { icon: SlidersHorizontal, t: "Interactive learning", d: "Change the variables yourself and watch what responds." },
  { icon: Eye, t: "Visual understanding", d: "See abstract ideas as things you can look at from different angles." },
  { icon: Box, t: "2D and 3D visualisation", d: "Where a simulation supports it, explore the setup in three dimensions." },
  { icon: LineChart, t: "Instant feedback", d: "Where available, readings and graphs update as you experiment." },
];

const LEARNERS = [
  ["JEE Main / NEET", "Build intuition for concepts and see the Physics behind the formulas before applying them in numericals.", "/simulations?level=JEE%20Main"],
  ["JEE Advanced / Olympiads", "Explore how changing one quantity affects others and test your reasoning on a system before you derive it.", "/simulations?level=JEE%20Advanced"],
  ["CBSE", "Revisit classroom topics and practical experiments at your own pace.", "/simulations"],
];

export function WhyUs() {
  usePageMeta({ title: "Why LuvUphysics?", description: "Our approach: Physics is more than formulas. Visualisation, experimentation and interactive learning help connect equations with physical reality.", path: "/why-luvuphysics" });
  return (
    <>
      <PageHeader title="Why LuvUphysics?" crumbs={[{ label: "Home", to: "/" }, { label: "Why LuvUphysics?" }]} />

      <section className="container-x py-6 md:py-8">
        <dl className="grid gap-4 sm:grid-cols-2">
          {WHY.map(({ icon: I, t, d }) => (
            <div key={t} className="rounded-2xl border border-line bg-card p-4 shadow-sm">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <I className="h-4 w-4" aria-hidden="true" />
                </span>
                <dt className="font-display text-base font-semibold text-ink">{t}</dt>
              </div>
              <dd className="mt-1.5 text-sm leading-relaxed text-muted">{d}</dd>
            </div>
          ))}
        </dl>

        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {LEARNERS.map(([t, d, to]) => (
            <li key={t} className="rounded-2xl border border-line bg-soft/60 p-4 transition hover:border-accent/40 hover:bg-soft">
              <Link to={to} className="font-display text-lg font-semibold text-ink hover:text-accent">
                {t}
              </Link>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{d}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

const FAQS: [string, ReactNode][] = [
  ["What is LuvUphysics Simulations?", "An interactive Physics learning platform that helps students understand concepts through simulations, animations, experiments and visualisation."],
  ["Who can use this website?", "Students preparing for CBSE, JEE Main, JEE Advanced, NEET, Physics Olympiads and other competitive examinations, as well as teachers and Physics enthusiasts."],
  ["Are the simulations free?", <>One simulation is free to try with no sign-up. The rest need the all-access pass: a single payment of {priceLabel}, valid for {accessLabel}. See <Link className="text-accent underline" to="/pricing">Pricing</Link>.</>],
  ["How do I pay?", "Create a free account, then press Unlock on any paid simulation or on the Pricing page and pay in the secure Razorpay window with UPI, a card or net banking. Your pass is attached to your account and switches on as soon as the payment is confirmed."],
  ["I paid but the simulations are still locked. What do I do?", <>Please do not pay again. Make sure you are logged in with the same account you paid from (your email is shown on the <Link className="text-accent underline" to="/account">Account page</Link>), then reload the page. Payments are usually confirmed within a few minutes. If it is still locked after half an hour, write to us from the <Link className="text-accent underline" to="/contact">contact page</Link> with your account email and your payment ID.</>],
  ["Can I use my pass on another device?", "Yes. Log in to your account on that device. The pass belongs to you, so please do not share your login with others."],
  ["Do I need to install any software?", "Most web-based simulations can be accessed directly through a modern browser without installing additional software."],
  ["Can I access simulations on my mobile phone?", "Yes, provided the particular simulation supports mobile and touch-screen controls. However, it is advised to use a laptop for better visualisation."],
  ["How can simulations help in JEE Main preparation?", "They help develop conceptual understanding, interpret physical relationships and improve the ability to apply concepts to numerical problems."],
  ["Are these simulations useful for JEE Advanced?", "Yes. They are particularly useful for visualising complex mechanics, rotational motion, electrostatics, magnetism, optics and other challenging topics."],
  ["Can simulations help me understand multi-concept problems?", "Yes. You can explore the behaviour of individual physical quantities and understand how multiple concepts interact."],
  ["Can I use simulations instead of solving numerical problems?", "No. Simulations supplement conceptual learning. Regular mathematical derivations, numerical practice and previous-year questions remain essential."],
  ["Are these simulations useful for NEET Physics?", "Yes. They can help students understand fundamental concepts, visualise physical processes and improve conceptual clarity."],
  ["Are simulations useful for CBSE board examinations?", "Yes. They can support understanding of NCERT concepts, diagrams, experiments and application-based questions."],
  ["Can students preparing for IPhO and Physics Olympiads use these simulations?", "Yes. They can be useful for exploring advanced physical phenomena and developing deeper conceptual understanding. However, they do not replace the mathematical and experimental training required for Olympiads."],
  ["Can I change parameters such as mass, velocity, force and angle?", "Yes, wherever those controls are provided. You can experiment with different values and study their effects."],
  ["Do the simulations follow actual Physics laws?", "They are designed around established physical principles and mathematical models. Some simulations may use idealised assumptions to simplify the phenomenon."],
  ["Can I observe graphs along with simulations?", "Where available, graphs will help you understand the relationships between physical variables and how they change with time or other parameters."],
  ["Why is a simulation not working on my device?", <>Try updating your browser, enabling JavaScript, refreshing the page or using another modern browser. You can also <Link className="text-accent underline" to="/feedback">report the issue</Link>.</>],
];

export function FAQ() {
  usePageMeta({
    title: "Frequently Asked Questions",
    description: "Answers about LuvUphysics simulations: cost, devices, JEE and NEET use, reporting errors and requesting new simulations.",
    path: "/faq",
    jsonLd: {
      "@context": "https://schema.org", "@type": "FAQPage",
      mainEntity: FAQS.filter(([, a]) => typeof a === "string").map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a as string } })),
    },
  });
  return (
    <>
      <PageHeader title="Frequently asked questions" crumbs={[{ label: "Home", to: "/" }, { label: "FAQs" }]} />
      <section className="container-x py-12">
        <div className="max-w-3xl divide-y divide-line border-y border-line">
          {FAQS.map(([q, a], i) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold">
                <span>Q{i + 1}. {q}</span>
                <span className="text-2xl leading-none text-accent transition group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-3 text-muted">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}

export function Disclaimer() {
  usePageMeta({ title: "Disclaimer", description: "The simulations on LuvUphysics are for educational and conceptual learning. Read how to use them as supplementary resources.", path: "/disclaimer" });
  return (
    <>
      <PageHeader title="Disclaimer" crumbs={[{ label: "Home", to: "/" }, { label: "Disclaimer" }]} />
      <Prose>
        <p>The simulations available on LuvUphysics are intended for educational and conceptual learning purposes. Every effort is made to check the scientific principles, calculations and functionality of the simulations; however, errors or limitations may occasionally remain.</p>
        <p>These simulations should be used as supplementary learning resources and are not a replacement for textbooks, classroom instruction, laboratory experiments or regular numerical problem-solving practice.</p>
        <p>Users are encouraged to verify important concepts and results using standard academic resources and consult their teachers when necessary.</p>
        <p>Found a mistake? <Link to="/feedback" className="text-accent underline">Please tell us</Link>.</p>
      </Prose>
    </>
  );
}

export function Contact() {
  usePageMeta({ title: "Contact", description: "Get in touch with LuvUphysics: send feedback, report an error or request a new simulation.", path: "/contact" });
  return (
    <>
      <PageHeader title="Contact" intro="The quickest way to reach us is through the forms below." crumbs={[{ label: "Home", to: "/" }, { label: "Contact" }]} />
      <section className="container-x grid gap-6 py-12 md:grid-cols-2">
        <Link to="/feedback" className="rounded-2xl border border-line bg-card p-6 hover:border-accent"><h2 className="text-xl font-semibold">Send feedback</h2><p className="mt-2 text-muted">Report an error, an incorrect calculation, or share a suggestion.</p></Link>
        <Link to="/request-simulation" className="rounded-2xl border border-line bg-card p-6 hover:border-accent"><h2 className="text-xl font-semibold">Request a simulation</h2><p className="mt-2 text-muted">Tell us which topic or experiment you would like to see.</p></Link>
        <div className="rounded-2xl border border-dashed border-line p-6 md:col-span-2">
          <h2 className="text-xl font-semibold">Contact details</h2>
          <p className="mt-2 text-muted">Email address: <em>to be added</em><br />Phone: <em>to be added</em><br />Address: <em>to be added</em></p>
        </div>
      </section>
    </>
  );
}

export function Privacy() {
  usePageMeta({ title: "Privacy Policy", description: "What LuvUphysics stores and what it does not.", path: "/privacy" });
  return (
    <>
      <PageHeader title="Privacy Policy" crumbs={[{ label: "Home", to: "/" }, { label: "Privacy Policy" }]} />
      <Prose>
        <p className="rounded-xl bg-warn-bg px-4 py-3 text-base text-warn-ink"><strong>Template.</strong> This is a plain-language starting point. Have it reviewed and update it before launch, especially once forms, analytics or accounts are connected.</p>
        <h2>What this site stores</h2>
        <ul>
          <li>Your light or dark theme choice, saved in your own browser so it is remembered.</li>
          <li>If you create an account: your email address and a password, which our login provider (Supabase) stores in scrambled (hashed) form. We cannot read your password. If you use Google sign-in, we receive your email address from Google.</li>
          <li>Your purchases: the payment ID, the amount and the dates your pass is valid.</li>
          <li>Your login is kept in your browser so you stay logged in. While your pass is active, one cookie, <code>luv_access</code>, proves it to this site so the paid simulations can open. It is used only for that, not for tracking or advertising, and it expires within hours and is renewed while you are logged in.</li>
          <li>No analytics or advertising tools are included in this version.</li>
        </ul>
        <h2>Payments</h2>
        <p>Payments are handled by Razorpay. Your card, UPI or bank details go to Razorpay and are never seen or stored by this site. Razorpay shares with us the payment ID, the status and the contact details you entered at checkout. We use these only to confirm your purchase and help with payment problems. Razorpay’s own privacy policy applies to the details you give it.</p>
        <h2>Your data</h2>
        <p>To see, correct or delete your account and purchase records, contact us from the <Link to="/contact" className="text-accent underline">contact page</Link>.</p>
        <h2>Forms</h2>
        <p>When a form service is connected, the details you type into the feedback and request forms are sent to that service so they can be read. Until then, nothing you type is sent anywhere.</p>
        <h2>Simulations</h2>
        <p>Simulations run in your browser. Values you enter stay on your device unless you download them, for example as a CSV file.</p>
      </Prose>
    </>
  );
}

export function Terms() {
  usePageMeta({ title: "Terms and Conditions", description: "Terms for using the LuvUphysics simulations website.", path: "/terms" });
  return (
    <>
      <PageHeader title="Terms and Conditions" crumbs={[{ label: "Home", to: "/" }, { label: "Terms and Conditions" }]} />
      <Prose>
        <p className="rounded-xl bg-warn-bg px-4 py-3 text-base text-warn-ink"><strong>Template.</strong> Have this reviewed and completed before launch.</p>
        <h2>Use of the simulations</h2>
        <p>The simulations are provided for personal educational use. They are supplementary learning tools, subject to the <Link to="/disclaimer" className="text-accent underline">Disclaimer</Link>.</p>
        <h2>Paid access</h2>
        <p>One simulation is free to try. The others need the all-access pass, a one-time payment of {priceLabel} tied to your account, that gives one person access for {accessLabel} from purchase. It does not renew automatically. You may not share your login, resell access, or use a pass for a group or institution. Please contact us about licences for schools. We may end the access of anyone who breaks these terms. Prices for future purchases may change. Refunds are covered in the <Link to="/refund-policy" className="text-accent underline">refund policy</Link>.</p>
        <h2>Ownership</h2>
        <p>The simulations, text, design and branding on this site belong to LuvUphysics. Please do not copy, redistribute, republish, scrape, embed or reverse engineer them without permission.</p>
        <h2>No warranty</h2>
        <p>The site and simulations are provided as they are. We try to keep them accurate and available, but cannot promise they will be free of errors or interruptions.</p>
        <h2>Changes</h2>
        <p>These terms may be updated as the site develops.</p>
      </Prose>
    </>
  );
}
