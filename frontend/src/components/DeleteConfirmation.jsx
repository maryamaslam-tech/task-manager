// components/DeleteConfirmation.jsx
import { Trash2, X } from "lucide-react";

const DeleteConfirmation = ({ onConfirm, onCancel, taskTitle }) => {
  return (
    <div
      className="fixed inset-0 z-60 flex items-center justify-center bg-slate-900/50 p-4"
      onClick={onCancel}
    >
      <section
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-title"
        className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
              <Trash2 size={22} />
            </div>

            <h2
              id="delete-title"
              className="text-lg font-semibold text-gray-900"
            >
              Delete task?
            </h2>
          </div>

          <button
            type="button"
            onClick={onCancel}
            aria-label="Close confirmation"
            className="rounded-full p-2 transition hover:bg-slate-100"
          >
            <X className="h-5 w-5 text-slate-500" />
          </button>
        </div>

        {/* Message */}
        <p className="mt-4 wrap-break-word text-sm text-slate-500">
          Are you sure you want to delete{" "}
          <span className="font-semibold text-slate-800">
            "{taskTitle}"
          </span>
          ? This action cannot be undone.
        </p>

        {/* Actions */}
        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 rounded-lg border border-slate-300 px-4 py-2.5 font-medium text-slate-700 transition hover:bg-slate-100"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 rounded-lg bg-red-600 px-4 py-2.5 font-semibold text-white transition hover:bg-red-700 active:bg-red-800"
          >
            Delete
          </button>
        </div>
      </section>
    </div>
  );
};

export default DeleteConfirmation;

