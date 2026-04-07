import { useEffect } from "react";
import { Backdrop, ModalContent } from "./ModalStyle";

export const ModalFn = ({ children, onClose }) => {
  useEffect(() => {
    window.addEventListener("keydown", (ev) => {
      if (ev.code === "Escape") {
        onClose();
      }
    });
    return () => {
      window.removeEventListener("keydown", (ev) => {
        if (ev.code === "Escape") {
          onClose();
        }
      });
    };
  }, [onClose]);

  const handleBackdropClick = (ev) => {
    if (ev.target === ev.currentTarget) {
      onClose();
    }
  };

  return (
    <>
      <Backdrop onClick={handleBackdropClick}>
        <ModalContent>{children}</ModalContent>
      </Backdrop>
    </>
  );
};
