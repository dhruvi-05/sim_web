import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { PageHeader, btnPrimary } from "../components/ui";
import { usePageMeta } from "../lib/meta";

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
        <div className="flex flex-wrap gap-3 pt-2">
          <Link to="/simulations" className={btnPrimary}>Explore Simulations</Link>
        </div>
      </Prose>
    </>
  );
}

export function WhyUs() {
  usePageMeta({ title: "Why LuvUphysics?", description: "Our approach: Physics is more than formulas. Visualisation, experimentation and interactive learning help connect equations with physical reality.", path: "/why-luvuphysics" });
  return (
    <>
      <PageHeader title="Why LuvUphysics?" intro="Our view of how Physics is best learned, and where simulations fit." crumbs={[{ label: "Home", to: "/" }, { label: "Why LuvUphysics?" }] } />
      <Prose>
        <h2>Physics is not just a collection of formulas</h2>
        <p>Formulas are the summary of an idea, not the idea itself. A learner who can only recall <em>μ = t / d</em> has less to work with than one who has seen why a submerged object looks closer to the surface.</p>
        <h2>Visualisation connects equations to reality</h2>
        <p>When a quantity changes on screen as you move a slider or turn a dial, the relationship between variables stops being abstract. You can see which quantities matter and which do not.</p>
        <h2>Experimentation encourages curiosity</h2>
        <p>Trying “what if?” costs nothing in a simulation. Curiosity gets room to run, and mistakes become part of learning rather than something to avoid.</p>
        <h2>A complement to classroom learning</h2>
        <p>Simulations work alongside the rest of your study:</p>
        <ul>
          <li>Use them to build intuition before or after a lesson.</li>
          <li>Use them to prepare for, or revisit, laboratory work.</li>
          <li>Keep practising numerical problems. Simulations do not replace that practice.</li>
          <li>Keep your textbook and teacher. They remain the reference.</li>
        </ul>
        <h2>An honest note on limits</h2>
        <p>A simulation is a model. Each page says what the simulation includes and, where known, what it leaves out. Treat results as a guide to understanding and check important points against standard sources.</p>
      </Prose>
    </>
  );
}

const FAQS: [string, ReactNode][] = [
  ["What is LuvUphysics Simulations?", "An interactive Physics learning platform that helps students understand concepts through simulations, animations, experiments and visualisation."],
  ["Who can use this website?", "Students preparing for CBSE, JEE Main, JEE Advanced, NEET, Physics Olympiads and other competitive examinations, as well as teachers and Physics enthusiasts."],
  ["Are the simulations free?", "All live simulations are currently free to access directly in your browser without creating an account."],
  ["Do I need to install any software?", "Most web-based simulations can be accessed directly through a modern browser without installing additional software."],
  ["Can I access simulations on my mobile phone?", "Yes, provided the particular simulation supports mobile and touch-screen controls."],
  ["How can simulations help in JEE Main preparation?", "They help develop conceptual understanding, interpret physical relationships and improve the ability to apply concepts to numerical problems."],
  ["Are these simulations useful for JEE Advanced?", "Yes. They are particularly useful for visualising complex mechanics, rotational motion, electrostatics, magnetism, optics and other challenging topics."],
  ["Can simulations help me understand multi-concept problems?", "Yes. You can explore the behaviour of individual physical quantities and understand how multiple concepts interact."],
  ["Can I use simulations instead of solving numerical problems?", "No. Simulations supplement conceptual learning. Regular mathematical derivations, numerical practice and previous-year questions remain essential."],
  ["Are these simulations useful for NEET Physics?", "Yes. They can help students understand fundamental concepts, visualise physical processes and improve conceptual clarity."],
  ["Are simulations useful for CBSE board examinations?", "Yes. They can support understanding of NCERT concepts, diagrams, experiments and application-based questions."],
  ["Can students preparing for IPhO and Physics Olympiads use these simulations?", "Yes. They can be useful for exploring advanced physical phenomena and developing deeper conceptual understanding. However, they do not replace the mathematical and experimental training required for Olympiads."],
  ["What is an interactive Physics simulation?", "It is a digital representation of a physical phenomenon in which users can change variables and observe the resulting behaviour."],
  ["What is the advantage of 3D visualisation?", "3D visualisation helps students understand spatial relationships, directions, rotations, fields, trajectories and physical arrangements that may be difficult to understand from two-dimensional diagrams."],
  ["Can I change parameters such as mass, velocity, force and angle?", "Yes, wherever those controls are provided. You can experiment with different values and study their effects."],
  ["Do the simulations follow actual Physics laws?", "They are designed around established physical principles and mathematical models. Some simulations may use idealised assumptions to simplify the phenomenon."],
  ["Can I observe graphs along with simulations?", "Where available, graphs will help you understand the relationships between physical variables and how they change with time or other parameters."],
  ["Why is a simulation not working on my device?", <>Try updating your browser, enabling JavaScript, refreshing the page or using another modern browser. You can also <Link className="text-accent underline" to="/feedback">report the issue</Link>.</>],
  ["Can I share a simulation with my classmates?", "Yes, individual simulation pages can have their own shareable links."],
  ["Can teachers use these simulations in classrooms?", "Yes. They can be used for demonstrations, classroom discussions, concept explanations and interactive learning."],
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
      <PageHeader title="Privacy Policy" crumbs={[{ label: "Home", to: "/" }, { label: "Privacy Policy" }] } />
      <Prose>
        <p className="rounded-xl bg-warn-bg px-4 py-3 text-base text-warn-ink"><strong>Template.</strong> This is a plain-language starting point. Have it reviewed and update it before launch, especially once forms, analytics or accounts are connected.</p>
        <h2>What this site stores</h2>
        <ul>
          <li>Your light or dark theme choice, saved in your own browser so it is remembered.</li>
          <li>Nothing else. The site has no accounts, and no analytics or advertising tools are included in this version.</li>
        </ul>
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
      <PageHeader title="Terms and Conditions" crumbs={[{ label: "Home", to: "/" }, { label: "Terms and Conditions" }] } />
      <Prose>
        <p className="rounded-xl bg-warn-bg px-4 py-3 text-base text-warn-ink"><strong>Template.</strong> Have this reviewed and completed before launch.</p>
        <h2>Use of the simulations</h2>
        <p>The simulations are provided for personal educational use. They are supplementary learning tools, subject to the <Link to="/disclaimer" className="text-accent underline">Disclaimer</Link>.</p>
        <h2>Ownership</h2>
        <p>The simulations, text, design and branding on this site belong to LuvUphysics. Please do not copy, redistribute or republish them without permission.</p>
        <h2>No warranty</h2>
        <p>The site and simulations are provided as they are. We try to keep them accurate and available, but cannot promise they will be free of errors or interruptions.</p>
        <h2>Changes</h2>
        <p>These terms may be updated as the site develops.</p>
      </Prose>
    </>
  );
}
