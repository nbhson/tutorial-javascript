window.addEventListener('unhandledrejection', (event) => {
  const reason = event.reason;
  if (Error.isError(reason)) {
    reportToSentry(reason);           // có stack thật
  } else {
    reportToSentry(new Error(String(reason))); // bọc lại để có stack
  }
});
