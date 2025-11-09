import React from "react";
import { Button } from "@/components/ui/button";

export default function App() {
  return (
    <div className="p-4 space-y-4">
      <h1 className="text-xl font-bold">Browser Extension Dev Boilerplate</h1>
      <Button onClick={() => alert("Button clicked!")}>Click Me</Button>
    </div>
  );
}
