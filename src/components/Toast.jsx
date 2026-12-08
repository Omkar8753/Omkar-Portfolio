import { FiCheckCircle, FiAlertCircle, FiInfo, FiX } from 'react-icons/fi';

const ICONS = { success: FiCheckCircle, error: FiAlertCircle, info: FiInfo };

export default function Toast({ toasts, onDismiss }) {
  return (
    <div className="toasts" role="status" aria-live="polite">
      {toasts.map((t) => {
        const Icon = ICONS[t.type] || FiInfo;
        return (
          <div key={t.id} className={`toast toast--${t.type}`}>
            <Icon aria-hidden="true" />
            <p>{t.message}</p>
            <button type="button" onClick={() => onDismiss(t.id)} aria-label="Dismiss notification">
              <FiX aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
