import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import "dayjs/locale/az";

dayjs.extend(relativeTime);
dayjs.locale("az");

export function timeAgo(date) {
  if (!date) {
    return "";
  }

  return dayjs(date).fromNow();
}