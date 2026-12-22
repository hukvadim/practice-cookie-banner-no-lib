// Harmless local mock. No fetch, beacon, cookies, or external analytics.
window.mockAnalytics = (() => {
  let enabled = true;
  const events = ['page_view'];
  return {track(name){if(enabled)events.push(name)},disable(){enabled=false},get events(){return [...events]},get enabled(){return enabled}};
})();
window.addEventListener('DOMContentLoaded',()=>document.getElementById('book')?.addEventListener('click',()=>window.mockAnalytics.track('book_click')));
