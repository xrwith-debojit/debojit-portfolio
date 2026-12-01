import { AnimatePresence, motion } from "motion/react";
import { useRef, useState } from "react";

const EMAIL = "debojitghosh223@gmail.com";

// navigator.clipboard only exists on https / localhost; fall back for other origins.
const copyText = async (text) => {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return true;
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.cssText = "position:fixed;top:0;left:0;opacity:0;";
  document.body.appendChild(area);
  area.select();
  area.setSelectionRange(0, text.length);
  const ok = document.execCommand("copy");
  area.remove();
  return ok;
};

const CopyEmailButton = () => {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  const copyToClipboard = async () => {
    const ok = await copyText(EMAIL).catch(() => false);
    if (!ok) {
      window.location.href = `mailto:${EMAIL}`;
      return;
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.button
      type="button"
      onClick={copyToClipboard}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.96 }}
      className="relative inline-flex shrink-0 items-center justify-center min-w-[13.5rem] h-12 px-5 rounded-full text-sm font-semibold text-white bg-white/15 hover:bg-white/25 border border-white/30 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_10px_24px_-10px_rgba(0,0,0,0.6)] transition-colors cursor-pointer"
      aria-live="polite"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied ? "copied" : "copy"}
          className="flex items-center gap-2 whitespace-nowrap"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.15, ease: "easeInOut" }}
        >
          <img src={copied ? "assets/copy-done.svg" : "assets/copy.svg"} className="w-5 h-5" alt="" />
          {copied ? "Email Copied!" : "Copy Email Address"}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
};

export default CopyEmailButton;
