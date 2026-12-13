import moment from "moment";

export function formatDate(date: string | Date | undefined | null) {
  const current = moment(date);
  const diffDay = moment().diff(current, "days");

  if (diffDay == 0) {
    return `Today, ${current.format("HH:mm")}`;
  } else if (diffDay == 1) {
    return "Yesterday";
  } else if (diffDay <= 7) {
    return `${diffDay} days ago`;
  } else {
    return current.format("DD MMMM YYYY");
  }
}

export function formatBytes(bytes: number, decimals = 2): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 Bytes";

  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB", "PB"];

  const i = Math.floor(Math.log(bytes) / Math.log(k));
  const value = parseFloat((bytes / Math.pow(k, i)).toFixed(dm));

  return `${value} ${sizes[i]}`;
}
