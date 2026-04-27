"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/contexts/LocaleContext";

export type ShopStatus = {
  isOpen: boolean;
  label: string;
  detail: string;
};

export function useShopStatus(): ShopStatus | null {
  const [status, setStatus] = useState<ShopStatus | null>(null);
  const { t } = useLocale();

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
        10,
      );
      const minute = parseInt(
        parts.find((p) => p.type === "minute")?.value ?? "0",
        10,
      );
      const total = hour * 60 + minute;

      const isSunday = day === "zondag";
      const isSaturday = day === "zaterdag";
      const closeMinutes = isSaturday ? 18 * 60 : 20 * 60;
      const isWorking = !isSunday && total >= 9 * 60 && total < closeMinutes;

      if (isSunday) {
        setStatus({
          isOpen: false,
          label: t("shopStatus.closedToday"),
          detail: t("shopStatus.opensMonday"),
        });
      } else if (isWorking) {
        setStatus({
          isOpen: true,
          label: t("shopStatus.openNow"),
          detail: t(isSaturday ? "shopStatus.closesAt18" : "shopStatus.closesAt20"),
        });
      } else if (total < 9 * 60) {
        setStatus({
          isOpen: false,
          label: t("shopStatus.notYetOpen"),
          detail: t("shopStatus.opensAt09"),
        });
      } else {
        setStatus({
          isOpen: false,
          label: t("shopStatus.closed"),
          detail: t("shopStatus.opensTomorrow"),
        });
      }
    };

    compute();
    const id = setInterval(compute, 60_000);
    return () => clearInterval(id);
  }, [t]);

  return status;
}
