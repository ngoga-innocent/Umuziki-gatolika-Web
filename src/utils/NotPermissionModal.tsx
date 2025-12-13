
export default function PermissionModal({ visible, onAllow }:any) {
  if (!visible) return null;

  return (
    <div className="perm-overlay">
      <div className="perm-modal">
        <h2>🔔 Enable Notifications</h2>
        <p>
          To receive updates, alerts, and new audio notifications, please allow
          notifications in your browser.
        </p>

        <button className="perm-allow-btn" onClick={onAllow}>
          Allow Notifications
        </button>

        <p className="perm-note">
          We never spam. You can disable notifications anytime.
        </p>
      </div>
    </div>
  );
}
