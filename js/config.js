/* Settings Tommy needs to confirm. Edit here, not in main.js. */
window.GF_CONFIG = {
  // Outward postcode codes the postcode checker treats as "covered".
  // Covers Sheffield, Chesterfield, the Peak District and anywhere within about 45 minutes. Tommy to confirm. Spaces are ignored.
  coveredOutwardCodes: [
    "S1","S2","S3","S4","S5","S6","S7","S8","S9","S10","S11","S12","S13","S14","S17","S18","S20","S21","S25","S26","S32","S33","S35","S36",
    "S40","S41","S42","S43","S44","S45","S60","S61","S62","S63","S64","S65","S66","S70","S71","S72","S73","S74","S75","S80","S81","DE45"
  ],
  // Form provider endpoint, e.g. https://formspree.io/f/xxxxxxxx (see README).
  formEndpoint: "https://formspree.io/f/mgayyyzb",
  // Website analytics (Umami Cloud, cookieless). Leave websiteId empty to keep analytics OFF.
  // Paste the Website ID from your Umami dashboard between the quotes.
  analytics: {
    websiteId: "",
    scriptUrl: "https://cloud.umami.is/script.js"
  }
};
