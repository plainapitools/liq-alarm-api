// Served by a route (not public/) because the Solana MWA asset-links verifier requires Content-Type exactly "application/json", with no charset.
const body = JSON.stringify([
  {
    relation: ["delegate_permission/common.handle_all_urls", "delegate_permission/common.get_login_creds"],
    target: {
      namespace: "android_app",
      package_name: "fun.liqalarm.app",
      sha256_cert_fingerprints: ["34:F4:91:8A:D8:E1:51:99:F4:57:41:7B:8B:5E:70:0B:F7:DD:54:9C:F8:68:0A:F6:A4:F7:DF:C2:0C:E5:43:A4"],
    },
  },
]);

export function GET() {
  return new Response(body, { headers: { "Content-Type": "application/json" } });
}
