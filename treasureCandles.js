// Works out which realm has today's treasure candles (大蜡烛) on the NetEase server,
// which starts each day at midnight Beijing time (UTC+8, no daylight saving).
const TREASURE_CANDLE_REALMS = ["云野", "雨林", "霞谷", "暮土", "禁阁"];

// A day Iris saw in the game: Tuesday 2026-10-27 (Beijing) was 云野.
const KNOWN_DAY_UTC = Date.UTC(2026, 9, 27);
const KNOWN_REALM_INDEX = 0;

const BEIJING_OFFSET_MS = 8 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

function beijingDayNumber(date) {
  return Math.floor((date.getTime() + BEIJING_OFFSET_MS) / DAY_MS);
}

function treasureCandleRealm(date) {
  const daysSinceKnown = beijingDayNumber(date) - KNOWN_DAY_UTC / DAY_MS;
  const realmCount = TREASURE_CANDLE_REALMS.length;
  const index = (((KNOWN_REALM_INDEX + daysSinceKnown) % realmCount) + realmCount) % realmCount;
  return TREASURE_CANDLE_REALMS[index];
}

// The next `count` days after today, in order. With a realm given, only the days that
// realm has the candles, looking at most 60 days ahead.
function upcomingTreasureDays(now, count, realm) {
  const days = [];
  for (let offset = 1; offset <= 60 && days.length < count; offset++) {
    const date = new Date(now.getTime() + offset * DAY_MS);
    const dayRealm = treasureCandleRealm(date);
    if (!realm || dayRealm === realm) {
      days.push({ date, realm: dayRealm });
    }
  }
  return days;
}

// Lets the tests load this file in Node; in the browser it is a plain script.
if (typeof module !== "undefined") {
  module.exports = { treasureCandleRealm, upcomingTreasureDays, TREASURE_CANDLE_REALMS };
}
