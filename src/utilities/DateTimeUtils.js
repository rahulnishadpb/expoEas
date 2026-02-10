import moment from 'moment';

export const TIME_FORMAT1 = 'DD/MM/YYYY';
export const TIME_FORMAT2 = 'MM/DD/YYYY';
export const TIME_FORMAT3 = 'YYYY-MM-DD';
export const TIME_FORMAT4 = 'DD-MM-YYYY';
export const TIME_FORMAT5 = 'DD MMM YYYY';
export const TIME_FORMAT6 = 'ddd';
export const TIME_FORMAT7 = 'h:mm A';
export const TIME_FORMAT8 = 'k'; // 1 to 24
export const TIME_FORMAT9 = 'DD MMM YYYY H:mm:ss'; // 0 to 23
export const TIME_FORMAT10 = 'YYYY-MM-DD HH:mm:ss';
export const TIME_FORMAT11 = 'YYYY-MM-DDTHH:mm:ss.SSSZ';
export const TIME_FORMAT12 = 'H';


export const TIME_FORMAT13 = 'DD MMM, YYYY';
export const TIME_FORMAT14 = 'HH:mm';
export const TIME_FORMAT15 = 'DD MMM YYYY, HH:mm A';
export const TIME_FORMAT16 = 'DD MMM, YYYY';
/**
 * Date Time Utils
 */
class DateTimeUtils {
  /**
   * Get current date
   * @param {*} format
   */
  static getCurrentDate(format) {
    return moment().format(format);
  }
  /**
   * Format time using format
   * @param {*} date
   * @param {*} format
   */
  static formatTime(date, format) {
    return moment(date).format(format);
  }

  /**
   *
   * @param {*} dateStr
   */
  static toTimeStamp(dateStr) {
    return moment(dateStr).valueOf();
  }

  /**
   *
   * @param {*} firstDate
   * @param {*} secondData
   * @param {  } scope  @enum 'day', 'month', or 'year'
   */
  static isSame(firstDate, secondDate, scope) {
    return moment(firstDate).isSame(secondDate, scope);
  }

  /**
   * Format datetime from one format to another.
   * @param {*} date
   * @param {*} dateFormat
   * @param {*} toFormat
   */
  static formatDateTime(date, dateFormat, toFormat) {
    return moment(date, dateFormat).format(toFormat);
  }

  /**
   * Format datetime from one format to another.
   * @param {*} date
   * @param {*} dateFormat
   * @param {*} toFormat
   */
  static formatDateTimeStrict(date, dateFormat) {
    return moment(date, dateFormat, true);
  }

  static addDaysInDate(date, days, dateFormat, toFormat) {
    return moment(date, dateFormat)
      .add(days, 'days')
      .format(toFormat);
  }

  /**
   * Format time in ms
   * @param {*} date
   * @param {*} format
   */
  static formtTimeInMs(date) {
    const formatTime = moment(date).format();
    return new Date(formatTime).getMilliseconds();
  }

  static getRelativeDateTime(dateTime) {
    return moment(dateTime).fromNow();
  }

  static getMinuteBetween(time1, time2) {
    const diffMs = time2 - time1;
    const diffMins = Math.round(((diffMs % 86400000) % 3600000) / 60000); // minutes
    return diffMins;
  }

  /**
   * Get current year
   */
  static getCurrentYear() {
    const currentDate = new Date();
    return currentDate.getFullYear();
  }

  static getCurrentDateTime() {
    return moment().format();
  }

  static addDayInDate(date, days, formatTime) {
    return moment(date)
      .add(days, 'days')
      .format(formatTime);
  }

  static addHoursInDate(date, hours, formatTime) {
    return moment(date)
      .add(hours, 'hours')
      .format(formatTime);
  }

  static checkDateIsPastDate(date, format) {
    let inputDate = moment(date, format, true);
    if (!inputDate.isValid()) {
      return false;
    }
    inputDate = inputDate.format(format);
    const minDate = moment().format(format);
    const isValid = moment(inputDate).isSameOrAfter(minDate);
    return isValid;
  }

  static getStaticMonths() {
    return [
      {id: 0, name: 'Jan'},
      {id: 1, name: 'Feb'},
      {id: 2, name: 'Mar'},
      {id: 3, name: 'Apr'},
      {id: 4, name: 'May'},
      {id: 5, name: 'Jun'},
      {id: 6, name: 'Jul'},
      {id: 7, name: 'Aug'},
      {id: 8, name: 'Sep'},
      {id: 9, name: 'Oct'},
      {id: 10, name: 'Nov'},
      {id: 11, name: 'Dec'},
    ];
  }

  /* Get months.
   * @param {*} year
   */
  static getMonths(year) {
    let months = DateTimeUtils.getStaticMonths();
    if (year && year.name) {
      const d = new Date();
      if (d.getFullYear() == year.name) {
        return months.filter((month, index) => {
          return month.id <= d.getMonth();
        });
      }
    }
    return months;
  }

  /* Get month.
   * @param {*} id
   */
  static getMonth(id) {
    let months = DateTimeUtils.getStaticMonths();
    return months.filter((month, index) => {
      return month.id === id;
    });
  }

  /**
   * Get years.
   * @param {*} minYear
   * @param {*} maxYear
   */
  static getYears(minYear, maxYear) {
    let years = [];
    if (minYear && maxYear && maxYear.includes('CURRENT_YEAR')) {
      const d = new Date();
      maxYear = d.getFullYear();
      let i = 0;
      while (minYear <= maxYear) {
        years.push({id: i, name: `${minYear}`});
        minYear++;
        i++;
      }
    } else if (minYear && maxYear) {
      let i = 0;
      while (minYear <= maxYear) {
        years.push({id: i, name: `${minYear}`});
        minYear++;
        i++;
      }
    } else {
      return DateTimeUtils.getCurrentYear();
    }
    return years;
  }

  static getCurrentYear() {
    const d = new Date();
    return [{id: 0, name: `${d.getFullYear()}`}];
  }

  /**
   * Get year.
   * @param {*} minYear
   * @param {*} maxYear
   * @param {*} selectedYear
   */
  static getYear(minYear, maxYear, selectedYear) {
    let years = DateTimeUtils.getYears(minYear, maxYear);
    return years.filter(year => {
      return year.name == selectedYear;
    });
  }

  /**
   * Calculates the difference in years between the current year and a given date.
   * @param {string} date - The date string in 'DD/MM/YYYY' format.
   * @returns {number} The difference in years.
   */
  static getCurrentYearDifference(date) {
    const diff = new Date().getFullYear() - moment(date, 'DD/MM/YYYY').year();
    return diff;
  }

  /**
   * Compares a given date with minimum and maximum dates.
   * Returns a value indicating if the date is within the range.
   * @param {string} date - The date string in 'DD/MM/YYYY' format.
   * @param {string} minDate - The minimum date string in 'DD/MM/YYYY' format (optional).
   * @param {string} maxDate - The maximum date string in 'DD/MM/YYYY' format (optional).
   * @returns {number} A value indicating the comparison result.
   */
  static getDateComparison(date, minDate, maxDate) {
    const diffFromMin = minDate
      ? moment(date, 'DD/MM/YYYY').diff(moment(minDate, 'DD/MM/YYYY'), 'days')
      : 1;
    const diffFromMax = maxDate
      ? moment(maxDate, 'DD/MM/YYYY').diff(moment(date, 'DD/MM/YYYY'), 'days')
      : 1;

    return diffFromMin * diffFromMax;
  }


}

export default DateTimeUtils;
