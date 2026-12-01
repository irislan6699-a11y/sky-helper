// Builds a calendar file (.ics) with a daily reminder for each grandma dinner (挂饭) time.
// Times are fixed in Beijing time; the phone's calendar converts them to local time.
const DINNER_HOURS_BEIJING = [8, 12, 16, 18, 20, 22];

function beijingDateStamp(date) {
  const beijing = new Date(date.getTime() + 8 * 60 * 60 * 1000);
  const year = beijing.getUTCFullYear();
  const month = String(beijing.getUTCMonth() + 1).padStart(2, "0");
  const day = String(beijing.getUTCDate()).padStart(2, "0");
  return `${year}${month}${day}`;
}

function buildDinnerCalendar(now) {
  const startDate = beijingDateStamp(now);
  const createdAt = now.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Sky Helper//Dinner Reminders//ZH",
    "CALSCALE:GREGORIAN",
    "BEGIN:VTIMEZONE",
    "TZID:Asia/Shanghai",
    "BEGIN:STANDARD",
    "DTSTART:19700101T000000",
    "TZOFFSETFROM:+0800",
    "TZOFFSETTO:+0800",
    "TZNAME:CST",
    "END:STANDARD",
    "END:VTIMEZONE",
  ];

  for (const hour of DINNER_HOURS_BEIJING) {
    const time = `${String(hour).padStart(2, "0")}0000`;
    lines.push(
      "BEGIN:VEVENT",
      `UID:sky-dinner-${hour}@sky-helper`,
      `DTSTAMP:${createdAt}`,
      `DTSTART;TZID=Asia/Shanghai:${startDate}T${time}`,
      "DURATION:PT15M",
      "RRULE:FREQ=DAILY",
      "SUMMARY:光遇挂饭",
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      "DESCRIPTION:光遇挂饭时间到了",
      "TRIGGER:PT0S",
      "END:VALARM",
      "END:VEVENT",
    );
  }

  lines.push("END:VCALENDAR");
  return lines.join("\r\n") + "\r\n";
}

// Lets the tests load this file in Node; in the browser it is a plain script.
if (typeof module !== "undefined") {
  module.exports = { buildDinnerCalendar };
}
