type ToastType = "success" | "error";

interface Toast {
  id: number;
  message: string;
  type: ToastType;
}

interface Props {
  toasts: Toast[];
  removeToast: (id: number) => void;
}

export const ToastContainer = ({ toasts, removeToast }: Props) => {
  return (
    <div className="fixed top-4 right-4 flex flex-col gap-2 z-50">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`
            px-4 py-2 rounded shadow text-white
            animate-fade-in
            ${
              toast.type === "success"
                ? "bg-green-500"
                : "bg-red-500"
            }
          `}
          onClick={() => removeToast(toast.id)}
        >
          {toast.message}
        </div>
      ))}
    </div>
  );
};