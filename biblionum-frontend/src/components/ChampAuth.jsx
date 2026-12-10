import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";

export default function ChampAuth({ icone: Icone, type = "text", ...props }) {
  const [visible, setVisible] = useState(false);
  const estMotDePasse = type === "password";

  return (
    <label className="group input input-bordered rounded-2xl flex items-center gap-3 h-12 bg-base-100/70 transition-all focus-within:ring-4 focus-within:ring-primary/10">
      <Icone size={17} className="text-base-content/30 transition-colors group-focus-within:text-primary" />
      <input type={estMotDePasse && visible ? "text" : type} className="grow" {...props} />
      {estMotDePasse && (
        <button
          type="button"
          tabIndex={-1}
          onClick={() => setVisible((v) => !v)}
          className="text-base-content/30 hover:text-base-content/60 transition-colors"
        >
          {visible ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      )}
    </label>
  );
}