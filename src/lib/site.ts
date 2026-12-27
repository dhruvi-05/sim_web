export const SITE = {
  name: "LuvUphysics",
  title: "LuvUphysics Simulations",
  tagline: "Visualise. Interact. Understand. Excel.",
  // Set VITE_SITE_URL (and SITE_URL for the build script) to your real domain. See README.
  url: (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, "") ?? "https://www.example.com",
};
