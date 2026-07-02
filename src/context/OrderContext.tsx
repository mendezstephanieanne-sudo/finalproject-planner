import {
  createContext,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { addons } from "../data/addons";
import { meals } from "../data/meals";
import { rooms } from "../data/rooms";

export type OrderCategory = "venue" | "addon" | "meal";

export interface OrderLine {
  category: OrderCategory;
  id: number;
  name: string;
  unitPrice: number;
  quantity: number;
  total: number;
  image: string;
}

interface OrderContextValue {
  roomQuantities: Record<number, number>;
  addonQuantities: Record<number, number>;
  mealSelections: Record<number, boolean>;
  mealAttendees: number;
  incrementRoom: (id: number) => void;
  decrementRoom: (id: number) => void;
  incrementAddon: (id: number) => void;
  decrementAddon: (id: number) => void;
  toggleMeal: (id: number) => void;
  setMealAttendees: (value: number) => void;
  orderLines: OrderLine[];
  venueTotal: number;
  addonTotal: number;
  mealTotal: number;
  grandTotal: number;
}

const OrderContext = createContext<OrderContextValue | undefined>(undefined);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [roomQuantities, setRoomQuantities] = useState<Record<number, number>>({});
  const [addonQuantities, setAddonQuantities] = useState<Record<number, number>>({});
  const [mealSelections, setMealSelections] = useState<Record<number, boolean>>({});
  const [mealAttendees, setMealAttendees] = useState(1);

  const incrementRoom = (id: number) => {
    setRoomQuantities((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  };

  const decrementRoom = (id: number) => {
    setRoomQuantities((prev) => {
      const next = { ...prev };
      const current = (next[id] ?? 0) - 1;

      if (current <= 0) {
        delete next[id];
      } else {
        next[id] = current;
      }

      return next;
    });
  };

  const incrementAddon = (id: number) => {
    setAddonQuantities((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  };

  const decrementAddon = (id: number) => {
    setAddonQuantities((prev) => {
      const next = { ...prev };
      const current = (next[id] ?? 0) - 1;

      if (current <= 0) {
        delete next[id];
      } else {
        next[id] = current;
      }

      return next;
    });
  };

  const toggleMeal = (id: number) => {
    setMealSelections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const venueItems = useMemo<OrderLine[]>(() => {
    return rooms
      .filter((room) => (roomQuantities[room.id] ?? 0) > 0)
      .map((room) => ({
        category: "venue",
        id: room.id,
        name: room.name,
        unitPrice: room.price,
        quantity: roomQuantities[room.id] ?? 0,
        total: room.price * (roomQuantities[room.id] ?? 0),
        image: room.image,
      }));
  }, [roomQuantities]);

  const addonItems = useMemo<OrderLine[]>(() => {
    return addons
      .filter((addon) => (addonQuantities[addon.id] ?? 0) > 0)
      .map((addon) => ({
        category: "addon",
        id: addon.id,
        name: addon.name,
        unitPrice: addon.price,
        quantity: addonQuantities[addon.id] ?? 0,
        total: addon.price * (addonQuantities[addon.id] ?? 0),
        image: addon.image,
      }));
  }, [addonQuantities]);

  const mealItems = useMemo<OrderLine[]>(() => {
    return meals
      .filter((meal) => mealSelections[meal.id])
      .map((meal) => ({
        category: "meal",
        id: meal.id,
        name: meal.name,
        unitPrice: meal.price,
        quantity: mealAttendees,
        total: meal.price * mealAttendees,
        image: meal.image,
      }));
  }, [mealAttendees, mealSelections]);

  const orderLines = useMemo<OrderLine[]>(() => {
    return [...venueItems, ...addonItems, ...mealItems];
  }, [addonItems, mealItems, venueItems]);

  const venueTotal = useMemo(
    () => venueItems.reduce((sum, item) => sum + item.total, 0),
    [venueItems],
  );

  const addonTotal = useMemo(
    () => addonItems.reduce((sum, item) => sum + item.total, 0),
    [addonItems],
  );

  const mealTotal = useMemo(
    () => mealItems.reduce((sum, item) => sum + item.total, 0),
    [mealItems],
  );

  const grandTotal = venueTotal + addonTotal + mealTotal;

  const value = useMemo<OrderContextValue>(
    () => ({
      roomQuantities,
      addonQuantities,
      mealSelections,
      mealAttendees,
      incrementRoom,
      decrementRoom,
      incrementAddon,
      decrementAddon,
      toggleMeal,
      setMealAttendees: (value: number) => {
        const normalized = Number.isFinite(value) ? Math.max(1, Math.floor(value)) : 1;
        setMealAttendees(normalized);
      },
      orderLines,
      venueTotal,
      addonTotal,
      mealTotal,
      grandTotal,
    }),
    [addonQuantities, addonTotal, grandTotal, mealAttendees, mealSelections, mealTotal, orderLines, roomQuantities, venueTotal],
  );

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrder() {
  const context = useContext(OrderContext);

  if (!context) {
    throw new Error("useOrder must be used within an OrderProvider");
  }

  return context;
}
