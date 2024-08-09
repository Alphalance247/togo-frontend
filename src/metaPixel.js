export const trackPageView = () => {
  window.fbq("track", "PageView");
};

export const trackEvent = (eventName, parameters = {}) => {
  window.fbq("track", eventName, parameters);
};
