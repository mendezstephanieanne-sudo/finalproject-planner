import { useState } from "react";
import Navbar from "../components/Navbar";

import AddonList from "../components/addons/AddonList";
import type { Addon } from "../data/addons";

export default function AddonsPage() {
const [addons, setAddons] = useState<Addon[]>([]);


    return(
        <div style={{ padding: 20 }}>
            <Navbar></Navbar>


             {/* ADDONS */}
            <AddonList onChange={setAddons} />

            <p>
          <b>Addons:</b>{" "}
          {addons.length > 0
            ? addons.map((a) => a.name).join(", ")
            : "None"}
        </p>
        </div>
    )
}