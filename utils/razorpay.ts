declare global {
  interface Window {
    Razorpay: any;
  }
}

// 🚀 OPEN RAZORPAY CHECKOUT
export const openRazorpay = (options: any) => {
  try {
    // ❌ SCRIPT NOT LOADED
    if (!window.Razorpay) {
      alert("Payment system not loaded. Please refresh.");
      return;
    }

    const rzp = new window.Razorpay({
      ...options,

      // 🛡️ HANDLE PAYMENT FAILURE
      handler: options.handler,

      modal: {
        ondismiss: function () {
          console.log("Payment popup closed");
        },
      },
    });

    // ❌ PAYMENT FAILED EVENT
    rzp.on("payment.failed", function (response: any) {
      console.error("Payment Failed:", response.error);
      alert("Payment failed ❌ Try again");
    });

    // 🚀 OPEN CHECKOUT
    rzp.open();
  } catch (err) {
    console.error("Razorpay Error:", err);
    alert("Something went wrong with payment");
  }
};