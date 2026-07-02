import { useState } from "react";
import { addons } from "../../data/addons";
import type { Addon } from "../../data/addons";
import AddonCard from "./AddonCard";

interface Props {
  onChange: (addons: Addon[]) => void;
}

export default function AddonList({ onChange }: Props) {
  const [selectedAddons, setSelectedAddons] = useState<Addon[]>([]);

  const toggleAddon = (addon: Addon) => {
    let updated: Addon[];

    const exists = selectedAddons.find((a) => a.id === addon.id);

    if (exists) {
      updated = selectedAddons.filter((a) => a.id !== addon.id);
    } else {
      updated = [...selectedAddons, addon];
    }

    setSelectedAddons(updated);
    onChange(updated);
  };

  return (
    <div>
      <h2>Addons</h2>
      <div style={{ display: "flex", gap: 10 }}>
        {addons.map((addon) => (
          <AddonCard
            key={addon.id}
            addon={addon}
            selected={selectedAddons.some((a) => a.id === addon.id)}
            onToggle={toggleAddon}
          />
        ))}
      </div>
    </div>
  );
}