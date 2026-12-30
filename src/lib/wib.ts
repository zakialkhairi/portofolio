const WIB_OFFSET_MINUTES = 7 * 60;

/** HH:mm in UTC+7. */
export function formatWib(epochSeconds: number): string {
  return new Date((epochSeconds + WIB_OFFSET_MINUTES * 60) * 1000).toISOString().slice(11, 16);
}

/** Takes the value of `Date#getTimezoneOffset()`: minutes from local time to UTC, negative east of UTC. */
export function describeWibOffset(timezoneOffset: number): string {
  const difference = WIB_OFFSET_MINUTES + timezoneOffset;
  if (difference === 0) return "same time as you";

  const hours = Math.floor(Math.abs(difference) / 60);
  const minutes = Math.abs(difference) % 60;
  const amount = [hours && `${hours}h`, minutes && `${minutes}m`].filter(Boolean).join(" ");
  return `${amount} ${difference > 0 ? "ahead of" : "behind"} you`;
}
