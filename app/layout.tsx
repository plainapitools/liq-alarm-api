export const metadata = {
  title: "Liq Alarm",
  description: "A phone alarm for Jupiter Perps traders on Solana. Open source, no accounts, no custody.",
};

const css = `body{margin:0;background:#0A0E14;color:#E6EAF0;font:16px/1.6 system-ui,sans-serif}
main{max-width:720px;margin:0 auto;padding:32px 20px 64px}
a{color:#F87171}h1{font-size:2rem;margin:.2em 0}h2{margin-top:1.8em;font-size:1.2rem}
li{margin:.3em 0}.m{color:#8B95A5}nav{display:flex;gap:16px;flex-wrap:wrap;margin-bottom:24px}`;

export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <style>{css}</style>
        <main>
          <nav><a href="/">Liq Alarm</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a></nav>
          {children}
        </main>
      </body>
    </html>
  );
}
