import { createPortal } from "react-dom";
import { LuX } from "react-icons/lu";
import { CustomButton } from "./Button/Buttons";

interface ModalPropsType {
  title: string;
  onClose: () => void;
  onSubmit: () => void;
  children?: React.ReactNode;
  submitButtonText?: string;
  cancelButtonText?: string;
  Actions?: React.ComponentType<{ onClose: () => void; onSubmit: () => void }>;
}

function Modal({
  title,
  onClose,
  onSubmit,
  children,
  submitButtonText,
  cancelButtonText,
  Actions,
}: ModalPropsType) {
  return createPortal(
    <div
      className="fixed inset-0 z-999 bg-black/50 backdrop-blur-xs flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="max-w-100 w-full bg-bg-surface rounded overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-2 flex items-center justify-between border-b border-border-default">
          <h3>{title}</h3>
          <button
            className="outline-none cursor-pointer text-lg p-2 rounded bg-transparent transition-colors duration-200 hover:bg-bg-muted"
            onClick={onClose}
          >
            <LuX />
          </button>
        </div>
        <div className="px-2 py-4">{children}</div>
        <div className="p-2 border-t border-border-default flex justify-end gap-2">
          {Actions ? (
            <Actions onClose={onClose} onSubmit={onSubmit} />
          ) : (
            <>
              <CustomButton
                variant="primary"
                onClick={onSubmit}
                className="px-4! py-1!"
              >
                {submitButtonText ?? "Submit"}
              </CustomButton>
              <CustomButton onClick={onClose} className="px-4! py-1!">
                {cancelButtonText ?? "Cancel"}
              </CustomButton>
            </>
          )}
        </div>
      </div>
    </div>,
    document.getElementById("modal-root")!,
  );
}

export default Modal;
