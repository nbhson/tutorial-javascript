const referrer = document.referrer;
if (referrer.includes('google')) {
  console.log('User came from Google search');
  // Show search-result-specific content
} else if (referrer.includes('facebook')) {
  console.log('User came from Facebook');
  // Show social-proof content
} else {
  console.log('Direct visit or unknown referrer');
}
