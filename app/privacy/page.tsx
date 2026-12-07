export const metadata = { title: "Privacy policy - Liq Alarm" };

export default function Privacy() {
  return (
    <>
      <h1>Privacy policy</h1>
      <p className="m">Liq Alarm (Android package fun.liqalarm.app). Effective date: 2026-12-07.</p>
      <p>Liq Alarm has no accounts, no ads and no analytics. We do not ask for your name, email or phone number. The backend stores nothing.</p>

      <h2>What leaves your phone, and where it goes</h2>
      <ul>
        <li><b>Our backend (liq-alarm-api.vercel.app, hosted on Vercel).</b> Your wallet public address (or the address you watch) is sent to get positions. Prices and market data requests carry only a coin symbol (SOL, ETH or BTC). When you close or reduce a position, the position id and amount are sent to build the transaction. When you tap Arm alarm, your address, the signed message and its signature are sent so the backend can check the signature. The backend processes these in memory and writes no database or file. Vercel, as host, may keep standard request logs (such as IP address and time) under its own policy.</li>
        <li><b>Jupiter (perps-api.jup.ag).</b> Our backend forwards your public address to Jupiter to read open positions, and the position id and size to build a close or reduce transaction. Your app does not call Jupiter directly.</li>
        <li><b>CoinGecko (pro-api.coingecko.com).</b> Our backend requests prices, 30-day hourly candles and derivatives data. No wallet address is sent to CoinGecko. Our API key stays on the backend.</li>
        <li><b>GitHub (raw.githubusercontent.com).</b> Our backend fetches a public snapshot of where other traders get liquidated. No user data is sent.</li>
        <li><b>Solana RPC (api.mainnet-beta.solana.com).</b> The app sends your wallet public address directly to the public Solana RPC to look up your .skr domain and Seeker Genesis Token, and sends transaction data when you sign a close or reduce transaction. Public RPC operators can see your IP address and the address queried.</li>
        <li><b>Your wallet app.</b> Connecting and signing happen in your own wallet through Mobile Wallet Adapter. Liq Alarm never sees your private keys or seed phrase.</li>
      </ul>
      <p>Wallet addresses and positions are public blockchain data. We do not link them to a name or any other identity.</p>

      <h2>What stays on your phone</h2>
      <ul>
        <li>Addresses you watch, the selected address, your alarm settings, the armed-alarm record (address, time, signature) and snooze time. They are saved in the app&apos;s private storage on the device and are not uploaded.</li>
        <li>Alarm notifications are created on the phone by a background check about every 15 minutes. No push server is used. The Android build contains Google messaging components pulled in by the notifications library, but the app does not use Firebase push, Firebase Analytics or Google Analytics, and has no analytics or advertising code.</li>
      </ul>

      <h2>Permissions</h2>
      <p>Internet access (to reach the services above), notifications (for alarms), and background execution (for the 15-minute check). Other permissions in the package come from the notifications library for launcher badges and do not collect data.</p>

      <h2>Deleting your data</h2>
      <p>Nothing about you is stored on our servers, so there is nothing to delete there. To remove everything the app saved on your phone, clear the app&apos;s storage (Android Settings, Apps, Liq Alarm, Storage, Clear data) or uninstall the app. To stop the alarm without deleting data, turn it off on the Alarm tab. Services listed above (Vercel, Jupiter, CoinGecko, Solana RPC) keep their own logs under their own policies. Blockchain data is public and permanent and cannot be deleted by anyone.</p>

      <h2>Children</h2>
      <p>Liq Alarm is a trading tool and is not meant for people under 18.</p>

      <h2>Changes and contact</h2>
      <p>If this policy changes, the new version goes on this page with a new effective date. Questions or deletion requests: <a href="https://t.me/Plainapitools">Telegram</a>. The code is public, so you can check every claim above: <a href="https://github.com/plainapitools/liq-alarm">app</a>, <a href="https://github.com/plainapitools/liq-alarm-api">backend</a>.</p>
    </>
  );
}
