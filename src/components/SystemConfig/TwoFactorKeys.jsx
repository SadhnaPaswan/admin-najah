import SystemConfigPage from "./SystemConfigPage";
import { KeyShieldIcon } from "../icons/AdminIcons";

const FIELDS = [
  {
    name: "twoFactorApiKey",
    label: "2Factor API Key",
    placeholder: "Enter the 2Factor API key",
    required: true,
    secret: true,
    help: "Used by the backend to send login, signup, and password-reset OTPs.",
  },
  {
    name: "twoFactorBaseUrl",
    label: "2Factor Base URL",
    placeholder: "https://2factor.in/API/V1",
    help: "Default: https://2factor.in/API/V1",
  },
  {
    name: "twoFactorOtpTemplateName",
    label: "OTP Template Name (optional)",
    placeholder: "e.g. OTP_LOGIN",
    help: "DLT-approved template name. Leave blank to use the default 2Factor OTP template.",
  },
  {
    name: "twoFactorSenderId",
    label: "Sender ID (optional)",
    placeholder: "e.g. NAJAHA",
    help: "6-character DLT-approved sender ID used for transactional SMS.",
  },
];

export default function TwoFactorKeys() {
  return (
    <SystemConfigPage
      title="2Factor Keys"
      subtitle="Update the SMS and OTP gateway credentials used for teacher and student verification."
      icon={<KeyShieldIcon size={20} />}
      fields={FIELDS}
      note="These 2Factor credentials are saved securely in system configuration and apply immediately to all OTP requests."
    />
  );
}
