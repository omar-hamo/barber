"use client";

import { useEffect, useState } from "react";

export type ShopStatus = {
  isOpen: boolean;
  label: string;
  detail: string;
};

export function useShopStatus(): ShopStatus | null {
  const [status, setStatus] = useState<ShopStatus | null>(null);

  useEffect(() => {
    const compute = () => {
      const parts = new Intl.DateTimeFormat("nl-NL", {
        timeZone: "Europe/Amsterdam",
        weekday: "long",
        hour: "numeric",
        minute: "numeric",
        hour12: false,
      }).formatToParts(new Date());

      const day =
        parts.find((p) => p.type === "weekday")?.value?.toLowerCase() ?? "";
      const hour = parseInt(
        parts.find((p) => p.type === "hour")?.value ?? "0",
        10
      );
      const minute = parseInt(
        parts.find((p) => p.type === "minute")?.value ?? "0",
        10
      );
      const total = hour * 60 + minute;

      const isSunday = day === "zondag";
      const isSaturday = day === "zaterdag";
      const closeMinutes = isSaturday ? 18 * 60 : 20 * 60;
      const isWorking = !isSunday && total >= 9 * 60 && total < closeMinutes;

      if (isSunday) {
        setStatus({
          isOpen: false,
          label: "Closed Today",
          detail: "Opens Monday at 09:00",
        });
      } else if (isWorking) {
        const closeLabel = isSaturday ? "18:00" : "20:00";
        setStatus({
          isOpen: true,
          label: "Open Now",
          detail: `Closes at ${closeLabel}`,
        });
      } else if (total < 9 * 60) {
        setStatus({
          isOpen: false,
          label: "Not Yet Open",
          detail: "Opens at 09:00",
        });
      } else {
        setStatus({
          isOpen: false,
          label: "Closed",
          detail: "Opens tomorrow at 09:00",
        });
      }
    };

    compute();
    const id = setInterval(compute, 60_000);
    return () => clearInterval(id);
  }, []);

  return status;
}
