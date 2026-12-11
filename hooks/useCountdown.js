"use client";

import { useEffect, useState } from "react";

// Adds a zero in front of small numbers so they always have two digits.
function twoDigits(number) {
  if (number < 10) {
    return "0" + number;
  }
  return "" + number;
}

// Counts down to the last second of the current month.
// Returns { days, hours, minutes, seconds } as two-digit strings,
// or "--" for each until the first tick (avoids a server/client mismatch).
export default function useCountdown() {
  const [countdown, setCountdown] = useState(null);

  useEffect(function () {
    function updateCountdown() {
      const now = new Date();
      const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

      let millisecondsLeft = endOfMonth.getTime() - Date.now();
      if (millisecondsLeft < 0) {
        millisecondsLeft = 0;
      }

      const totalSeconds = Math.floor(millisecondsLeft / 1000);
      setCountdown({
        days: twoDigits(Math.floor(totalSeconds / 86400)),
        hours: twoDigits(Math.floor((totalSeconds % 86400) / 3600)),
        minutes: twoDigits(Math.floor((totalSeconds % 3600) / 60)),
        seconds: twoDigits(totalSeconds % 60),
      });
    }

    updateCountdown();
    const timerId = setInterval(updateCountdown, 1000);

    return function () {
      clearInterval(timerId);
    };
  }, []);

  if (!countdown) {
    return { days: "--", hours: "--", minutes: "--", seconds: "--" };
  }
  return countdown;
}
