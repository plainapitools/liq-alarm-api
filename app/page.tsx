const APK = "https://github.com/plainapitools/liq-alarm/releases/latest";

export default function Home() {
  return (
    <>
      <h1>Liq Alarm</h1>
      <p>A phone alarm for Jupiter Perps traders on Solana. It watches your open positions and alerts your phone before you get liquidated.</p>
      <h2>What it does</h2>
      <ul>
        <li>Lists the open Jupiter Perps positions of your wallet (or any address you paste): market, side, size, entry, liquidation price and distance to liquidation.</li>
        <li>Shows how often price has moved that far in one hour over the last 30 days, using CoinGecko hourly candles, plus funding rate and open interest.</li>
        <li>Checks in the background about every 15 minutes and sends a local notification when a position gets close to liquidation.</li>
        <li>One tap to close or reduce a position. Jupiter builds the transaction and your wallet shows it and signs it through Mobile Wallet Adapter. Liq Alarm never holds your keys.</li>
      </ul>
      <p className="m">Not financial advice. Mainnet only. Android (Solana Seeker and other Android phones).</p>
      <h2>Links</h2>
      <ul>
        <li><a href={APK}>Download the latest APK</a></li>
        <li><a href="https://github.com/plainapitools/liq-alarm">App source code (MIT)</a></li>
        <li><a href="https://github.com/plainapitools/liq-alarm-api">Backend source code (MIT)</a></li>
        <li><a href="https://youtu.be/-5_gnhac9W8">Demo video (2:28)</a></li>
        <li><a href="/privacy">Privacy policy</a></li>
        <li><a href="/terms">Terms of use</a></li>
        <li><a href="https://t.me/Plainapitools">Support and contact: Telegram</a></li>
      </ul>
      <p className="m">Price data by <a href="https://www.coingecko.com">CoinGecko</a>.</p>
    </>
  );
}
