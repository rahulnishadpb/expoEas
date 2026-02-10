/**
 * Utility class for data formatting.
 */
export default class FormatUtils {
  /**
   * Format number currency.
   * @param {*} num
   */
  static isTimeInRange = (startHour, startMinute, endHour, endMinute) => {
    // Get current time in IST
    const now = new Date();
    const currentTimeIST = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
  
    const startTime = new Date(currentTimeIST);
    startTime.setHours(startHour, startMinute, 0, 0);
  
    const endTime = new Date(currentTimeIST);
    endTime.setHours(endHour, endMinute, 0, 0);
  
    // If endHour is less than startHour, it means the range crosses midnight, so move endTime to the next day
    if (endHour < startHour || (endHour === startHour && endMinute < startMinute)) {
      endTime.setDate(endTime.getDate() + 1);
    }
    
    return currentTimeIST >= startTime && currentTimeIST <= endTime;
  };
  static formatNumber(num = '') {
    return num?.toString().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,');
  }
  static formatter = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

  static roundOffPremium(price) {
    return FormatUtils.formatNumber(Math.round(price));
  }
}