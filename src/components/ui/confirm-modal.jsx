/* eslint-disable react/prop-types */
import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

/**
 * Reusable confirmation modal built on the Radix dialog primitives.
 *
 * The caller owns the action: pass an async `onConfirm` — the modal awaits it,
 * closes itself on success and stays open showing the error message on failure.
 *
 * Props:
 * - open / onOpenChange: controlled dialog state
 * - title: heading text (default "Are you sure?")
 * - description: body message (string or node)
 * - confirmLabel / cancelLabel: button texts (defaults "Confirm" / "Cancel")
 * - confirmVariant: Button variant for the confirm action (default "destructive")
 * - loadingLabel: text shown on the confirm button while awaiting onConfirm
 *   (defaults to `${confirmLabel}...`)
 * - onConfirm: async callback executed when the confirm button is clicked
 */
const ConfirmModal = ({
  open,
  onOpenChange,
  title = "Are you sure?",
  description = "",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  confirmVariant = "destructive",
  loadingLabel,
  onConfirm,
}) => {
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState("");

  React.useEffect(() => {
    if (open) {
      setError("");
      setLoading(false);
    }
  }, [open]);

  const handleConfirm = async () => {
    if (!onConfirm || loading) return;
    setLoading(true);
    setError("");
    try {
      await onConfirm();
      onOpenChange(false);
    } catch (err) {
      setError(err?.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        {error && <p className="text-sm text-red-500">{error}</p>}
        <DialogFooter className=" gap-4">
          <Button
            type="button"
            variant="outline"
            disabled={loading}
            onClick={() => onOpenChange(false)}
          >
            {cancelLabel}
          </Button>
          <Button
            type="button"
            variant={confirmVariant}
            disabled={loading}
            onClick={handleConfirm}
          >
            {loading ? loadingLabel || `${confirmLabel}...` : confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export { ConfirmModal };
export default ConfirmModal;
