import { AlertTriangle } from 'lucide-react'

/**
 * Lightweight confirmation dialog guarding accidental exits to the Main Menu in comic aesthetic.
 */
export function ExitConfirmModal({ isOpen, onCancel, onConfirm }) {
  if (!isOpen) return null

  return (
    <div
      role="dialog"
      aria-label="Confirm Exit to Main Menu"
      data-testid="exit-confirm-modal"
      className="absolute inset-0 z-[60] flex items-center justify-center p-4 bg-[#002452]/75 backdrop-blur-sm"
    >
      <div className="w-full max-w-sm rounded-3xl border-4 border-[#002452] bg-white p-5 shadow-[10px_10px_0_#002452] text-[#002452] animate-modal-pop">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#FFDB45] border-2 border-[#002452] flex items-center justify-center shrink-0 shadow-[2px_2px_0_#002452]">
            <AlertTriangle className="w-5 h-5 text-[#002452]" aria-hidden="true" />
          </div>
          <h2 className="text-base font-black text-[#002452]">Return to Main Menu?</h2>
        </div>
        <p className="mt-3 text-xs sm:text-sm text-[#002452]/80 font-semibold leading-relaxed">
          Current task progress will be lost.
        </p>

        <div className="mt-5 flex items-center justify-end gap-2.5">
          <button
            type="button"
            data-testid="exit-cancel-btn"
            onClick={onCancel}
            className="px-4 py-2 rounded-full border-2 border-[#002452] bg-white hover:bg-gray-100 text-xs sm:text-sm font-black text-[#002452] shadow-[2px_2px_0_#002452] transition cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            data-testid="exit-confirm-btn"
            onClick={onConfirm}
            className="px-4 py-2 rounded-full border-2 border-[#002452] bg-[#EF4444] hover:bg-red-600 text-white text-xs sm:text-sm font-black shadow-[2px_2px_0_#002452] transition cursor-pointer"
          >
            Exit to Menu
          </button>
        </div>
      </div>
    </div>
  )
}

export default ExitConfirmModal
