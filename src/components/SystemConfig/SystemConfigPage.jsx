import { useEffect, useMemo, useState } from "react";
import {
  getSystemConfig,
  updateSystemConfig,
} from "../../services/systemConfigApi";
import { CheckCircleIcon, LockIcon } from "../icons/AdminIcons";

const emptyValues = (fields) =>
  fields.reduce((acc, field) => {
    acc[field.name] = "";
    return acc;
  }, {});

const formatDate = (value) => {
  if (!value) return "Not saved yet";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not saved yet";
  return date.toLocaleString();
};

export default function SystemConfigPage({
  title,
  subtitle,
  icon,
  fields,
  note,
}) {
  const initialValues = useMemo(() => emptyValues(fields), [fields]);

  const [values, setValues] = useState(initialValues);
  const [showSecrets, setShowSecrets] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [updatedAt, setUpdatedAt] = useState("");

  const loadConfig = async () => {
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      const data = await getSystemConfig();
      const config = data.config || {};

      const nextValues = fields.reduce((acc, field) => {
        acc[field.name] = config[field.name] ?? "";
        return acc;
      }, {});

      setValues(nextValues);
      setUpdatedAt(config.updatedAt || "");
    } catch (err) {
      setError(err.message || "Failed to load system configuration");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadConfig();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setSuccess("");
    setError("");
  };

  const toggleSecret = (name) => {
    setShowSecrets((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    const missing = fields.find(
      (field) => field.required && !String(values[field.name] || "").trim()
    );

    if (missing) {
      setError(`${missing.label} is required`);
      setSaving(false);
      return;
    }

    try {
      const payload = fields.reduce((acc, field) => {
        acc[field.name] = String(values[field.name] || "").trim();
        return acc;
      }, {});

      const data = await updateSystemConfig(payload);

      setSuccess(
        data.message ||
          "Credentials saved successfully. The backend will use them immediately."
      );
      setUpdatedAt(data.config?.updatedAt || new Date().toISOString());
    } catch (err) {
      setError(err.message || "Failed to save credentials");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card} className="system-config-card">
        <div style={styles.header}>
          <div style={styles.headerLeft}>
            <div style={styles.iconBox}>{icon}</div>
            <div>
              <h2 style={styles.title}>{title}</h2>
              <p style={styles.subtitle}>{subtitle}</p>
            </div>
          </div>
        </div>

        <div style={styles.noteBox}>
          <span style={styles.noteIcon}>
            <LockIcon size={16} />
          </span>
          <p style={styles.noteText}>
            {note ||
              "These credentials are saved securely in the system configuration and take effect immediately."}
          </p>
        </div>

        {loading ? (
          <div style={styles.loadingBox}>
            <span style={styles.spinner} />
            Loading saved credentials...
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            {fields.map((field) => (
              <div key={field.name} style={styles.field}>
                <div style={styles.labelRow}>
                  <label htmlFor={field.name} style={styles.label}>
                    {field.label}
                    {field.required && <span style={styles.required}> *</span>}
                  </label>

                  {field.secret && (
                    <button
                      type="button"
                      onClick={() => toggleSecret(field.name)}
                      style={styles.showBtn}
                    >
                      {showSecrets[field.name] ? "Hide" : "Show"}
                    </button>
                  )}
                </div>

                <input
                  id={field.name}
                  name={field.name}
                  type={
                    field.secret && !showSecrets[field.name]
                      ? "password"
                      : "text"
                  }
                  value={values[field.name] || ""}
                  onChange={(event) =>
                    handleChange(field.name, event.target.value)
                  }
                  placeholder={field.placeholder || ""}
                  autoComplete="off"
                  style={styles.input}
                />

                {field.help && <p style={styles.help}>{field.help}</p>}
              </div>
            ))}

            {error && (
              <div style={styles.errorBox}>
                <span style={styles.errorIcon}>!</span>
                {error}
              </div>
            )}

            {success && (
              <div style={styles.successBox}>
                <span style={styles.successIcon}>
                  <CheckCircleIcon size={16} />
                </span>
                {success}
              </div>
            )}

            <div style={styles.footer}>
              <div style={styles.meta}>
                <span style={styles.metaLabel}>Last updated</span>
                <span style={styles.metaValue}>{formatDate(updatedAt)}</span>
              </div>

              <div style={styles.actions}>
                <button
                  type="button"
                  onClick={loadConfig}
                  disabled={saving}
                  style={styles.secondaryBtn}
                >
                  Reload
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  style={{
                    ...styles.primaryBtn,
                    opacity: saving ? 0.7 : 1,
                    cursor: saving ? "not-allowed" : "pointer",
                  }}
                >
                  {saving && <span style={styles.btnSpinner} />}
                  {saving ? "Saving..." : "Save to MongoDB"}
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    display: "flex",
    justifyContent: "center",
    padding: "8px 0 40px",
  },
  card: {
    width: "100%",
    maxWidth: "820px",
    background: "#ffffff",
    border: "1px solid #e8ecf1",
    borderRadius: "18px",
    boxShadow: "0 8px 30px rgba(15, 23, 42, 0.06)",
    padding: "28px",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "16px",
    flexWrap: "wrap",
  },
  headerLeft: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
  },
  iconBox: {
    width: "52px",
    height: "52px",
    borderRadius: "14px",
    background: "linear-gradient(135deg, #fef9e7 0%, #fdebd0 100%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "26px",
    flexShrink: 0,
  },
  title: {
    margin: 0,
    fontSize: "22px",
    fontWeight: 700,
    color: "#1f2937",
  },
  subtitle: {
    margin: "4px 0 0",
    fontSize: "13px",
    color: "#6b7280",
    maxWidth: "520px",
    lineHeight: 1.5,
  },
  dbBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "7px",
    background: "#ecfdf5",
    color: "#047857",
    border: "1px solid #a7f3d0",
    borderRadius: "999px",
    padding: "6px 12px",
    fontSize: "12px",
    fontWeight: 600,
  },
  dbDot: {
    width: "7px",
    height: "7px",
    borderRadius: "50%",
    background: "#10b981",
    display: "inline-block",
  },
  noteBox: {
    display: "flex",
    gap: "10px",
    alignItems: "flex-start",
    background: "#f8fafc",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    padding: "12px 14px",
    marginTop: "20px",
    marginBottom: "22px",
  },
  noteIcon: {
    fontSize: "16px",
    lineHeight: 1.4,
  },
  noteText: {
    margin: 0,
    fontSize: "12.5px",
    color: "#475569",
    lineHeight: 1.55,
  },
  loadingBox: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    padding: "50px 0",
    color: "#64748b",
    fontSize: "14px",
  },
  spinner: {
    width: "18px",
    height: "18px",
    borderRadius: "50%",
    border: "2px solid #cbd5e1",
    borderTopColor: "#f39c12",
    display: "inline-block",
    animation: "spin 0.8s linear infinite",
  },
  btnSpinner: {
    width: "15px",
    height: "15px",
    borderRadius: "50%",
    border: "2px solid rgba(255,255,255,0.4)",
    borderTopColor: "#ffffff",
    display: "inline-block",
    marginRight: "8px",
    animation: "spin 0.8s linear infinite",
  },
  field: {
    marginBottom: "18px",
  },
  labelRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "12px",
    marginBottom: "7px",
  },
  label: {
    fontSize: "13px",
    fontWeight: 600,
    color: "#334155",
  },
  required: {
    color: "#ef4444",
  },
  showBtn: {
    background: "none",
    border: "none",
    color: "#d97706",
    fontSize: "12px",
    fontWeight: 600,
    cursor: "pointer",
    padding: 0,
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "11px 14px",
    borderRadius: "10px",
    border: "1.5px solid #e2e8f0",
    background: "#fbfdff",
    color: "#1e293b",
    fontSize: "14px",
    outline: "none",
  },
  help: {
    margin: "6px 0 0",
    fontSize: "12px",
    color: "#94a3b8",
    lineHeight: 1.45,
  },
  errorBox: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    background: "#fef2f2",
    border: "1px solid #fecaca",
    color: "#b91c1c",
    borderRadius: "10px",
    padding: "10px 12px",
    fontSize: "13px",
    marginTop: "4px",
  },
  successBox: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    background: "#ecfdf5",
    border: "1px solid #a7f3d0",
    color: "#047857",
    borderRadius: "10px",
    padding: "10px 12px",
    fontSize: "13px",
    marginTop: "4px",
  },
  errorIcon: {
    width: "18px",
    height: "18px",
    borderRadius: "50%",
    background: "#ef4444",
    color: "#ffffff",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "11px",
    fontWeight: 700,
    flexShrink: 0,
  },
  successIcon: {
    width: "18px",
    height: "18px",
    borderRadius: "50%",
    background: "#10b981",
    color: "#ffffff",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "11px",
    fontWeight: 700,
    flexShrink: 0,
  },
  footer: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "16px",
    flexWrap: "wrap",
    borderTop: "1px solid #f1f5f9",
    paddingTop: "18px",
    marginTop: "22px",
  },
  meta: {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
  },
  metaLabel: {
    fontSize: "11px",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    color: "#94a3b8",
    fontWeight: 600,
  },
  metaValue: {
    fontSize: "12.5px",
    color: "#475569",
  },
  actions: {
    display: "flex",
    gap: "10px",
    alignItems: "center",
  },
  secondaryBtn: {
    padding: "10px 16px",
    borderRadius: "10px",
    border: "1px solid #e2e8f0",
    background: "#ffffff",
    color: "#475569",
    fontSize: "13px",
    fontWeight: 600,
    cursor: "pointer",
  },
  primaryBtn: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "10px 18px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(135deg, #f1c40f 0%, #f39c12 100%)",
    color: "#ffffff",
    fontSize: "13px",
    fontWeight: 700,
    boxShadow: "0 4px 12px rgba(243, 156, 18, 0.25)",
  },
};

const styleSheet = document.createElement("style");
styleSheet.textContent = `
  @keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
  }

  input:focus {
    border-color: #f39c12 !important;
    box-shadow: 0 0 0 3px rgba(243, 156, 18, 0.12) !important;
    background: #ffffff !important;
  }

  @media (max-width: 640px) {
    .system-config-card {
      padding: 20px !important;
    }
  }
`;
document.head.appendChild(styleSheet);
