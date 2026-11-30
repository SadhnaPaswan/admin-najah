import SystemConfigPage from "./SystemConfigPage";

const FIELDS = [
  {
    name: "razorpayKeyId",
    label: "Razorpay Key ID",
    placeholder: "rzp_test_xxxxxxxxxxxx",
    required: true,
    help: "Found in Razorpay Dashboard → Settings → API Keys.",
  },
  {
    name: "razorpayKeySecret",
    label: "Razorpay Key Secret",
    placeholder: "Enter the Razorpay key secret",
    required: true,
    secret: true,
    help: "Keep this private. It is stored in MongoDB and used by the backend for order creation and payment verification.",
  },
  {
    name: "razorpayBaseUrl",
    label: "Razorpay Base URL",
    placeholder: "https://api.razorpay.com",
    help: "Advanced setting. Leave this as https://api.razorpay.com unless you use a proxy.",
  },
];

export default function RazorpayKeys() {
  return (
    <SystemConfigPage
      title="Razorpay Keys"
      subtitle="Update the Razorpay API credentials used for payments, orders, and signature verification."
      icon="💳"
      fields={FIELDS}
      note="These Razorpay credentials are saved in the system configuration document in MongoDB. The backend picks up the new keys immediately without a restart."
    />
  );
}
