import { c as createLucideIcon, aa as useActor, a9 as useQuery, I as useQueryClient, Q as ue, ab as createActor, u as useTranslation, z as useIsAdmin, y as useCurrentUser, r as reactExports, j as jsxRuntimeExports, J as Dialog, K as DialogContent, L as DialogHeader, M as DialogTitle, a5 as Input, b as cn, O as DialogFooter, B as Button, ac as ChevronLeft, ad as ChevronRight, G as Badge } from "./index-BClJqh9G.js";
import { u as useMutation } from "./index-CQct6_0e.js";
import { u as useListDepartments } from "./department-api-DC7vSDUC.js";
import { u as useEmployees } from "./employee-api-CixhsZeK.js";
import { L as Label } from "./label-CXuKE4Hm.js";
import { S as Select, a as SelectTrigger, b as SelectValue, c as SelectContent, d as SelectItem } from "./select-CM-6Zl2I.js";
import { T as Textarea } from "./textarea-ByQpocpO.js";
import { t as toDate, c as constructFrom, d as getDefaultOptions, g as getTimezoneOffsetInMilliseconds, f as millisecondsInDay, h as millisecondsInWeek, a as enUS, i as millisecondsInHour, j as millisecondsInMinute, e as endOfMonth } from "./en-US-DyBINjYk.js";
import { I as Info } from "./info-Whxmgp4U.js";
import { T as TriangleAlert } from "./triangle-alert-tcW1orLN.js";
import { L as LoadingSkeleton } from "./LoadingSkeleton-C1_NNYt6.js";
import { T as TrendingDown } from "./trending-down-EntFJ02M.js";
import { E as EmptyState, C as CirclePlus, T as Tabs, a as TabsList, b as TabsTrigger, c as TabsContent } from "./tabs-Bv-O7TGZ.js";
import { F as Funnel } from "./funnel-BxzBNB6n.js";
import { C as Calendar } from "./calendar-DcNWfnpo.js";
import { C as CircleCheck } from "./circle-check-DVMKwC_s.js";
import { C as CircleX } from "./circle-x-BkMYlUBB.js";
import { S as Switch } from "./switch-BG0lA3YD.js";
import { C as CalendarDays } from "./calendar-days-DoqB4r0l.js";
import { S as Settings2 } from "./settings-2-D41leKA5.js";
import "./circle-alert-baOm4jbc.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["rect", { width: "8", height: "4", x: "8", y: "2", rx: "1", ry: "1", key: "tgr4d6" }],
  [
    "path",
    {
      d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",
      key: "116196"
    }
  ],
  ["path", { d: "M12 11h4", key: "1jrz19" }],
  ["path", { d: "M12 16h4", key: "n85exb" }],
  ["path", { d: "M8 11h.01", key: "1dfujw" }],
  ["path", { d: "M8 16h.01", key: "18s6g9" }]
];
const ClipboardList = createLucideIcon("clipboard-list", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M11 12H3", key: "51ecnj" }],
  ["path", { d: "M16 6H3", key: "1wxfjs" }],
  ["path", { d: "M16 18H3", key: "12xzn7" }],
  ["path", { d: "m19 10-4 4", key: "1tz659" }],
  ["path", { d: "m15 10 4 4", key: "1n7nei" }]
];
const ListX = createLucideIcon("list-x", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1",
      key: "18etb6"
    }
  ],
  ["path", { d: "M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4", key: "xoc0q4" }]
];
const Wallet = createLucideIcon("wallet", __iconNode);
function addMonths(date, amount) {
  const _date = toDate(date);
  if (isNaN(amount)) return constructFrom(date, NaN);
  if (!amount) {
    return _date;
  }
  const dayOfMonth = _date.getDate();
  const endOfDesiredMonth = constructFrom(date, _date.getTime());
  endOfDesiredMonth.setMonth(_date.getMonth() + amount + 1, 0);
  const daysInMonth = endOfDesiredMonth.getDate();
  if (dayOfMonth >= daysInMonth) {
    return endOfDesiredMonth;
  } else {
    _date.setFullYear(
      endOfDesiredMonth.getFullYear(),
      endOfDesiredMonth.getMonth(),
      dayOfMonth
    );
    return _date;
  }
}
function startOfWeek(date, options) {
  var _a, _b, _c, _d;
  const defaultOptions = getDefaultOptions();
  const weekStartsOn = (options == null ? void 0 : options.weekStartsOn) ?? ((_b = (_a = options == null ? void 0 : options.locale) == null ? void 0 : _a.options) == null ? void 0 : _b.weekStartsOn) ?? defaultOptions.weekStartsOn ?? ((_d = (_c = defaultOptions.locale) == null ? void 0 : _c.options) == null ? void 0 : _d.weekStartsOn) ?? 0;
  const _date = toDate(date);
  const day = _date.getDay();
  const diff = (day < weekStartsOn ? 7 : 0) + day - weekStartsOn;
  _date.setDate(_date.getDate() - diff);
  _date.setHours(0, 0, 0, 0);
  return _date;
}
function startOfISOWeek(date) {
  return startOfWeek(date, { weekStartsOn: 1 });
}
function getISOWeekYear(date) {
  const _date = toDate(date);
  const year = _date.getFullYear();
  const fourthOfJanuaryOfNextYear = constructFrom(date, 0);
  fourthOfJanuaryOfNextYear.setFullYear(year + 1, 0, 4);
  fourthOfJanuaryOfNextYear.setHours(0, 0, 0, 0);
  const startOfNextYear = startOfISOWeek(fourthOfJanuaryOfNextYear);
  const fourthOfJanuaryOfThisYear = constructFrom(date, 0);
  fourthOfJanuaryOfThisYear.setFullYear(year, 0, 4);
  fourthOfJanuaryOfThisYear.setHours(0, 0, 0, 0);
  const startOfThisYear = startOfISOWeek(fourthOfJanuaryOfThisYear);
  if (_date.getTime() >= startOfNextYear.getTime()) {
    return year + 1;
  } else if (_date.getTime() >= startOfThisYear.getTime()) {
    return year;
  } else {
    return year - 1;
  }
}
function startOfDay(date) {
  const _date = toDate(date);
  _date.setHours(0, 0, 0, 0);
  return _date;
}
function differenceInCalendarDays(dateLeft, dateRight) {
  const startOfDayLeft = startOfDay(dateLeft);
  const startOfDayRight = startOfDay(dateRight);
  const timestampLeft = +startOfDayLeft - getTimezoneOffsetInMilliseconds(startOfDayLeft);
  const timestampRight = +startOfDayRight - getTimezoneOffsetInMilliseconds(startOfDayRight);
  return Math.round((timestampLeft - timestampRight) / millisecondsInDay);
}
function startOfISOWeekYear(date) {
  const year = getISOWeekYear(date);
  const fourthOfJanuary = constructFrom(date, 0);
  fourthOfJanuary.setFullYear(year, 0, 4);
  fourthOfJanuary.setHours(0, 0, 0, 0);
  return startOfISOWeek(fourthOfJanuary);
}
function isSameDay(dateLeft, dateRight) {
  const dateLeftStartOfDay = startOfDay(dateLeft);
  const dateRightStartOfDay = startOfDay(dateRight);
  return +dateLeftStartOfDay === +dateRightStartOfDay;
}
function isDate(value) {
  return value instanceof Date || typeof value === "object" && Object.prototype.toString.call(value) === "[object Date]";
}
function isValid(date) {
  if (!isDate(date) && typeof date !== "number") {
    return false;
  }
  const _date = toDate(date);
  return !isNaN(Number(_date));
}
function eachDayOfInterval(interval, options) {
  const startDate = toDate(interval.start);
  const endDate = toDate(interval.end);
  let reversed = +startDate > +endDate;
  const endTime = reversed ? +startDate : +endDate;
  const currentDate = reversed ? endDate : startDate;
  currentDate.setHours(0, 0, 0, 0);
  let step = 1;
  const dates = [];
  while (+currentDate <= endTime) {
    dates.push(toDate(currentDate));
    currentDate.setDate(currentDate.getDate() + step);
    currentDate.setHours(0, 0, 0, 0);
  }
  return reversed ? dates.reverse() : dates;
}
function startOfMonth(date) {
  const _date = toDate(date);
  _date.setDate(1);
  _date.setHours(0, 0, 0, 0);
  return _date;
}
function startOfYear(date) {
  const cleanDate = toDate(date);
  const _date = constructFrom(date, 0);
  _date.setFullYear(cleanDate.getFullYear(), 0, 1);
  _date.setHours(0, 0, 0, 0);
  return _date;
}
function endOfWeek(date, options) {
  var _a, _b;
  const defaultOptions = getDefaultOptions();
  const weekStartsOn = defaultOptions.weekStartsOn ?? ((_b = (_a = defaultOptions.locale) == null ? void 0 : _a.options) == null ? void 0 : _b.weekStartsOn) ?? 0;
  const _date = toDate(date);
  const day = _date.getDay();
  const diff = (day < weekStartsOn ? -7 : 0) + 6 - (day - weekStartsOn);
  _date.setDate(_date.getDate() + diff);
  _date.setHours(23, 59, 59, 999);
  return _date;
}
function getDayOfYear(date) {
  const _date = toDate(date);
  const diff = differenceInCalendarDays(_date, startOfYear(_date));
  const dayOfYear = diff + 1;
  return dayOfYear;
}
function getISOWeek(date) {
  const _date = toDate(date);
  const diff = +startOfISOWeek(_date) - +startOfISOWeekYear(_date);
  return Math.round(diff / millisecondsInWeek) + 1;
}
function getWeekYear(date, options) {
  var _a, _b, _c, _d;
  const _date = toDate(date);
  const year = _date.getFullYear();
  const defaultOptions = getDefaultOptions();
  const firstWeekContainsDate = (options == null ? void 0 : options.firstWeekContainsDate) ?? ((_b = (_a = options == null ? void 0 : options.locale) == null ? void 0 : _a.options) == null ? void 0 : _b.firstWeekContainsDate) ?? defaultOptions.firstWeekContainsDate ?? ((_d = (_c = defaultOptions.locale) == null ? void 0 : _c.options) == null ? void 0 : _d.firstWeekContainsDate) ?? 1;
  const firstWeekOfNextYear = constructFrom(date, 0);
  firstWeekOfNextYear.setFullYear(year + 1, 0, firstWeekContainsDate);
  firstWeekOfNextYear.setHours(0, 0, 0, 0);
  const startOfNextYear = startOfWeek(firstWeekOfNextYear, options);
  const firstWeekOfThisYear = constructFrom(date, 0);
  firstWeekOfThisYear.setFullYear(year, 0, firstWeekContainsDate);
  firstWeekOfThisYear.setHours(0, 0, 0, 0);
  const startOfThisYear = startOfWeek(firstWeekOfThisYear, options);
  if (_date.getTime() >= startOfNextYear.getTime()) {
    return year + 1;
  } else if (_date.getTime() >= startOfThisYear.getTime()) {
    return year;
  } else {
    return year - 1;
  }
}
function startOfWeekYear(date, options) {
  var _a, _b, _c, _d;
  const defaultOptions = getDefaultOptions();
  const firstWeekContainsDate = (options == null ? void 0 : options.firstWeekContainsDate) ?? ((_b = (_a = options == null ? void 0 : options.locale) == null ? void 0 : _a.options) == null ? void 0 : _b.firstWeekContainsDate) ?? defaultOptions.firstWeekContainsDate ?? ((_d = (_c = defaultOptions.locale) == null ? void 0 : _c.options) == null ? void 0 : _d.firstWeekContainsDate) ?? 1;
  const year = getWeekYear(date, options);
  const firstWeek = constructFrom(date, 0);
  firstWeek.setFullYear(year, 0, firstWeekContainsDate);
  firstWeek.setHours(0, 0, 0, 0);
  const _date = startOfWeek(firstWeek, options);
  return _date;
}
function getWeek(date, options) {
  const _date = toDate(date);
  const diff = +startOfWeek(_date, options) - +startOfWeekYear(_date, options);
  return Math.round(diff / millisecondsInWeek) + 1;
}
function addLeadingZeros(number, targetLength) {
  const sign = number < 0 ? "-" : "";
  const output = Math.abs(number).toString().padStart(targetLength, "0");
  return sign + output;
}
const lightFormatters = {
  // Year
  y(date, token) {
    const signedYear = date.getFullYear();
    const year = signedYear > 0 ? signedYear : 1 - signedYear;
    return addLeadingZeros(token === "yy" ? year % 100 : year, token.length);
  },
  // Month
  M(date, token) {
    const month = date.getMonth();
    return token === "M" ? String(month + 1) : addLeadingZeros(month + 1, 2);
  },
  // Day of the month
  d(date, token) {
    return addLeadingZeros(date.getDate(), token.length);
  },
  // AM or PM
  a(date, token) {
    const dayPeriodEnumValue = date.getHours() / 12 >= 1 ? "pm" : "am";
    switch (token) {
      case "a":
      case "aa":
        return dayPeriodEnumValue.toUpperCase();
      case "aaa":
        return dayPeriodEnumValue;
      case "aaaaa":
        return dayPeriodEnumValue[0];
      case "aaaa":
      default:
        return dayPeriodEnumValue === "am" ? "a.m." : "p.m.";
    }
  },
  // Hour [1-12]
  h(date, token) {
    return addLeadingZeros(date.getHours() % 12 || 12, token.length);
  },
  // Hour [0-23]
  H(date, token) {
    return addLeadingZeros(date.getHours(), token.length);
  },
  // Minute
  m(date, token) {
    return addLeadingZeros(date.getMinutes(), token.length);
  },
  // Second
  s(date, token) {
    return addLeadingZeros(date.getSeconds(), token.length);
  },
  // Fraction of second
  S(date, token) {
    const numberOfDigits = token.length;
    const milliseconds = date.getMilliseconds();
    const fractionalSeconds = Math.trunc(
      milliseconds * Math.pow(10, numberOfDigits - 3)
    );
    return addLeadingZeros(fractionalSeconds, token.length);
  }
};
const dayPeriodEnum = {
  midnight: "midnight",
  noon: "noon",
  morning: "morning",
  afternoon: "afternoon",
  evening: "evening",
  night: "night"
};
const formatters = {
  // Era
  G: function(date, token, localize) {
    const era = date.getFullYear() > 0 ? 1 : 0;
    switch (token) {
      case "G":
      case "GG":
      case "GGG":
        return localize.era(era, { width: "abbreviated" });
      case "GGGGG":
        return localize.era(era, { width: "narrow" });
      case "GGGG":
      default:
        return localize.era(era, { width: "wide" });
    }
  },
  // Year
  y: function(date, token, localize) {
    if (token === "yo") {
      const signedYear = date.getFullYear();
      const year = signedYear > 0 ? signedYear : 1 - signedYear;
      return localize.ordinalNumber(year, { unit: "year" });
    }
    return lightFormatters.y(date, token);
  },
  // Local week-numbering year
  Y: function(date, token, localize, options) {
    const signedWeekYear = getWeekYear(date, options);
    const weekYear = signedWeekYear > 0 ? signedWeekYear : 1 - signedWeekYear;
    if (token === "YY") {
      const twoDigitYear = weekYear % 100;
      return addLeadingZeros(twoDigitYear, 2);
    }
    if (token === "Yo") {
      return localize.ordinalNumber(weekYear, { unit: "year" });
    }
    return addLeadingZeros(weekYear, token.length);
  },
  // ISO week-numbering year
  R: function(date, token) {
    const isoWeekYear = getISOWeekYear(date);
    return addLeadingZeros(isoWeekYear, token.length);
  },
  // Extended year. This is a single number designating the year of this calendar system.
  // The main difference between `y` and `u` localizers are B.C. years:
  // | Year | `y` | `u` |
  // |------|-----|-----|
  // | AC 1 |   1 |   1 |
  // | BC 1 |   1 |   0 |
  // | BC 2 |   2 |  -1 |
  // Also `yy` always returns the last two digits of a year,
  // while `uu` pads single digit years to 2 characters and returns other years unchanged.
  u: function(date, token) {
    const year = date.getFullYear();
    return addLeadingZeros(year, token.length);
  },
  // Quarter
  Q: function(date, token, localize) {
    const quarter = Math.ceil((date.getMonth() + 1) / 3);
    switch (token) {
      case "Q":
        return String(quarter);
      case "QQ":
        return addLeadingZeros(quarter, 2);
      case "Qo":
        return localize.ordinalNumber(quarter, { unit: "quarter" });
      case "QQQ":
        return localize.quarter(quarter, {
          width: "abbreviated",
          context: "formatting"
        });
      case "QQQQQ":
        return localize.quarter(quarter, {
          width: "narrow",
          context: "formatting"
        });
      case "QQQQ":
      default:
        return localize.quarter(quarter, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Stand-alone quarter
  q: function(date, token, localize) {
    const quarter = Math.ceil((date.getMonth() + 1) / 3);
    switch (token) {
      case "q":
        return String(quarter);
      case "qq":
        return addLeadingZeros(quarter, 2);
      case "qo":
        return localize.ordinalNumber(quarter, { unit: "quarter" });
      case "qqq":
        return localize.quarter(quarter, {
          width: "abbreviated",
          context: "standalone"
        });
      case "qqqqq":
        return localize.quarter(quarter, {
          width: "narrow",
          context: "standalone"
        });
      case "qqqq":
      default:
        return localize.quarter(quarter, {
          width: "wide",
          context: "standalone"
        });
    }
  },
  // Month
  M: function(date, token, localize) {
    const month = date.getMonth();
    switch (token) {
      case "M":
      case "MM":
        return lightFormatters.M(date, token);
      case "Mo":
        return localize.ordinalNumber(month + 1, { unit: "month" });
      case "MMM":
        return localize.month(month, {
          width: "abbreviated",
          context: "formatting"
        });
      case "MMMMM":
        return localize.month(month, {
          width: "narrow",
          context: "formatting"
        });
      case "MMMM":
      default:
        return localize.month(month, { width: "wide", context: "formatting" });
    }
  },
  // Stand-alone month
  L: function(date, token, localize) {
    const month = date.getMonth();
    switch (token) {
      case "L":
        return String(month + 1);
      case "LL":
        return addLeadingZeros(month + 1, 2);
      case "Lo":
        return localize.ordinalNumber(month + 1, { unit: "month" });
      case "LLL":
        return localize.month(month, {
          width: "abbreviated",
          context: "standalone"
        });
      case "LLLLL":
        return localize.month(month, {
          width: "narrow",
          context: "standalone"
        });
      case "LLLL":
      default:
        return localize.month(month, { width: "wide", context: "standalone" });
    }
  },
  // Local week of year
  w: function(date, token, localize, options) {
    const week = getWeek(date, options);
    if (token === "wo") {
      return localize.ordinalNumber(week, { unit: "week" });
    }
    return addLeadingZeros(week, token.length);
  },
  // ISO week of year
  I: function(date, token, localize) {
    const isoWeek = getISOWeek(date);
    if (token === "Io") {
      return localize.ordinalNumber(isoWeek, { unit: "week" });
    }
    return addLeadingZeros(isoWeek, token.length);
  },
  // Day of the month
  d: function(date, token, localize) {
    if (token === "do") {
      return localize.ordinalNumber(date.getDate(), { unit: "date" });
    }
    return lightFormatters.d(date, token);
  },
  // Day of year
  D: function(date, token, localize) {
    const dayOfYear = getDayOfYear(date);
    if (token === "Do") {
      return localize.ordinalNumber(dayOfYear, { unit: "dayOfYear" });
    }
    return addLeadingZeros(dayOfYear, token.length);
  },
  // Day of week
  E: function(date, token, localize) {
    const dayOfWeek = date.getDay();
    switch (token) {
      case "E":
      case "EE":
      case "EEE":
        return localize.day(dayOfWeek, {
          width: "abbreviated",
          context: "formatting"
        });
      case "EEEEE":
        return localize.day(dayOfWeek, {
          width: "narrow",
          context: "formatting"
        });
      case "EEEEEE":
        return localize.day(dayOfWeek, {
          width: "short",
          context: "formatting"
        });
      case "EEEE":
      default:
        return localize.day(dayOfWeek, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Local day of week
  e: function(date, token, localize, options) {
    const dayOfWeek = date.getDay();
    const localDayOfWeek = (dayOfWeek - options.weekStartsOn + 8) % 7 || 7;
    switch (token) {
      case "e":
        return String(localDayOfWeek);
      case "ee":
        return addLeadingZeros(localDayOfWeek, 2);
      case "eo":
        return localize.ordinalNumber(localDayOfWeek, { unit: "day" });
      case "eee":
        return localize.day(dayOfWeek, {
          width: "abbreviated",
          context: "formatting"
        });
      case "eeeee":
        return localize.day(dayOfWeek, {
          width: "narrow",
          context: "formatting"
        });
      case "eeeeee":
        return localize.day(dayOfWeek, {
          width: "short",
          context: "formatting"
        });
      case "eeee":
      default:
        return localize.day(dayOfWeek, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Stand-alone local day of week
  c: function(date, token, localize, options) {
    const dayOfWeek = date.getDay();
    const localDayOfWeek = (dayOfWeek - options.weekStartsOn + 8) % 7 || 7;
    switch (token) {
      case "c":
        return String(localDayOfWeek);
      case "cc":
        return addLeadingZeros(localDayOfWeek, token.length);
      case "co":
        return localize.ordinalNumber(localDayOfWeek, { unit: "day" });
      case "ccc":
        return localize.day(dayOfWeek, {
          width: "abbreviated",
          context: "standalone"
        });
      case "ccccc":
        return localize.day(dayOfWeek, {
          width: "narrow",
          context: "standalone"
        });
      case "cccccc":
        return localize.day(dayOfWeek, {
          width: "short",
          context: "standalone"
        });
      case "cccc":
      default:
        return localize.day(dayOfWeek, {
          width: "wide",
          context: "standalone"
        });
    }
  },
  // ISO day of week
  i: function(date, token, localize) {
    const dayOfWeek = date.getDay();
    const isoDayOfWeek = dayOfWeek === 0 ? 7 : dayOfWeek;
    switch (token) {
      case "i":
        return String(isoDayOfWeek);
      case "ii":
        return addLeadingZeros(isoDayOfWeek, token.length);
      case "io":
        return localize.ordinalNumber(isoDayOfWeek, { unit: "day" });
      case "iii":
        return localize.day(dayOfWeek, {
          width: "abbreviated",
          context: "formatting"
        });
      case "iiiii":
        return localize.day(dayOfWeek, {
          width: "narrow",
          context: "formatting"
        });
      case "iiiiii":
        return localize.day(dayOfWeek, {
          width: "short",
          context: "formatting"
        });
      case "iiii":
      default:
        return localize.day(dayOfWeek, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // AM or PM
  a: function(date, token, localize) {
    const hours = date.getHours();
    const dayPeriodEnumValue = hours / 12 >= 1 ? "pm" : "am";
    switch (token) {
      case "a":
      case "aa":
        return localize.dayPeriod(dayPeriodEnumValue, {
          width: "abbreviated",
          context: "formatting"
        });
      case "aaa":
        return localize.dayPeriod(dayPeriodEnumValue, {
          width: "abbreviated",
          context: "formatting"
        }).toLowerCase();
      case "aaaaa":
        return localize.dayPeriod(dayPeriodEnumValue, {
          width: "narrow",
          context: "formatting"
        });
      case "aaaa":
      default:
        return localize.dayPeriod(dayPeriodEnumValue, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // AM, PM, midnight, noon
  b: function(date, token, localize) {
    const hours = date.getHours();
    let dayPeriodEnumValue;
    if (hours === 12) {
      dayPeriodEnumValue = dayPeriodEnum.noon;
    } else if (hours === 0) {
      dayPeriodEnumValue = dayPeriodEnum.midnight;
    } else {
      dayPeriodEnumValue = hours / 12 >= 1 ? "pm" : "am";
    }
    switch (token) {
      case "b":
      case "bb":
        return localize.dayPeriod(dayPeriodEnumValue, {
          width: "abbreviated",
          context: "formatting"
        });
      case "bbb":
        return localize.dayPeriod(dayPeriodEnumValue, {
          width: "abbreviated",
          context: "formatting"
        }).toLowerCase();
      case "bbbbb":
        return localize.dayPeriod(dayPeriodEnumValue, {
          width: "narrow",
          context: "formatting"
        });
      case "bbbb":
      default:
        return localize.dayPeriod(dayPeriodEnumValue, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // in the morning, in the afternoon, in the evening, at night
  B: function(date, token, localize) {
    const hours = date.getHours();
    let dayPeriodEnumValue;
    if (hours >= 17) {
      dayPeriodEnumValue = dayPeriodEnum.evening;
    } else if (hours >= 12) {
      dayPeriodEnumValue = dayPeriodEnum.afternoon;
    } else if (hours >= 4) {
      dayPeriodEnumValue = dayPeriodEnum.morning;
    } else {
      dayPeriodEnumValue = dayPeriodEnum.night;
    }
    switch (token) {
      case "B":
      case "BB":
      case "BBB":
        return localize.dayPeriod(dayPeriodEnumValue, {
          width: "abbreviated",
          context: "formatting"
        });
      case "BBBBB":
        return localize.dayPeriod(dayPeriodEnumValue, {
          width: "narrow",
          context: "formatting"
        });
      case "BBBB":
      default:
        return localize.dayPeriod(dayPeriodEnumValue, {
          width: "wide",
          context: "formatting"
        });
    }
  },
  // Hour [1-12]
  h: function(date, token, localize) {
    if (token === "ho") {
      let hours = date.getHours() % 12;
      if (hours === 0) hours = 12;
      return localize.ordinalNumber(hours, { unit: "hour" });
    }
    return lightFormatters.h(date, token);
  },
  // Hour [0-23]
  H: function(date, token, localize) {
    if (token === "Ho") {
      return localize.ordinalNumber(date.getHours(), { unit: "hour" });
    }
    return lightFormatters.H(date, token);
  },
  // Hour [0-11]
  K: function(date, token, localize) {
    const hours = date.getHours() % 12;
    if (token === "Ko") {
      return localize.ordinalNumber(hours, { unit: "hour" });
    }
    return addLeadingZeros(hours, token.length);
  },
  // Hour [1-24]
  k: function(date, token, localize) {
    let hours = date.getHours();
    if (hours === 0) hours = 24;
    if (token === "ko") {
      return localize.ordinalNumber(hours, { unit: "hour" });
    }
    return addLeadingZeros(hours, token.length);
  },
  // Minute
  m: function(date, token, localize) {
    if (token === "mo") {
      return localize.ordinalNumber(date.getMinutes(), { unit: "minute" });
    }
    return lightFormatters.m(date, token);
  },
  // Second
  s: function(date, token, localize) {
    if (token === "so") {
      return localize.ordinalNumber(date.getSeconds(), { unit: "second" });
    }
    return lightFormatters.s(date, token);
  },
  // Fraction of second
  S: function(date, token) {
    return lightFormatters.S(date, token);
  },
  // Timezone (ISO-8601. If offset is 0, output is always `'Z'`)
  X: function(date, token, _localize) {
    const timezoneOffset = date.getTimezoneOffset();
    if (timezoneOffset === 0) {
      return "Z";
    }
    switch (token) {
      case "X":
        return formatTimezoneWithOptionalMinutes(timezoneOffset);
      case "XXXX":
      case "XX":
        return formatTimezone(timezoneOffset);
      case "XXXXX":
      case "XXX":
      default:
        return formatTimezone(timezoneOffset, ":");
    }
  },
  // Timezone (ISO-8601. If offset is 0, output is `'+00:00'` or equivalent)
  x: function(date, token, _localize) {
    const timezoneOffset = date.getTimezoneOffset();
    switch (token) {
      case "x":
        return formatTimezoneWithOptionalMinutes(timezoneOffset);
      case "xxxx":
      case "xx":
        return formatTimezone(timezoneOffset);
      case "xxxxx":
      case "xxx":
      default:
        return formatTimezone(timezoneOffset, ":");
    }
  },
  // Timezone (GMT)
  O: function(date, token, _localize) {
    const timezoneOffset = date.getTimezoneOffset();
    switch (token) {
      case "O":
      case "OO":
      case "OOO":
        return "GMT" + formatTimezoneShort(timezoneOffset, ":");
      case "OOOO":
      default:
        return "GMT" + formatTimezone(timezoneOffset, ":");
    }
  },
  // Timezone (specific non-location)
  z: function(date, token, _localize) {
    const timezoneOffset = date.getTimezoneOffset();
    switch (token) {
      case "z":
      case "zz":
      case "zzz":
        return "GMT" + formatTimezoneShort(timezoneOffset, ":");
      case "zzzz":
      default:
        return "GMT" + formatTimezone(timezoneOffset, ":");
    }
  },
  // Seconds timestamp
  t: function(date, token, _localize) {
    const timestamp = Math.trunc(date.getTime() / 1e3);
    return addLeadingZeros(timestamp, token.length);
  },
  // Milliseconds timestamp
  T: function(date, token, _localize) {
    const timestamp = date.getTime();
    return addLeadingZeros(timestamp, token.length);
  }
};
function formatTimezoneShort(offset, delimiter = "") {
  const sign = offset > 0 ? "-" : "+";
  const absOffset = Math.abs(offset);
  const hours = Math.trunc(absOffset / 60);
  const minutes = absOffset % 60;
  if (minutes === 0) {
    return sign + String(hours);
  }
  return sign + String(hours) + delimiter + addLeadingZeros(minutes, 2);
}
function formatTimezoneWithOptionalMinutes(offset, delimiter) {
  if (offset % 60 === 0) {
    const sign = offset > 0 ? "-" : "+";
    return sign + addLeadingZeros(Math.abs(offset) / 60, 2);
  }
  return formatTimezone(offset, delimiter);
}
function formatTimezone(offset, delimiter = "") {
  const sign = offset > 0 ? "-" : "+";
  const absOffset = Math.abs(offset);
  const hours = addLeadingZeros(Math.trunc(absOffset / 60), 2);
  const minutes = addLeadingZeros(absOffset % 60, 2);
  return sign + hours + delimiter + minutes;
}
const dateLongFormatter = (pattern, formatLong) => {
  switch (pattern) {
    case "P":
      return formatLong.date({ width: "short" });
    case "PP":
      return formatLong.date({ width: "medium" });
    case "PPP":
      return formatLong.date({ width: "long" });
    case "PPPP":
    default:
      return formatLong.date({ width: "full" });
  }
};
const timeLongFormatter = (pattern, formatLong) => {
  switch (pattern) {
    case "p":
      return formatLong.time({ width: "short" });
    case "pp":
      return formatLong.time({ width: "medium" });
    case "ppp":
      return formatLong.time({ width: "long" });
    case "pppp":
    default:
      return formatLong.time({ width: "full" });
  }
};
const dateTimeLongFormatter = (pattern, formatLong) => {
  const matchResult = pattern.match(/(P+)(p+)?/) || [];
  const datePattern = matchResult[1];
  const timePattern = matchResult[2];
  if (!timePattern) {
    return dateLongFormatter(pattern, formatLong);
  }
  let dateTimeFormat;
  switch (datePattern) {
    case "P":
      dateTimeFormat = formatLong.dateTime({ width: "short" });
      break;
    case "PP":
      dateTimeFormat = formatLong.dateTime({ width: "medium" });
      break;
    case "PPP":
      dateTimeFormat = formatLong.dateTime({ width: "long" });
      break;
    case "PPPP":
    default:
      dateTimeFormat = formatLong.dateTime({ width: "full" });
      break;
  }
  return dateTimeFormat.replace("{{date}}", dateLongFormatter(datePattern, formatLong)).replace("{{time}}", timeLongFormatter(timePattern, formatLong));
};
const longFormatters = {
  p: timeLongFormatter,
  P: dateTimeLongFormatter
};
const dayOfYearTokenRE = /^D+$/;
const weekYearTokenRE = /^Y+$/;
const throwTokens = ["D", "DD", "YY", "YYYY"];
function isProtectedDayOfYearToken(token) {
  return dayOfYearTokenRE.test(token);
}
function isProtectedWeekYearToken(token) {
  return weekYearTokenRE.test(token);
}
function warnOrThrowProtectedError(token, format2, input) {
  const _message = message(token, format2, input);
  console.warn(_message);
  if (throwTokens.includes(token)) throw new RangeError(_message);
}
function message(token, format2, input) {
  const subject = token[0] === "Y" ? "years" : "days of the month";
  return `Use \`${token.toLowerCase()}\` instead of \`${token}\` (in \`${format2}\`) for formatting ${subject} to the input \`${input}\`; see: https://github.com/date-fns/date-fns/blob/master/docs/unicodeTokens.md`;
}
const formattingTokensRegExp = /[yYQqMLwIdDecihHKkms]o|(\w)\1*|''|'(''|[^'])+('|$)|./g;
const longFormattingTokensRegExp = /P+p+|P+|p+|''|'(''|[^'])+('|$)|./g;
const escapedStringRegExp = /^'([^]*?)'?$/;
const doubleQuoteRegExp = /''/g;
const unescapedLatinCharacterRegExp = /[a-zA-Z]/;
function format(date, formatStr, options) {
  var _a, _b, _c, _d;
  const defaultOptions = getDefaultOptions();
  const locale = defaultOptions.locale ?? enUS;
  const firstWeekContainsDate = defaultOptions.firstWeekContainsDate ?? ((_b = (_a = defaultOptions.locale) == null ? void 0 : _a.options) == null ? void 0 : _b.firstWeekContainsDate) ?? 1;
  const weekStartsOn = defaultOptions.weekStartsOn ?? ((_d = (_c = defaultOptions.locale) == null ? void 0 : _c.options) == null ? void 0 : _d.weekStartsOn) ?? 0;
  const originalDate = toDate(date);
  if (!isValid(originalDate)) {
    throw new RangeError("Invalid time value");
  }
  let parts = formatStr.match(longFormattingTokensRegExp).map((substring) => {
    const firstCharacter = substring[0];
    if (firstCharacter === "p" || firstCharacter === "P") {
      const longFormatter = longFormatters[firstCharacter];
      return longFormatter(substring, locale.formatLong);
    }
    return substring;
  }).join("").match(formattingTokensRegExp).map((substring) => {
    if (substring === "''") {
      return { isToken: false, value: "'" };
    }
    const firstCharacter = substring[0];
    if (firstCharacter === "'") {
      return { isToken: false, value: cleanEscapedString(substring) };
    }
    if (formatters[firstCharacter]) {
      return { isToken: true, value: substring };
    }
    if (firstCharacter.match(unescapedLatinCharacterRegExp)) {
      throw new RangeError(
        "Format string contains an unescaped latin alphabet character `" + firstCharacter + "`"
      );
    }
    return { isToken: false, value: substring };
  });
  if (locale.localize.preprocessor) {
    parts = locale.localize.preprocessor(originalDate, parts);
  }
  const formatterOptions = {
    firstWeekContainsDate,
    weekStartsOn,
    locale
  };
  return parts.map((part) => {
    if (!part.isToken) return part.value;
    const token = part.value;
    if (isProtectedWeekYearToken(token) || isProtectedDayOfYearToken(token)) {
      warnOrThrowProtectedError(token, formatStr, String(date));
    }
    const formatter = formatters[token[0]];
    return formatter(originalDate, token, locale.localize, formatterOptions);
  }).join("");
}
function cleanEscapedString(input) {
  const matched = input.match(escapedStringRegExp);
  if (!matched) {
    return input;
  }
  return matched[1].replace(doubleQuoteRegExp, "'");
}
function isSameMonth(dateLeft, dateRight) {
  const _dateLeft = toDate(dateLeft);
  const _dateRight = toDate(dateRight);
  return _dateLeft.getFullYear() === _dateRight.getFullYear() && _dateLeft.getMonth() === _dateRight.getMonth();
}
function isWithinInterval(date, interval) {
  const time = +toDate(date);
  const [startTime, endTime] = [
    +toDate(interval.start),
    +toDate(interval.end)
  ].sort((a, b) => a - b);
  return time >= startTime && time <= endTime;
}
function parseISO(argument, options) {
  const additionalDigits = 2;
  const dateStrings = splitDateString(argument);
  let date;
  if (dateStrings.date) {
    const parseYearResult = parseYear(dateStrings.date, additionalDigits);
    date = parseDate(parseYearResult.restDateString, parseYearResult.year);
  }
  if (!date || isNaN(date.getTime())) {
    return /* @__PURE__ */ new Date(NaN);
  }
  const timestamp = date.getTime();
  let time = 0;
  let offset;
  if (dateStrings.time) {
    time = parseTime(dateStrings.time);
    if (isNaN(time)) {
      return /* @__PURE__ */ new Date(NaN);
    }
  }
  if (dateStrings.timezone) {
    offset = parseTimezone(dateStrings.timezone);
    if (isNaN(offset)) {
      return /* @__PURE__ */ new Date(NaN);
    }
  } else {
    const dirtyDate = new Date(timestamp + time);
    const result = /* @__PURE__ */ new Date(0);
    result.setFullYear(
      dirtyDate.getUTCFullYear(),
      dirtyDate.getUTCMonth(),
      dirtyDate.getUTCDate()
    );
    result.setHours(
      dirtyDate.getUTCHours(),
      dirtyDate.getUTCMinutes(),
      dirtyDate.getUTCSeconds(),
      dirtyDate.getUTCMilliseconds()
    );
    return result;
  }
  return new Date(timestamp + time + offset);
}
const patterns = {
  dateTimeDelimiter: /[T ]/,
  timeZoneDelimiter: /[Z ]/i,
  timezone: /([Z+-].*)$/
};
const dateRegex = /^-?(?:(\d{3})|(\d{2})(?:-?(\d{2}))?|W(\d{2})(?:-?(\d{1}))?|)$/;
const timeRegex = /^(\d{2}(?:[.,]\d*)?)(?::?(\d{2}(?:[.,]\d*)?))?(?::?(\d{2}(?:[.,]\d*)?))?$/;
const timezoneRegex = /^([+-])(\d{2})(?::?(\d{2}))?$/;
function splitDateString(dateString) {
  const dateStrings = {};
  const array = dateString.split(patterns.dateTimeDelimiter);
  let timeString;
  if (array.length > 2) {
    return dateStrings;
  }
  if (/:/.test(array[0])) {
    timeString = array[0];
  } else {
    dateStrings.date = array[0];
    timeString = array[1];
    if (patterns.timeZoneDelimiter.test(dateStrings.date)) {
      dateStrings.date = dateString.split(patterns.timeZoneDelimiter)[0];
      timeString = dateString.substr(
        dateStrings.date.length,
        dateString.length
      );
    }
  }
  if (timeString) {
    const token = patterns.timezone.exec(timeString);
    if (token) {
      dateStrings.time = timeString.replace(token[1], "");
      dateStrings.timezone = token[1];
    } else {
      dateStrings.time = timeString;
    }
  }
  return dateStrings;
}
function parseYear(dateString, additionalDigits) {
  const regex = new RegExp(
    "^(?:(\\d{4}|[+-]\\d{" + (4 + additionalDigits) + "})|(\\d{2}|[+-]\\d{" + (2 + additionalDigits) + "})$)"
  );
  const captures = dateString.match(regex);
  if (!captures) return { year: NaN, restDateString: "" };
  const year = captures[1] ? parseInt(captures[1]) : null;
  const century = captures[2] ? parseInt(captures[2]) : null;
  return {
    year: century === null ? year : century * 100,
    restDateString: dateString.slice((captures[1] || captures[2]).length)
  };
}
function parseDate(dateString, year) {
  if (year === null) return /* @__PURE__ */ new Date(NaN);
  const captures = dateString.match(dateRegex);
  if (!captures) return /* @__PURE__ */ new Date(NaN);
  const isWeekDate = !!captures[4];
  const dayOfYear = parseDateUnit(captures[1]);
  const month = parseDateUnit(captures[2]) - 1;
  const day = parseDateUnit(captures[3]);
  const week = parseDateUnit(captures[4]);
  const dayOfWeek = parseDateUnit(captures[5]) - 1;
  if (isWeekDate) {
    if (!validateWeekDate(year, week, dayOfWeek)) {
      return /* @__PURE__ */ new Date(NaN);
    }
    return dayOfISOWeekYear(year, week, dayOfWeek);
  } else {
    const date = /* @__PURE__ */ new Date(0);
    if (!validateDate(year, month, day) || !validateDayOfYearDate(year, dayOfYear)) {
      return /* @__PURE__ */ new Date(NaN);
    }
    date.setUTCFullYear(year, month, Math.max(dayOfYear, day));
    return date;
  }
}
function parseDateUnit(value) {
  return value ? parseInt(value) : 1;
}
function parseTime(timeString) {
  const captures = timeString.match(timeRegex);
  if (!captures) return NaN;
  const hours = parseTimeUnit(captures[1]);
  const minutes = parseTimeUnit(captures[2]);
  const seconds = parseTimeUnit(captures[3]);
  if (!validateTime(hours, minutes, seconds)) {
    return NaN;
  }
  return hours * millisecondsInHour + minutes * millisecondsInMinute + seconds * 1e3;
}
function parseTimeUnit(value) {
  return value && parseFloat(value.replace(",", ".")) || 0;
}
function parseTimezone(timezoneString) {
  if (timezoneString === "Z") return 0;
  const captures = timezoneString.match(timezoneRegex);
  if (!captures) return 0;
  const sign = captures[1] === "+" ? -1 : 1;
  const hours = parseInt(captures[2]);
  const minutes = captures[3] && parseInt(captures[3]) || 0;
  if (!validateTimezone(hours, minutes)) {
    return NaN;
  }
  return sign * (hours * millisecondsInHour + minutes * millisecondsInMinute);
}
function dayOfISOWeekYear(isoWeekYear, week, day) {
  const date = /* @__PURE__ */ new Date(0);
  date.setUTCFullYear(isoWeekYear, 0, 4);
  const fourthOfJanuaryDay = date.getUTCDay() || 7;
  const diff = (week - 1) * 7 + day + 1 - fourthOfJanuaryDay;
  date.setUTCDate(date.getUTCDate() + diff);
  return date;
}
const daysInMonths = [31, null, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
function isLeapYearIndex(year) {
  return year % 400 === 0 || year % 4 === 0 && year % 100 !== 0;
}
function validateDate(year, month, date) {
  return month >= 0 && month <= 11 && date >= 1 && date <= (daysInMonths[month] || (isLeapYearIndex(year) ? 29 : 28));
}
function validateDayOfYearDate(year, dayOfYear) {
  return dayOfYear >= 1 && dayOfYear <= (isLeapYearIndex(year) ? 366 : 365);
}
function validateWeekDate(_year, week, day) {
  return week >= 1 && week <= 53 && day >= 0 && day <= 6;
}
function validateTime(hours, minutes, seconds) {
  if (hours === 24) {
    return minutes === 0 && seconds === 0;
  }
  return seconds >= 0 && seconds < 60 && minutes >= 0 && minutes < 60 && hours >= 0 && hours < 25;
}
function validateTimezone(_hours, minutes) {
  return minutes >= 0 && minutes <= 59;
}
function mapLeaveRequest(r) {
  const statusMap = {
    pending: "pending",
    approved: "approved",
    rejected: "rejected"
  };
  return {
    id: String(r.id),
    employeeId: String(r.employeeId),
    leaveType: "annual",
    startDate: r.startDate,
    endDate: r.endDate,
    days: Number(r.days),
    reason: r.reason,
    status: statusMap[r.status] ?? "pending",
    approvedBy: void 0,
    approvedAt: void 0,
    rejectionReason: r.approvalNote ?? void 0,
    createdAt: new Date(Number(r.appliedAt) / 1e6).toISOString()
  };
}
function useLeaveRequests(employeeId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["leave-requests", employeeId],
    queryFn: async () => {
      if (!actor) return [];
      let raw;
      if (employeeId) {
        raw = await actor.getLeaveRequestsByEmployee(BigInt(employeeId));
      } else {
        raw = await actor.getPendingLeaveRequests();
      }
      return raw.map(mapLeaveRequest);
    },
    enabled: !!actor && !isFetching,
    staleTime: 2 * 60 * 1e3
  });
}
function useAllLeaveRequests() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["leave-requests-all"],
    queryFn: async () => {
      if (!actor) return [];
      const raw = await actor.exportLeaveRequests();
      return raw.map(mapLeaveRequest);
    },
    enabled: !!actor && !isFetching,
    staleTime: 2 * 60 * 1e3
  });
}
function useLeaveBalance(employeeId) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["leave-balance", employeeId],
    queryFn: async () => {
      const empty = {
        employeeId,
        year: (/* @__PURE__ */ new Date()).getFullYear(),
        annual: 0,
        sick: 0,
        personal: 0,
        used: {
          annual: 0,
          sick: 0,
          personal: 0,
          maternity: 0,
          paternity: 0,
          unpaid: 0,
          emergency: 0
        }
      };
      if (!actor) return empty;
      const balances = await actor.getLeaveBalance(BigInt(employeeId));
      const used = { ...empty.used };
      let annual = 0;
      let sick = 0;
      let personal = 0;
      for (const b of balances) {
        const name = b.leaveTypeName.toLowerCase();
        const usedDays = Number(b.usedDays);
        const quota = Number(b.annualQuota);
        if (name.includes("annual") || name.includes("casual")) {
          annual += quota;
          used.annual += usedDays;
        } else if (name.includes("sick") || name.includes("medical")) {
          sick += quota;
          used.sick += usedDays;
        } else if (name.includes("personal")) {
          personal += quota;
          used.personal += usedDays;
        } else if (name.includes("maternity")) {
          used.maternity += usedDays;
        } else if (name.includes("paternity")) {
          used.paternity += usedDays;
        } else if (name.includes("unpaid")) {
          used.unpaid += usedDays;
        } else if (name.includes("emergency")) {
          used.emergency += usedDays;
        }
      }
      return { ...empty, annual, sick, personal, used };
    },
    enabled: !!actor && !isFetching && !!employeeId,
    staleTime: 5 * 60 * 1e3
  });
}
function useLeaveTypes() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["leave-types"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listLeaveTypes();
    },
    enabled: !!actor && !isFetching,
    staleTime: 10 * 60 * 1e3
  });
}
function useApplyLeave() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (request) => {
      if (!actor) {
        ue.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready"
        });
        throw new Error("Actor not ready");
      }
      const id = await actor.submitLeaveRequest({
        employeeId: BigInt(request.employeeId),
        leaveTypeId: request.leaveTypeId,
        startDate: request.startDate,
        endDate: request.endDate,
        days: BigInt(request.days),
        reason: request.reason
      });
      return String(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["leave-requests"] });
      queryClient.invalidateQueries({ queryKey: ["leave-requests-all"] });
      queryClient.invalidateQueries({ queryKey: ["leave-balance"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    }
  });
}
function useApproveLeave() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      note
    }) => {
      if (!actor) {
        ue.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready"
        });
        throw new Error("Actor not ready");
      }
      await actor.approveLeaveRequest(BigInt(id), note ?? null);
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["leave-requests"] });
      queryClient.invalidateQueries({ queryKey: ["leave-requests-all"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    }
  });
}
function useRejectLeave() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, reason }) => {
      if (!actor) {
        ue.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready"
        });
        throw new Error("Actor not ready");
      }
      await actor.rejectLeaveRequest(BigInt(id), reason || null);
      return id;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["leave-requests"] });
      queryClient.invalidateQueries({ queryKey: ["leave-requests-all"] });
      queryClient.invalidateQueries({ queryKey: ["dashboard-stats"] });
    }
  });
}
function useCreateLeaveType() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      name,
      annualQuota
    }) => {
      if (!actor) {
        ue.error("Please wait — still connecting to WorkSphere…", {
          id: "actor-not-ready"
        });
        throw new Error("Actor not ready");
      }
      return actor.createLeaveType(name, BigInt(annualQuota));
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["leave-types"] })
  });
}
const LEAVE_TYPES = [
  { value: "annual", label: "Annual Leave" },
  { value: "sick", label: "Sick Leave" },
  { value: "personal", label: "Personal Leave" },
  { value: "maternity", label: "Maternity Leave" },
  { value: "paternity", label: "Paternity Leave" },
  { value: "unpaid", label: "Unpaid Leave" },
  { value: "emergency", label: "Emergency Leave" }
];
function ApplyLeaveModal({ open, onOpenChange }) {
  var _a;
  const { t } = useTranslation();
  const isAdmin = useIsAdmin();
  const currentUser = useCurrentUser();
  const { data: empData } = useEmployees();
  const allEmployees = (empData == null ? void 0 : empData.data) ?? [];
  const { data: deptData = [], isLoading: deptsLoading } = useListDepartments();
  const viewerDeptName = !isAdmin && (currentUser == null ? void 0 : currentUser.department) ? currentUser.department : "";
  const [selectedDept, setSelectedDept] = reactExports.useState(viewerDeptName);
  const [employeeId, setEmployeeId] = reactExports.useState("");
  const [leaveType, setLeaveType] = reactExports.useState("annual");
  const [startDate, setStartDate] = reactExports.useState("");
  const [endDate, setEndDate] = reactExports.useState("");
  const [reason, setReason] = reactExports.useState("");
  const [overrideBalance, setOverrideBalance] = reactExports.useState(false);
  const departments = deptData.map(
    (d) => d.name
  );
  const filteredEmployees = selectedDept ? allEmployees.filter(
    (e) => {
      var _a2;
      return ((_a2 = e.department) == null ? void 0 : _a2.trim().toLowerCase()) === selectedDept.trim().toLowerCase();
    }
  ) : allEmployees;
  const { data: balance } = useLeaveBalance(
    employeeId || (currentUser == null ? void 0 : currentUser.id) || ""
  );
  const applyMutation = useApplyLeave();
  reactExports.useEffect(() => {
    if (!isAdmin && currentUser) {
      setEmployeeId(currentUser.id);
    }
  }, [isAdmin, currentUser]);
  reactExports.useEffect(() => {
    if (!open) {
      setLeaveType("annual");
      setStartDate("");
      setEndDate("");
      setReason("");
      setOverrideBalance(false);
      if (isAdmin) {
        setSelectedDept("");
        setEmployeeId("");
      } else {
        setSelectedDept(viewerDeptName);
      }
    }
  }, [open, isAdmin, viewerDeptName]);
  const days = startDate && endDate && endDate >= startDate ? differenceInCalendarDays(parseISO(endDate), parseISO(startDate)) + 1 : 0;
  const quota = balance ? leaveType === "annual" ? balance.annual : leaveType === "sick" ? balance.sick : leaveType === "personal" ? balance.personal : 0 : 0;
  const used = ((_a = balance == null ? void 0 : balance.used) == null ? void 0 : _a[leaveType]) ?? 0;
  const remaining = quota - used;
  const remainingAfter = remaining - days;
  const isOverBalance = days > 0 && remaining < days && leaveType !== "unpaid";
  const canSubmit = !!employeeId && !!startDate && !!endDate && endDate >= startDate && days > 0 && !!reason.trim() && (!isOverBalance || isAdmin || overrideBalance);
  async function handleSubmit() {
    if (!canSubmit) return;
    try {
      await applyMutation.mutateAsync({
        employeeId,
        leaveTypeId: BigInt(1),
        startDate,
        endDate,
        days,
        reason
      });
      ue.success(
        t("leave.apply.success") || "Leave request submitted successfully"
      );
      onOpenChange(false);
    } catch {
      ue.error(t("leave.apply.error") || "Failed to submit leave request");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open, onOpenChange, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    DialogContent,
    {
      className: "sm:max-w-[520px]",
      "data-ocid": "leave.apply.dialog",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "text-foreground font-display", children: t("leave.apply.title") || "Apply for Leave" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
              "Department ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            isAdmin ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: selectedDept,
                onValueChange: (v) => {
                  setSelectedDept(v);
                  setEmployeeId("");
                },
                disabled: deptsLoading,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "leave.apply.department_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectValue,
                    {
                      placeholder: deptsLoading ? "Loading departments..." : departments.length === 0 ? "No departments yet" : "Select department"
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: deptsLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "py-2 px-3 text-xs text-muted-foreground flex items-center gap-2", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "svg",
                      {
                        className: "animate-spin h-3 w-3",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        "aria-label": "Loading",
                        role: "img",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "circle",
                            {
                              className: "opacity-25",
                              cx: "12",
                              cy: "12",
                              r: "10",
                              stroke: "currentColor",
                              strokeWidth: "4"
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            "path",
                            {
                              className: "opacity-75",
                              fill: "currentColor",
                              d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                            }
                          )
                        ]
                      }
                    ),
                    "Loading..."
                  ] }) : departments.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-2 px-3 text-xs text-muted-foreground", children: "No departments created yet. Add departments in Settings first." }) : departments.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: d, children: d }, d)) })
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                "data-ocid": "leave.apply.department_locked",
                className: "flex h-9 w-full items-center rounded-md border border-input bg-muted/40 px-3 text-sm text-foreground cursor-not-allowed opacity-70",
                children: selectedDept || "Not assigned"
              }
            )
          ] }),
          isAdmin ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
              t("leave.apply.employee") || "Employee",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: employeeId,
                onValueChange: setEmployeeId,
                disabled: !selectedDept,
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "leave.apply.employee_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                    SelectValue,
                    {
                      placeholder: selectedDept ? t("leave.apply.select_employee") || "Select employee" : "Select a department first"
                    }
                  ) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectContent, { children: [
                    filteredEmployees.map((emp) => /* @__PURE__ */ jsxRuntimeExports.jsxs(SelectItem, { value: emp.id, children: [
                      emp.firstName,
                      " ",
                      emp.lastName
                    ] }, emp.id)),
                    filteredEmployees.length === 0 && selectedDept && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "py-2 px-3 text-xs text-muted-foreground", children: "No employees in this department" })
                  ] })
                ]
              }
            )
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: t("leave.apply.employee") || "Employee" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                "data-ocid": "leave.apply.employee_locked",
                className: "flex h-9 w-full items-center rounded-md border border-input bg-muted/40 px-3 text-sm text-foreground cursor-not-allowed opacity-70",
                children: (currentUser == null ? void 0 : currentUser.name) ?? "—"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
              t("leave.apply.type") || "Leave Type",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Select,
              {
                value: leaveType,
                onValueChange: (v) => setLeaveType(v),
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectTrigger, { "data-ocid": "leave.apply.type_select", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SelectValue, {}) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(SelectContent, { children: LEAVE_TYPES.map((lt) => /* @__PURE__ */ jsxRuntimeExports.jsx(SelectItem, { value: lt.value, children: lt.label }, lt.value)) })
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-2 gap-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
                t("leave.apply.start_date") || "Start Date",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  type: "date",
                  value: startDate,
                  onChange: (e) => {
                    setStartDate(e.target.value);
                    if (endDate && endDate < e.target.value)
                      setEndDate(e.target.value);
                  },
                  min: (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
                  "data-ocid": "leave.apply.start_date_input"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
                t("leave.apply.end_date") || "End Date",
                " ",
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  type: "date",
                  value: endDate,
                  onChange: (e) => setEndDate(e.target.value),
                  min: startDate || (/* @__PURE__ */ new Date()).toISOString().split("T")[0],
                  "data-ocid": "leave.apply.end_date_input"
                }
              )
            ] })
          ] }),
          days > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground", children: days }),
            " ",
            days === 1 ? "day" : "days",
            " selected"
          ] }),
          balance && employeeId && leaveType !== "unpaid" && quota > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg border border-border/60 bg-muted/30 p-3 space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { className: "h-3.5 w-3.5" }),
              t("leave.apply.balance_preview") || "Balance Preview"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-3 gap-2 text-center", children: [
              {
                id: "quota",
                label: "Quota",
                value: quota,
                highlight: false
              },
              {
                id: "used",
                label: "Used",
                value: used + (days > 0 ? days : 0),
                highlight: false
              },
              {
                id: "remaining",
                label: "Remaining",
                value: remainingAfter,
                highlight: remainingAfter < 2
              }
            ].map((item) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: item.label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: cn(
                    "text-base font-bold font-display",
                    item.highlight ? "text-rose-400" : "text-foreground"
                  ),
                  children: item.value
                }
              )
            ] }, item.id)) })
          ] }),
          isOverBalance && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-2.5 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-400", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-4 w-4 mt-0.5 shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium", children: t("leave.apply.over_balance") || "Exceeds available balance" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs opacity-80", children: [
                "Only ",
                remaining,
                " day",
                remaining !== 1 ? "s" : "",
                " remaining. Requesting ",
                days,
                " day",
                days !== 1 ? "s" : "",
                "."
              ] }),
              isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { className: "flex items-center gap-2 mt-2 cursor-pointer", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "checkbox",
                    checked: overrideBalance,
                    onChange: (e) => setOverrideBalance(e.target.checked),
                    className: "accent-primary",
                    "data-ocid": "leave.apply.override_checkbox"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium", children: t("leave.apply.override") || "Override balance (admin)" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
              t("leave.apply.reason") || "Reason",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                placeholder: t("leave.apply.reason_placeholder") || "Briefly describe the reason for leave...",
                value: reason,
                onChange: (e) => setReason(e.target.value),
                rows: 3,
                className: "resize-none",
                "data-ocid": "leave.apply.reason_textarea"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground flex items-center gap-1.5 border-t border-border/40 pt-3", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Info, { className: "h-3.5 w-3.5 shrink-0" }),
            t("leave.apply.sync_note") || "Approved leaves will automatically sync with attendance records."
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              variant: "outline",
              onClick: () => onOpenChange(false),
              "data-ocid": "leave.apply.cancel_button",
              children: t("common.cancel") || "Cancel"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Button,
            {
              onClick: handleSubmit,
              disabled: !canSubmit || applyMutation.isPending,
              "data-ocid": "leave.apply.submit_button",
              children: applyMutation.isPending ? t("common.submitting") || "Submitting..." : t("leave.apply.submit") || "Submit Request"
            }
          )
        ] })
      ]
    }
  ) });
}
const LEAVE_COLS = [
  { key: "annual", label: "Annual", quota: 21 },
  { key: "sick", label: "Sick", quota: 12 },
  { key: "personal", label: "Personal", quota: 6 },
  { key: "unpaid", label: "Unpaid", quota: 0 }
];
function BalanceCell({ quota, used, leaveKey }) {
  if (leaveKey === "unpaid") {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: used > 0 ? `${used}d` : "—" }) });
  }
  const remaining = quota - used;
  const pct = quota > 0 ? Math.max(0, Math.min(100, remaining / quota * 100)) : 100;
  const isLow = remaining < 2;
  const isCritical = remaining <= 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between text-xs", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "span",
        {
          className: cn(
            "font-semibold",
            isCritical ? "text-rose-400" : isLow ? "text-amber-400" : "text-foreground"
          ),
          children: [
            remaining,
            isLow && !isCritical && /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { className: "inline h-3 w-3 ml-1" }),
            isCritical && /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingDown, { className: "inline h-3 w-3 ml-1 text-rose-400" })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
        used,
        "/",
        quota
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1.5 rounded-full bg-muted overflow-hidden", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: cn(
          "h-full rounded-full transition-all",
          isCritical ? "bg-rose-500" : isLow ? "bg-amber-500" : "bg-primary"
        ),
        style: { width: `${pct}%` }
      }
    ) })
  ] }) });
}
function EmployeeBalanceRow({
  empId,
  name,
  idx
}) {
  const { data: balance, isLoading } = useLeaveBalance(empId);
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/30", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: name }),
      LEAVE_COLS.map((c) => /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-4 bg-muted rounded animate-pulse" }) }, c.key))
    ] });
  }
  const used = (balance == null ? void 0 : balance.used) ?? {};
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "tr",
    {
      "data-ocid": `leave.balance.item.${idx + 1}`,
      className: "border-b border-border/30 hover:bg-muted/20 transition-colors",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 font-medium text-foreground whitespace-nowrap", children: name }),
        LEAVE_COLS.map((col) => /* @__PURE__ */ jsxRuntimeExports.jsx(
          BalanceCell,
          {
            quota: col.quota,
            used: used[col.key] ?? 0,
            leaveKey: col.key
          },
          col.key
        ))
      ]
    },
    empId
  );
}
function LeaveBalanceTable() {
  const { t } = useTranslation();
  const isAdmin = useIsAdmin();
  const currentUser = useCurrentUser();
  const { data: empData, isLoading } = useEmployees();
  const employees = isAdmin ? (empData == null ? void 0 : empData.data) ?? [] : ((empData == null ? void 0 : empData.data) ?? []).filter((e) => e.id === (currentUser == null ? void 0 : currentUser.id));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "leave.balance.section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 text-xs text-muted-foreground flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block h-2.5 w-2.5 rounded bg-primary" }),
        " ",
        "Healthy"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block h-2.5 w-2.5 rounded bg-amber-500" }),
        " Low (< 2 days)"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "flex items-center gap-1.5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "inline-block h-2.5 w-2.5 rounded bg-rose-500" }),
        " ",
        "Exhausted"
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "ml-auto text-xs", children: t("leave.balance.format") || "Format: remaining (used / quota)" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card rounded-xl overflow-hidden", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "table", rows: 5 }) : employees.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "leave.balance.empty_state",
        className: "flex flex-col items-center justify-center py-12 gap-2 text-center",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl", children: "⚖️" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-muted-foreground", children: "No employees found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground/70", children: "Add employees to track their leave balances." })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto scrollbar-thin", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm min-w-[600px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border/60", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider", children: t("leave.col.employee") || "Employee" }),
        LEAVE_COLS.map((col) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "th",
          {
            className: "px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider",
            children: [
              col.label,
              col.quota > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-1 text-muted-foreground/50 font-normal", children: [
                "/",
                col.quota,
                "d"
              ] })
            ]
          },
          col.key
        ))
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: employees.map((emp, idx) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        EmployeeBalanceRow,
        {
          empId: emp.id,
          name: `${emp.firstName} ${emp.lastName}`,
          idx
        },
        emp.id
      )) })
    ] }) }) })
  ] });
}
const LEAVE_TYPE_PALETTE = {
  annual: "bg-blue-500/80 text-white",
  sick: "bg-rose-500/80 text-white",
  personal: "bg-violet-500/80 text-white",
  maternity: "bg-pink-500/80 text-white",
  paternity: "bg-cyan-500/80 text-white",
  unpaid: "bg-muted text-foreground",
  emergency: "bg-orange-500/80 text-white"
};
const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
function getCalendarDays(date) {
  const monthStart = startOfMonth(date);
  const monthEnd = endOfMonth(date);
  const calStart = startOfWeek(monthStart);
  const calEnd = endOfWeek(monthEnd);
  return eachDayOfInterval({ start: calStart, end: calEnd });
}
function getLeavesForDay(day, requests) {
  return requests.filter((req) => {
    if (req.status !== "approved") return false;
    try {
      return isWithinInterval(day, {
        start: parseISO(req.startDate),
        end: parseISO(req.endDate)
      });
    } catch {
      return false;
    }
  });
}
function LeaveCalendar() {
  const { t } = useTranslation();
  const [currentMonth, setCurrentMonth] = reactExports.useState(/* @__PURE__ */ new Date());
  const { data: requests, isLoading: leavesLoading } = useLeaveRequests();
  const { data: empData, isLoading: empLoading } = useEmployees();
  const employees = (empData == null ? void 0 : empData.data) ?? [];
  const approved = (requests ?? []).filter((r) => r.status === "approved");
  const calDays = reactExports.useMemo(() => getCalendarDays(currentMonth), [currentMonth]);
  function getEmployeeName(id) {
    const emp = employees.find((e) => e.id === id);
    return emp ? `${emp.firstName} ${emp.lastName.charAt(0)}.` : id;
  }
  const isLoading = leavesLoading || empLoading;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "leave.calendar.section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "text-base font-semibold font-display text-foreground", children: format(currentMonth, "MMMM yyyy") }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            size: "icon",
            className: "h-8 w-8",
            onClick: () => setCurrentMonth((d) => addMonths(d, -1)),
            "data-ocid": "leave.calendar.prev_button",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronLeft, { className: "h-4 w-4" })
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            size: "sm",
            className: "h-8 px-3 text-xs",
            onClick: () => setCurrentMonth(/* @__PURE__ */ new Date()),
            "data-ocid": "leave.calendar.today_button",
            children: t("leave.calendar.today") || "Today"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            size: "icon",
            className: "h-8 w-8",
            onClick: () => setCurrentMonth((d) => addMonths(d, 1)),
            "data-ocid": "leave.calendar.next_button",
            children: /* @__PURE__ */ jsxRuntimeExports.jsx(ChevronRight, { className: "h-4 w-4" })
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: Object.entries(LEAVE_TYPE_PALETTE).map(([type, cls]) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      "span",
      {
        className: cn(
          "px-2 py-0.5 rounded text-xs font-medium capitalize",
          cls
        ),
        children: type
      },
      type
    )) }),
    isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "card", rows: 6 }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-7 border-b border-border/60", children: WEEKDAYS.map((d) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "px-2 py-2.5 text-center text-xs font-semibold text-muted-foreground",
          children: d
        },
        d
      )) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-7", children: calDays.map((day) => {
        const isCurrentMonth = isSameMonth(day, currentMonth);
        const isToday = isSameDay(day, /* @__PURE__ */ new Date());
        const leavesOnDay = getLeavesForDay(day, approved);
        const dayKey = format(day, "yyyy-MM-dd");
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: cn(
              "min-h-[80px] p-1.5 border-r border-b border-border/30 transition-colors",
              !isCurrentMonth && "bg-muted/20",
              isToday && "bg-primary/5"
            ),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: cn(
                    "text-xs font-medium mb-1 flex items-center justify-center w-6 h-6 rounded-full mx-auto",
                    isToday ? "bg-primary text-primary-foreground font-bold" : isCurrentMonth ? "text-foreground" : "text-muted-foreground/40"
                  ),
                  children: format(day, "d")
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-0.5", children: [
                leavesOnDay.slice(0, 3).map((leave) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    title: `${getEmployeeName(leave.employeeId)} — ${leave.leaveType}`,
                    className: cn(
                      "px-1.5 py-0.5 rounded text-[10px] leading-tight truncate font-medium cursor-default",
                      LEAVE_TYPE_PALETTE[leave.leaveType] ?? "bg-muted text-foreground"
                    ),
                    children: getEmployeeName(leave.employeeId)
                  },
                  leave.id
                )),
                leavesOnDay.length > 3 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-1.5 py-0.5 rounded text-[10px] leading-tight bg-muted text-muted-foreground", children: [
                  "+",
                  leavesOnDay.length - 3,
                  " more"
                ] })
              ] })
            ]
          },
          dayKey
        );
      }) })
    ] }),
    !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3", children: t("leave.calendar.month_summary") || "Approved Leaves This Month" }),
      approved.filter(
        (r) => isWithinInterval(parseISO(r.startDate), {
          start: startOfMonth(currentMonth),
          end: endOfMonth(currentMonth)
        }) || isWithinInterval(parseISO(r.endDate), {
          start: startOfMonth(currentMonth),
          end: endOfMonth(currentMonth)
        })
      ).length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "No approved leaves this month." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-wrap gap-2", children: approved.filter(
        (r) => isWithinInterval(parseISO(r.startDate), {
          start: startOfMonth(currentMonth),
          end: endOfMonth(currentMonth)
        }) || isWithinInterval(parseISO(r.endDate), {
          start: startOfMonth(currentMonth),
          end: endOfMonth(currentMonth)
        })
      ).map((r) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-1.5 text-xs border border-border/60 rounded-lg px-2.5 py-1.5 bg-card/60",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: cn(
                  "inline-block h-2 w-2 rounded-full",
                  r.leaveType === "annual" ? "bg-blue-500" : r.leaveType === "sick" ? "bg-rose-500" : "bg-violet-500"
                )
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: getEmployeeName(r.employeeId) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground", children: [
              format(parseISO(r.startDate), "MMM d"),
              "–",
              format(parseISO(r.endDate), "d")
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "capitalize text-muted-foreground", children: [
              "(",
              r.leaveType,
              ")"
            ] })
          ]
        },
        r.id
      )) })
    ] })
  ] });
}
const STATUS_COLORS = {
  pending: "bg-amber-500/15 text-amber-400 border-amber-500/25",
  approved: "bg-emerald-500/15 text-emerald-400 border-emerald-500/25",
  rejected: "bg-rose-500/15 text-rose-400 border-rose-500/25",
  cancelled: "bg-muted text-muted-foreground border-border"
};
const LEAVE_TYPE_COLORS = {
  annual: "bg-blue-500/10 text-blue-400",
  sick: "bg-rose-500/10 text-rose-400",
  personal: "bg-violet-500/10 text-violet-400",
  maternity: "bg-pink-500/10 text-pink-400",
  paternity: "bg-cyan-500/10 text-cyan-400",
  unpaid: "bg-muted text-muted-foreground",
  emergency: "bg-orange-500/10 text-orange-400"
};
function LeaveRequestsTable() {
  const { t } = useTranslation();
  const isAdmin = useIsAdmin();
  const currentUser = useCurrentUser();
  const [statusFilter, setStatusFilter] = reactExports.useState("all");
  const [rejectId, setRejectId] = reactExports.useState(null);
  const [rejectReason, setRejectReason] = reactExports.useState("");
  const empId = isAdmin ? void 0 : currentUser == null ? void 0 : currentUser.id;
  const allReqResult = useAllLeaveRequests();
  const myReqResult = useLeaveRequests(empId);
  const { data: requests, isLoading } = isAdmin ? allReqResult : myReqResult;
  const { data: empData } = useEmployees();
  const approveMutation = useApproveLeave();
  const rejectMutation = useRejectLeave();
  const employees = (empData == null ? void 0 : empData.data) ?? [];
  const filtered = (requests ?? []).filter(
    (r) => statusFilter === "all" || r.status === statusFilter
  );
  function getEmployeeName(id) {
    const emp = employees.find((e) => e.id === id);
    return emp ? `${emp.firstName} ${emp.lastName}` : id;
  }
  async function handleApprove(req) {
    if (!currentUser) return;
    await approveMutation.mutateAsync({
      id: req.id,
      approverId: currentUser.id
    });
    ue.success(`Leave approved for ${getEmployeeName(req.employeeId)}`);
  }
  async function handleReject() {
    if (!rejectId || !rejectReason.trim()) return;
    await rejectMutation.mutateAsync({ id: rejectId, reason: rejectReason });
    ue.success("Leave request rejected");
    setRejectId(null);
    setRejectReason("");
  }
  const FILTERS = [
    { key: "all", label: t("leave.filter.all") || "All" },
    { key: "pending", label: t("leave.filter.pending") || "Pending" },
    { key: "approved", label: t("leave.filter.approved") || "Approved" },
    { key: "rejected", label: t("leave.filter.rejected") || "Rejected" }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "leave.requests.section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Funnel, { className: "h-4 w-4 text-muted-foreground" }),
      FILTERS.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => setStatusFilter(f.key),
          "data-ocid": `leave.filter.${f.key}`,
          className: cn(
            "px-3 py-1 rounded-full text-xs font-medium transition-smooth border",
            statusFilter === f.key ? "bg-primary/15 text-primary border-primary/30" : "border-border text-muted-foreground hover:text-foreground hover:border-border/80"
          ),
          children: f.label
        },
        f.key
      ))
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card rounded-xl overflow-hidden", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "table", rows: 5 }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(
      EmptyState,
      {
        variant: "default",
        title: t("leave.empty.title") || "No leave requests",
        description: t("leave.empty.desc") || "No requests match the selected filter."
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto scrollbar-thin", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm min-w-[700px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border/60", children: [
        {
          id: "employee",
          label: t("leave.col.employee") || "Employee"
        },
        { id: "type", label: t("leave.col.type") || "Type" },
        {
          id: "daterange",
          label: t("leave.col.daterange") || "Date Range"
        },
        { id: "days", label: t("leave.col.days") || "Days" },
        { id: "reason", label: t("leave.col.reason") || "Reason" },
        { id: "status", label: t("leave.col.status") || "Status" },
        {
          id: "applied",
          label: t("leave.col.applied") || "Applied"
        },
        ...isAdmin ? [
          {
            id: "actions",
            label: t("leave.col.actions") || "Actions"
          }
        ] : []
      ].map((col) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "th",
        {
          className: "px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider",
          children: col.label
        },
        col.id
      )) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: filtered.map((req, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "tr",
        {
          "data-ocid": `leave.request.item.${idx + 1}`,
          className: "border-b border-border/30 hover:bg-muted/20 transition-colors",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: getEmployeeName(req.employeeId) }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: cn(
                  "px-2 py-0.5 rounded text-xs font-medium capitalize",
                  LEAVE_TYPE_COLORS[req.leaveType] ?? "bg-muted text-muted-foreground"
                ),
                children: req.leaveType
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-muted-foreground", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Calendar, { className: "h-3.5 w-3.5 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
                format(new Date(req.startDate), "dd MMM"),
                req.startDate !== req.endDate && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                  " ",
                  "→ ",
                  format(new Date(req.endDate), "dd MMM yyyy")
                ] })
              ] })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-center font-mono font-semibold text-foreground", children: req.days }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 max-w-[200px]", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "p",
                {
                  className: "truncate text-muted-foreground",
                  title: req.reason,
                  children: req.reason
                }
              ),
              req.rejectionReason && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "p",
                {
                  className: "text-xs text-rose-400 truncate mt-0.5",
                  title: req.rejectionReason,
                  children: [
                    "↳ ",
                    req.rejectionReason
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: cn(
                  "inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border capitalize",
                  STATUS_COLORS[req.status]
                ),
                children: req.status
              }
            ) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs text-muted-foreground whitespace-nowrap", children: format(new Date(req.createdAt), "dd MMM yyyy") }),
            isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: req.status === "pending" ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "sm",
                  variant: "ghost",
                  className: "h-7 px-2 text-emerald-400 hover:text-emerald-300 hover:bg-emerald-500/10",
                  onClick: () => handleApprove(req),
                  disabled: approveMutation.isPending,
                  "data-ocid": `leave.approve_button.${idx + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4" })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "sm",
                  variant: "ghost",
                  className: "h-7 px-2 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10",
                  onClick: () => setRejectId(req.id),
                  "data-ocid": `leave.reject_button.${idx + 1}`,
                  children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-4 w-4" })
                }
              )
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "—" }) })
          ]
        },
        req.id
      )) })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      Dialog,
      {
        open: !!rejectId,
        onOpenChange: (o) => {
          if (!o) {
            setRejectId(null);
            setRejectReason("");
          }
        },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": "leave.reject.dialog", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { className: "text-foreground", children: t("leave.reject.title") || "Reject Leave Request" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 py-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { htmlFor: "reject-reason", children: [
              t("leave.reject.reason_label") || "Rejection Reason",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive", children: "*" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Textarea,
              {
                id: "reject-reason",
                placeholder: t("leave.reject.reason_placeholder") || "Provide a reason for rejection...",
                value: rejectReason,
                onChange: (e) => setRejectReason(e.target.value),
                rows: 3,
                className: "resize-none",
                "data-ocid": "leave.reject.reason_input"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "outline",
                onClick: () => {
                  setRejectId(null);
                  setRejectReason("");
                },
                "data-ocid": "leave.reject.cancel_button",
                children: t("common.cancel") || "Cancel"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Button,
              {
                variant: "destructive",
                onClick: handleReject,
                disabled: !rejectReason.trim() || rejectMutation.isPending,
                "data-ocid": "leave.reject.confirm_button",
                children: t("leave.reject.confirm") || "Reject Leave"
              }
            )
          ] })
        ] })
      }
    )
  ] });
}
const EMPTY_FORM = { name: "", quota: 10, paid: true };
function LeaveTypesManager() {
  const { t } = useTranslation();
  const { data: backendTypes, isLoading } = useLeaveTypes();
  const createLeaveType = useCreateLeaveType();
  const [dialogOpen, setDialogOpen] = reactExports.useState(false);
  const [formData, setFormData] = reactExports.useState(EMPTY_FORM);
  const types = backendTypes ?? [];
  function openAdd() {
    setFormData(EMPTY_FORM);
    setDialogOpen(true);
  }
  function handleSave() {
    if (!formData.name.trim()) {
      ue.error("Name is required.");
      return;
    }
    createLeaveType.mutate(
      { name: formData.name.trim(), annualQuota: formData.quota },
      {
        onSuccess: () => {
          ue.success("Leave type added");
          setDialogOpen(false);
        },
        onError: (e) => ue.error(e instanceof Error ? e.message : "Failed to create")
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", "data-ocid": "leave.types.section", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: t("leave.types.description") || "Configure leave type quotas and policies." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          size: "sm",
          onClick: openAdd,
          className: "gap-2",
          "data-ocid": "leave.types.add_button",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "h-4 w-4" }),
            t("leave.types.add") || "Add Type"
          ]
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "glass-card rounded-xl overflow-hidden", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingSkeleton, { variant: "table", rows: 5 }) : types.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        "data-ocid": "leave.types.empty_state",
        className: "flex flex-col items-center justify-center py-12 gap-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(ListX, { className: "h-10 w-10 text-muted-foreground/40" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-foreground", children: "No leave types yet" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Add leave types to let employees apply for leave." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              variant: "outline",
              onClick: openAdd,
              "data-ocid": "leave.types.empty_add_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "h-3.5 w-3.5 mr-1.5" }),
                "Add First Leave Type"
              ]
            }
          )
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto scrollbar-thin", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full text-sm min-w-[500px]", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("tr", { className: "border-b border-border/60", children: [
        { id: "type-col", label: "Type" },
        { id: "quota-col", label: "Annual Quota" },
        { id: "status-col", label: "Status" }
      ].map((col) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "th",
        {
          className: "px-4 py-3 text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider",
          children: col.label
        },
        col.id
      )) }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: types.map((lt, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "tr",
        {
          "data-ocid": `leave.types.item.${idx + 1}`,
          className: "border-b border-border/30 hover:bg-muted/20 transition-colors",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-3 w-3 rounded-full bg-primary/60 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-medium text-foreground", children: lt.name })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-center font-mono font-semibold text-foreground", children: Number(lt.annualQuota) > 0 ? `${Number(lt.annualQuota)}d` : "—" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: cn(
                  "text-xs font-medium px-2 py-0.5 rounded-full border",
                  lt.isActive ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" : "bg-muted text-muted-foreground border-border"
                ),
                children: lt.isActive ? "Active" : "Inactive"
              }
            ) })
          ]
        },
        String(lt.id)
      )) })
    ] }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Dialog, { open: dialogOpen, onOpenChange: setDialogOpen, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogContent, { "data-ocid": "leave.types.dialog", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(DialogHeader, { children: /* @__PURE__ */ jsxRuntimeExports.jsx(DialogTitle, { children: t("leave.types.add_title") || "Add Leave Type" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4 py-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Label, { children: [
            t("leave.types.name") || "Name",
            " *"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              value: formData.name,
              onChange: (e) => setFormData((p) => ({ ...p, name: e.target.value })),
              placeholder: "e.g. Annual Leave",
              "data-ocid": "leave.types.name_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { children: t("leave.types.quota") || "Annual Quota (days)" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Input,
            {
              type: "number",
              min: 0,
              value: formData.quota,
              onChange: (e) => setFormData((p) => ({
                ...p,
                quota: Number(e.target.value)
              })),
              "data-ocid": "leave.types.quota_input"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            Switch,
            {
              id: "paid-switch",
              checked: formData.paid,
              onCheckedChange: (v) => setFormData((p) => ({ ...p, paid: v })),
              "data-ocid": "leave.types.paid_switch"
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Label, { htmlFor: "paid-switch", className: "cursor-pointer", children: t("leave.types.is_paid") || "Paid Leave" })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(DialogFooter, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "outline",
            onClick: () => setDialogOpen(false),
            "data-ocid": "leave.types.cancel_button",
            children: t("common.cancel") || "Cancel"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            type: "button",
            onClick: handleSave,
            disabled: createLeaveType.isPending,
            "data-ocid": "leave.types.save_button",
            children: createLeaveType.isPending ? "Saving…" : t("common.add") || "Add Type"
          }
        )
      ] })
    ] }) })
  ] });
}
function LeavePage() {
  const { t } = useTranslation();
  const isAdmin = useIsAdmin();
  const [applyOpen, setApplyOpen] = reactExports.useState(false);
  const { data: requests } = useLeaveRequests();
  const pendingCount = (requests == null ? void 0 : requests.filter((r) => r.status === "pending").length) ?? 0;
  const statItems = [
    {
      id: "pending",
      label: t("leave.stats.pending") || "Pending Requests",
      value: pendingCount,
      color: "text-amber-400"
    },
    {
      id: "approved",
      label: t("leave.stats.approved") || "Approved This Month",
      value: (requests == null ? void 0 : requests.filter((r) => r.status === "approved").length) ?? 0,
      color: "text-emerald-400"
    },
    {
      id: "rejected",
      label: t("leave.stats.rejected") || "Rejected",
      value: (requests == null ? void 0 : requests.filter((r) => r.status === "rejected").length) ?? 0,
      color: "text-rose-400"
    },
    {
      id: "total",
      label: t("leave.stats.total") || "Total Requests",
      value: (requests == null ? void 0 : requests.length) ?? 0,
      color: "text-primary"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col gap-6 p-6 min-h-screen",
      "data-ocid": "leave.page",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "text-2xl font-display font-bold text-foreground", children: t("leave.title") || "Leave Management" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground mt-0.5", children: t("leave.subtitle") || "Track, apply and approve employee leaves" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: () => setApplyOpen(true),
              className: "gap-2 shrink-0",
              "data-ocid": "leave.apply_button",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CirclePlus, { className: "h-4 w-4" }),
                t("leave.apply") || "Apply Leave"
              ]
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 sm:grid-cols-4 gap-3", children: statItems.map((stat) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "glass-card rounded-xl p-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: stat.label }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: `text-2xl font-bold font-display mt-1 ${stat.color}`, children: stat.value })
        ] }, stat.id)) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(Tabs, { defaultValue: "requests", className: "w-full", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(TabsList, { className: "glass-card border border-border/50 h-auto p-1 gap-1 w-full sm:w-auto", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "requests",
                className: "gap-2 text-xs sm:text-sm",
                "data-ocid": "leave.requests.tab",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ClipboardList, { className: "h-4 w-4" }),
                  t("leave.tabs.requests") || "Requests",
                  pendingCount > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "ml-1 text-xs h-5 px-1.5", children: pendingCount })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "balance",
                className: "gap-2 text-xs sm:text-sm",
                "data-ocid": "leave.balance.tab",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Wallet, { className: "h-4 w-4" }),
                  t("leave.tabs.balance") || "Balance"
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "calendar",
                className: "gap-2 text-xs sm:text-sm",
                "data-ocid": "leave.calendar.tab",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CalendarDays, { className: "h-4 w-4" }),
                  t("leave.tabs.calendar") || "Calendar"
                ]
              }
            ),
            isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              TabsTrigger,
              {
                value: "types",
                className: "gap-2 text-xs sm:text-sm",
                "data-ocid": "leave.types.tab",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Settings2, { className: "h-4 w-4" }),
                  t("leave.tabs.types") || "Leave Types"
                ]
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "requests", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LeaveRequestsTable, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "balance", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LeaveBalanceTable, {}) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "calendar", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LeaveCalendar, {}) }),
          isAdmin && /* @__PURE__ */ jsxRuntimeExports.jsx(TabsContent, { value: "types", className: "mt-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LeaveTypesManager, {}) })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(ApplyLeaveModal, { open: applyOpen, onOpenChange: setApplyOpen })
      ]
    }
  );
}
export {
  LeavePage
};
