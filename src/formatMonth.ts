const monthFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export const formatMonth = (date: string) =>
  monthFormat.format(new Date(`${date}-01T00:00:00Z`));
