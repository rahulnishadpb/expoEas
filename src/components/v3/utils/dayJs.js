import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";
import isSameOrBefore from "dayjs/plugin/isSameOrBefore";
// import relativeTime from "dayjs/plugin/relativeTime";

// Extend Day.js with plugins
dayjs.extend(customParseFormat);
dayjs.extend(isSameOrAfter);
dayjs.extend(isSameOrBefore);
// dayjs.extend(relativeTime);

// Add any custom formatting functions or methods here

export default dayjs;