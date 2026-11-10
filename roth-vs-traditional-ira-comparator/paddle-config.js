// Paddle checkout config for this tool — ONE-TIME payment, full access, no subscription.
// Live price IDs (verified 2026-11-08 in xplay_code):
//   $5  -> pri_01khbkbxwpvc7dt6easv8pk0zq
//   $10 -> pri_01khbkcn6y5qx8f70nveabkfne
//   $50 -> pri_01khbkeapx9f28ctbzsgwfbazc
// 4th tier ($29) has NO price ID yet — create it in the Paddle dashboard first.
// PADDLE_CLIENT_TOKEN: paste the client-side token from Paddle Dashboard >
// Developer Tools > Authentication. Until it is set, the Buy button honestly
// shows "checkout being connected" and no fake checkout is offered.
window.WT_PADDLE = {
  clientToken: null, // TODO: paste Paddle client-side token here
  priceId: "pri_01khbkcn6y5qx8f70nveabkfne",
  priceLabel: "$10",
  toolSlug: "roth-vs-traditional-ira-comparator"
};
