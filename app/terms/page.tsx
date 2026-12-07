export const metadata = { title: "Terms of use - Liq Alarm" };

export default function Terms() {
  return (
    <>
      <h1>Terms of use</h1>
      <p className="m">Liq Alarm (fun.liqalarm.app). Effective date: 2026-12-07.</p>
      <ul>
        <li><b>Not financial advice.</b> Liq Alarm shows data and risk estimates. Nothing in it is a recommendation to buy, sell, hold, close or open any position.</li>
        <li><b>No custody.</b> We never hold your funds or keys. Every transaction, including close and reduce, is shown in your own wallet and takes effect only if you sign it.</li>
        <li><b>Alerts can fail.</b> Alarms depend on your phone, Android background limits, your connection, and third-party data (Jupiter, CoinGecko, Solana RPC). Alerts may be late, missing or wrong. Prices can move faster than a 15-minute check. Do not rely on Liq Alarm as your only protection.</li>
        <li><b>Trading risk.</b> Leveraged trading can lose all your collateral. You are responsible for your positions and for following the laws that apply to you.</li>
        <li><b>As is.</b> The app and website are provided as is, without warranty. To the extent the law allows, we are not liable for any loss arising from their use.</li>
        <li><b>Open source.</b> The code is released under the MIT license: <a href="https://github.com/plainapitools/liq-alarm">app</a>, <a href="https://github.com/plainapitools/liq-alarm-api">backend</a>.</li>
        <li><b>Privacy.</b> See the <a href="/privacy">privacy policy</a>.</li>
        <li><b>Changes and contact.</b> Terms may change; the current version is on this page. Contact: <a href="https://t.me/Plainapitools">Telegram</a>.</li>
      </ul>
    </>
  );
}
