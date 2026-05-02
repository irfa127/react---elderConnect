
import { useEffect } from "react";

export default function Modal({ isOpen, onClose, maxWidth = "600px", children }) {
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
    return () => { document.body.style.overflow = "auto"; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="modal" style={{ display: "flex" }} onClick={onClose}>
      <div
        className="modal-content animate-slide"
        style={{ maxWidth, padding: "30px" }}
        onClick={(e) => e.stopPropagation()}
      >
        <i
          className="fas fa-times"
          style={{ position: "absolute", right: 25, top: 25, cursor: "pointer", color: "#64748b" }}
          onClick={onClose}
        />
        {children}
      </div>
    </div>
  );
}
