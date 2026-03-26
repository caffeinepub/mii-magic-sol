import { Toaster } from "@/components/ui/sonner";
import { Copy, ExternalLink } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

const CONTRACT_ADDRESS = "FsCawsntD9PHw3fCn8SGJcxRuXopW0VQwJ8UyhQupuep";

export default function App() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(CONTRACT_ADDRESS).then(() => {
      setCopied(true);
      toast.success("Contract address copied!", {
        description: `${CONTRACT_ADDRESS.slice(0, 16)}...`,
        duration: 3000,
      });
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div
      className="min-h-screen w-full"
      style={{
        background: "linear-gradient(160deg, #F5C518 0%, #F4B800 100%)",
      }}
    >
      <Toaster position="top-center" />

      {/* NAV */}
      <header className="w-full px-4 sm:px-8 py-4 flex items-center justify-between max-w-5xl mx-auto">
        <span
          className="text-3xl font-black tracking-tight"
          style={{ color: "#fff", textShadow: "2px 2px 0 #111" }}
        >
          $mii
        </span>
        <nav className="flex gap-3 items-center" data-ocid="nav.panel">
          <a
            href="https://x.com"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="nav.community.link"
            className="flex items-center gap-1 px-4 py-2 rounded-full border-2 border-white text-white font-extrabold text-sm hover:bg-white hover:text-black transition-colors"
          >
            Community <ExternalLink size={13} />
          </a>
          <a
            href="https://pump.fun"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="nav.buy.button"
            className="flex items-center gap-1 px-4 py-2 rounded-full font-extrabold text-sm text-white border-2 border-black transition-all hover:scale-105 active:scale-95"
            style={{ background: "#E8622A" }}
          >
            Buy $MII <ExternalLink size={13} />
          </a>
        </nav>
      </header>

      {/* HERO */}
      <main>
        <section
          className="px-4 sm:px-6 py-6 flex justify-center"
          data-ocid="hero.section"
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="w-full max-w-3xl rounded-3xl border-4 border-black flex flex-col items-center overflow-hidden"
            style={{
              background: "linear-gradient(155deg, #FFD84D 0%, #F4B800 100%)",
              boxShadow: "6px 6px 0 0 #111",
            }}
          >
            <img
              src="/assets/generated/mii-characters.dim_600x400.png"
              alt="Mii characters"
              className="w-full max-w-lg object-contain mt-2"
              style={{ maxHeight: 280 }}
            />
            <div className="px-6 pb-8 text-center">
              <h1
                className="font-black leading-none"
                style={{
                  fontSize: "clamp(2.8rem, 8vw, 4.5rem)",
                  color: "#fff",
                  textShadow: "3px 3px 0 #111",
                }}
              >
                The Mii PFP Cult
              </h1>
              <h1
                className="font-black italic leading-none mb-4"
                style={{
                  fontSize: "clamp(2.8rem, 8vw, 4.5rem)",
                  color: "#E8622A",
                  textShadow: "3px 3px 0 #111",
                }}
              >
                is Back.
              </h1>
              <p
                className="text-black font-bold text-base sm:text-lg max-w-xl mx-auto mb-6"
                style={{ textShadow: "none" }}
              >
                Tomodachi Life just dropped. X is going crazy with Mii PFPs.
                Time to bring the cult to Solana. 🎮
              </p>
              <div className="flex flex-wrap gap-3 justify-center mb-6">
                <a
                  href="https://pump.fun"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="hero.buypump.button"
                  className="px-6 py-3 rounded-2xl font-extrabold text-sm sm:text-base hover:bg-black hover:text-white transition-colors"
                  style={{ background: "white", border: "3px solid #111" }}
                >
                  Buy $MII on Pump.fun
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="hero.joincult.button"
                  className="px-6 py-3 rounded-2xl font-extrabold text-sm sm:text-base text-white border-2 border-black hover:opacity-90 transition-opacity"
                  style={{ background: "#2B2B2B" }}
                >
                  Join the Cult
                </a>
              </div>
              {/* Contract Address */}
              <button
                type="button"
                onClick={handleCopy}
                data-ocid="hero.contract.button"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl border-2 border-black font-bold text-xs sm:text-sm hover:bg-black hover:text-white transition-colors group max-w-full"
                style={{ background: "rgba(255,255,255,0.8)" }}
              >
                <Copy size={14} className="flex-shrink-0" />
                <span className="truncate">
                  {copied
                    ? "Copied! ✅"
                    : `Contract: ${CONTRACT_ADDRESS.slice(0, 16)}...${CONTRACT_ADDRESS.slice(-8)}`}
                </span>
              </button>
            </div>
          </motion.div>
        </section>

        {/* WHY $MII */}
        <section
          className="px-4 sm:px-6 py-8 max-w-5xl mx-auto"
          data-ocid="why.section"
        >
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="text-center font-black mb-8"
            style={{
              fontSize: "clamp(2rem, 6vw, 3rem)",
              textShadow: "2px 2px 0 #111",
              color: "#111",
            }}
          >
            Why $MII? 🎮
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              {
                icon: "🕹️",
                title: "Tomodachi Life Hype",
                body: "Nintendo just dropped the sequel. The internet is OBSESSED with Mii characters again.",
                ocid: "why.hype.card",
              },
              {
                icon: "👤",
                title: "PFP Cult Revival",
                body: "The original Mii PFP movement went mega viral. Now it's back bigger than ever on X.",
                ocid: "why.pfp.card",
              },
              {
                icon: "☀️",
                title: "SOL Native",
                body: "First movers on Solana. Community-driven. No dev allocation. Pure cult energy.",
                ocid: "why.sol.card",
              },
            ].map((card, i) => (
              <motion.div
                key={card.ocid}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                data-ocid={card.ocid}
                className="bg-white rounded-2xl p-6 flex flex-col gap-3"
                style={{
                  border: "3px solid #111",
                  boxShadow: "4px 4px 0 0 #111",
                }}
              >
                <span className="text-4xl">{card.icon}</span>
                <h3 className="font-black text-lg" style={{ color: "#111" }}>
                  {card.title}
                </h3>
                <p
                  className="text-sm font-semibold"
                  style={{ color: "#2B2B2B" }}
                >
                  {card.body}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section
          className="px-4 sm:px-6 py-12 flex flex-col items-center text-center"
          data-ocid="cta.section"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, type: "spring", stiffness: 200 }}
          >
            <img
              src="/assets/generated/mii-single-transparent.dim_200x200.png"
              alt="Mii character"
              className="w-28 h-28 object-contain mx-auto mb-5 drop-shadow-lg"
            />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="font-black mb-3"
            style={{
              fontSize: "clamp(1.8rem, 5vw, 3rem)",
              color: "#111",
              textShadow: "2px 2px 0 rgba(0,0,0,0.15)",
            }}
          >
            Make your Mii. Change your PFP.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="font-black italic text-2xl sm:text-3xl mb-8"
            style={{ color: "#E8622A", textShadow: "1px 1px 0 #111" }}
          >
            Join the movement.
          </motion.p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href="https://pump.fun"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="cta.buy.button"
              className="px-8 py-4 rounded-2xl font-extrabold text-base text-white border-2 border-black hover:opacity-90 transition-all hover:scale-105 active:scale-95"
              style={{ background: "#E8622A", boxShadow: "4px 4px 0 0 #111" }}
            >
              Buy $MII on Pump.fun 🚀
            </a>
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="cta.community.button"
              className="px-8 py-4 rounded-2xl font-extrabold text-base border-2 border-black hover:bg-black hover:text-white transition-all hover:scale-105 active:scale-95"
              style={{ background: "white", boxShadow: "4px 4px 0 0 #111" }}
            >
              Join Community ↗
            </a>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="text-center py-6 px-4" data-ocid="footer.section">
        <p className="text-xs font-bold" style={{ color: "#2B2B2B" }}>
          $MII on Solana — Not affiliated with Nintendo — DYOR. NFA.
        </p>
        <p className="text-xs mt-2" style={{ color: "#2B2B2B" }}>
          © {new Date().getFullYear()}. Built with ❤️ using{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-bold hover:opacity-80"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </div>
  );
}
