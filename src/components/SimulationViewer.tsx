import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AlertTriangle, Loader2, Maximize2, Minimize2, RotateCw } from "lucide-react";

interface Props {
  title: string;
  src: string;
  /** Desktop height in px. */
  height?: number;
}

/**
 * Loads an original, untouched standalone HTML simulation in an iframe.
 * - No sandbox attribute: the simulation's scripts, WebGL, downloads and
 *   pointer/keyboard handling must run exactly as they do on their own.
 * - Same-origin (served from /simulations), so we can detect the SPA-fallback
 *   page that a host returns when the file is missing.
 */
export function SimulationViewer({ title, src, height = 880 }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [slow, setSlow] = useState(false);
  const [expanded, setExpanded] = useState(false); // CSS fallback when the Fullscreen API is unavailable
  const [native, setNative] = useState(false);
  const [nonce, setNonce] = useState(0);

  const missing = useRef(false);
  const [denied, setDenied] = useState(false);

  useEffect(() => {
    setState("loading");
    setSlow(false);
    missing.current = false;
    setDenied(false);
    const t = window.setTimeout(() => setSlow(true), 8000);
    // A host without an SPA fallback answers a missing file with HTTP 404.
    fetch(src, { method: "HEAD", cache: "no-store" })
      .then((r) => { if (!r.ok) { missing.current = true; setDenied(r.status === 402); setState("error"); } })
      .catch(() => { /* offline or blocked: let the iframe's own load decide */ });
    return () => window.clearTimeout(t);
  }, [src, nonce]);

  /** Light deterrent only: hides the right-click menu ("Save frame as", "View frame source") and the
   *  Ctrl/Cmd+S and Ctrl/Cmd+U shortcuts inside the simulation. The real gate is server-side
   *  (see src/lib/simGuard.ts); anyone using developer tools can still get the page. */
  const lockDocument = (doc: Document) => {
    doc.addEventListener("contextmenu", (e) => {
      if (!(e.target as Element | null)?.closest?.("input, textarea, select, [contenteditable]")) e.preventDefault();
    }, true);
    doc.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && ["s", "u"].includes(e.key.toLowerCase())) e.preventDefault();
    }, true);
  };

  const onLoad = () => {
    if (missing.current) return;
    try {
      const doc = frame.current?.contentDocument;
      // A missing file on an SPA host returns our own index.html (it has #root).
      if (!doc || doc.getElementById("root") || !doc.body || doc.body.children.length === 0) return setState("error");
      lockDocument(doc);
    } catch {
      /* cross-origin: cannot inspect, assume fine */
    }
    setState("ready");
  };

  useEffect(() => {
    const h = () => setNative(document.fullscreenElement === wrap.current);
    document.addEventListener("fullscreenchange", h);
    return () => document.removeEventListener("fullscreenchange", h);
  }, []);

  useEffect(() => {
    if (!expanded) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setExpanded(false);
    document.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [expanded]);

  const toggleFull = useCallback(() => {
    const el = wrap.current;
    if (!el) return;
    if (document.fullscreenElement) return void document.exitFullscreen();
    if (expanded) return setExpanded(false);
    if (el.requestFullscreen) el.requestFullscreen().catch(() => setExpanded(true));
    else setExpanded(true);
  }, [expanded]);

  const isFull = native || expanded;

  return (
    <div
      ref={wrap}
      className={`flex flex-col overflow-hidden border border-line bg-[#0e1217] ${isFull ? "fixed inset-0 z-[100] rounded-none" : "rounded-3xl shadow-lg"}`}
    >
      <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-navy px-4 py-2.5 text-white">
        <p className="truncate text-sm font-medium">{title}</p>
        <div className="flex shrink-0 items-center gap-1">
          <button onClick={() => setNonce((n) => n + 1)} className="rounded-full p-2 hover:bg-white/10" aria-label="Reload simulation" title="Reload"><RotateCw className="h-4 w-4" /></button>
          <button onClick={toggleFull} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-sm font-medium hover:bg-white/20" aria-label={isFull ? "Exit full screen" : "Enter full screen"}>
            {isFull ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            <span className="hidden sm:inline">{isFull ? "Exit full screen" : "Full screen"}</span>
          </button>
        </div>
      </div>

      <div className={`relative ${isFull ? "flex-1" : ""}`} style={isFull ? undefined : { height: `min(${height}px, max(640px, calc(100svh - 110px)))` }}>
        <iframe
          key={nonce}
          ref={frame}
          src={src}
          title={title}
          onLoad={onLoad}
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
          style={{ visibility: state === "error" ? "hidden" : "visible" }}
        />
        {state !== "error" && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-1/2 z-10 -translate-x-1/2 select-none text-sm font-normal text-white/55 drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]"
          >
            luvuphysicsimulations.com
          </div>
        )}
        {state === "loading" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#0e1217] text-white/80" role="status">
            <Loader2 className="h-8 w-8 animate-spin" aria-hidden="true" />
            <p>Loading simulation…</p>
            {slow && <p className="max-w-xs text-center text-sm text-white/60">This is taking longer than usual. The 3D scene is a large file; please keep this page open.</p>}
          </div>
        )}
        {state === "error" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-card p-8 text-center" role="alert">
            <AlertTriangle className="h-10 w-10 text-warn-ink" aria-hidden="true" />
            <div>
              <p className="text-lg font-semibold text-ink">{denied ? "Your access has ended or you have logged out" : "This simulation could not be loaded"}</p>
              <p className="mt-1 max-w-md text-sm text-muted">{denied ? "Reload this page to check your account again. If your pass has expired you can renew it from the Pricing page." : "The file may be missing or still being uploaded. Try reloading, or report the problem so it can be fixed."}</p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              <button onClick={() => (denied ? window.location.reload() : setNonce((n) => n + 1))} className="rounded-full bg-accent px-5 py-2 font-semibold text-on-accent">{denied ? "Reload page" : "Reload"}</button>
              {denied ? <Link to="/login" className="rounded-full border border-line px-5 py-2 font-semibold text-ink">Log in</Link> : <Link to="/feedback" className="rounded-full border border-line px-5 py-2 font-semibold text-ink">Report a problem</Link>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
