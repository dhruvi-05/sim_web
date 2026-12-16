import { useSearchParams } from "react-router-dom";
import { PageHeader } from "../components/ui";
import { Form, type FieldDef } from "../components/FormKit";
import { CATEGORIES, LEVELS, SIMULATIONS } from "../data/simulations";
import { usePageMeta } from "../lib/meta";

export function Feedback() {
  usePageMeta({ title: "Feedback", description: "Report an error, an incorrect calculation or share a suggestion about a LuvUphysics simulation.", path: "/feedback", noindex: true });
  const [sp] = useSearchParams();
  const fields: FieldDef[] = [
    { name: "name", label: "Name" },
    { name: "email", label: "Email", type: "email", hint: "Only if you would like a reply." },
    { name: "simulation", label: "Simulation name", list: SIMULATIONS.filter((s) => s.status === "live").map((s) => s.title), hint: "Start typing, or write “General” if it is about the site." },
    { name: "type", label: "Feedback type", type: "select", required: true, options: ["Error or bug", "Incorrect calculation", "Suggestion", "General feedback"] },
    { name: "message", label: "Message", type: "textarea", required: true, min: 10, placeholder: "What did you see? What did you expect?" },
  ];
  return (
    <>
      <PageHeader title="Feedback" crumbs={[{ label: "Home", to: "/" }, { label: "Feedback" }]} />
      <section className="container-x py-12"><div className="max-w-2xl"><Form kind="feedback" fields={fields} submitLabel="Send feedback" initial={{ simulation: sp.get("simulation") ?? "" }} /></div></section>
    </>
  );
}

export function RequestSimulation() {
  usePageMeta({ title: "Request a Simulation", description: "Tell LuvUphysics which Physics topic or experiment you would like to see as an interactive simulation.", path: "/request-simulation", noindex: true });
  const fields: FieldDef[] = [
    { name: "name", label: "Name", required: true },
    { name: "email", label: "Email", type: "email", required: true },
    { name: "topic", label: "Topic or experiment", required: true, placeholder: "e.g. Millikan oil-drop experiment" },
    { name: "category", label: "Physics category", type: "select", required: true, options: CATEGORIES.map((c) => c.name) },
    { name: "description", label: "Description of the requested simulation", type: "textarea", required: true, min: 20, placeholder: "What should the learner be able to change and observe?" },
    { name: "level", label: "Intended educational level", type: "select", required: true, options: LEVELS },
  ];
  return (
    <>
      <PageHeader title="Request a simulation" intro="Requests help decide what to build next. A request does not guarantee a simulation will be made." crumbs={[{ label: "Home", to: "/" }, { label: "Request a Simulation" }]} />
      <section className="container-x py-12"><div className="max-w-2xl"><Form kind="simulation-request" fields={fields} submitLabel="Submit request" /></div></section>
    </>
  );
}
