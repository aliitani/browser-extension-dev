import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import "@/App.css";
import { Toast, ToastProvider } from "@/components/ui/toast";

const container = document.createElement("div");
container.id = "extension-toast-root";
document.body.appendChild(container);

function ContentToast() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <ToastProvider>
      {show && (
        <Toast className="fixed bottom-4 right-4 w-72">
          <div className="flex justify-between">
            <div>✅ Hello from Content Script!</div>
            <button onClick={() => setShow(false)}>✕</button>
          </div>
        </Toast>
      )}
    </ToastProvider>
  );
}

createRoot(container).render(<ContentToast />);
