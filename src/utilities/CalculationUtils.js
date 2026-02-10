/**
 * Utility class for financial and mathematical calculations.
 */
export default class CalculationUtils {
  static calculateMaturityValue(rates, investmentDetails) {
    const {
      growthRatePercentage,
      amcPercentage = 0,
      amcValue = 0,
      allocationChargePercentage = 0,
    } = rates;

    let {investmentTerm, withdrawalTerm, yearlyInvestmentAmount} =
      investmentDetails;
    let yearlyCalculationResult = {};
    let totalInvestment = 0;
    let estimatedReturn = 0;
    for (let currentYear = 1; currentYear <= withdrawalTerm; currentYear++) {
      let amcCalculatedValue = 0;

      let yearResultSet = {
        grossStartValue: 0,
        netStartValue: 0,
        growthValue: 0,
        grossFundValue: 0,
        adminCharges: 0,
        overallGrowthValue: 0,
      };

      if (currentYear > investmentTerm) {
        yearlyInvestmentAmount = 0;
        yearResultSet.netInvestmentAmount = 0;
      } else {
        yearResultSet.netInvestmentAmount =
          yearlyInvestmentAmount -
          (allocationChargePercentage * yearlyInvestmentAmount) / 100;
      }

      if (currentYear == 1) {
        // for the first year
        yearResultSet.grossStartValue = yearResultSet.netInvestmentAmount;
      } else {
        // for consecutive years
        yearResultSet.grossStartValue =
          yearResultSet.netInvestmentAmount +
          yearlyCalculationResult[currentYear - 1]?.overallGrowthValue;
      }

      yearResultSet.netStartValue = yearResultSet.grossStartValue;
      yearResultSet.growthValue =
        (yearResultSet.netStartValue * growthRatePercentage) / 100;
      yearResultSet.grossFundValue =
        yearResultSet.netStartValue + yearResultSet.growthValue;

      if ((yearResultSet.grossFundValue * amcPercentage) / 100 < amcValue) {
        amcCalculatedValue = amcValue;
      } else {
        amcCalculatedValue =
          (yearResultSet.grossFundValue * amcPercentage) / 100;
      }

      yearResultSet.overallGrowthValue =
        yearResultSet?.grossFundValue - amcCalculatedValue;

      yearlyCalculationResult[currentYear] = yearResultSet;
      estimatedReturn = estimatedReturn + yearResultSet.growthValue;
      totalInvestment = totalInvestment + yearResultSet.netInvestmentAmount;
    }
    return {
      estimatedReturn,
      totalInvestment,
      maturityValue:
        yearlyCalculationResult[withdrawalTerm]?.overallGrowthValue,
    };
  }

  static calculateFlatRate(loanAmount, rateOfInterest, loanTenure) {
    //loanTenure in months
    loanAmount = parseInt(loanAmount, 10);
    rateOfInterest = parseFloat(rateOfInterest, 10);
    loanTenure = parseInt(loanTenure, 10);

    let flatTable = [],
      totalInterest = 0;
    let j = 0;

    for (let m = 1; m <= loanTenure; m++) {
      let emiNo = m,
        flatBalance;
      let periodicFlatInterest = (loanAmount * rateOfInterest) / 100 / 12;
      let flatRateEmi =
        (parseInt(loanAmount, 10) +
          parseInt(loanAmount * rateOfInterest * (loanTenure / 12), 10) / 100) /
        loanTenure;
      let flatBase = flatRateEmi - periodicFlatInterest;

      if (j == 0) {
        flatBalance = loanAmount - flatBase;
      } else {
        flatBalance = flatTable[j - 1].flatBalance - flatBase;
      }

      flatTable.push({
        emiNo: emiNo,
        flatEmi: flatRateEmi,
        flatInterest: periodicFlatInterest,
        flatBase: flatBase,
        flatBalance: flatBalance,
      });
      j++;
    }

    flatTable.map((v, i) => {
      totalInterest = totalInterest + v.flatInterest;
    });

    return parseInt(totalInterest, 10);
  }

  static calculateReducedBalance(loanAmount, rateOfInterest, loanTenure) {
    //loanTenure in months
    loanAmount = parseInt(loanAmount, 10);
    rateOfInterest = parseFloat(rateOfInterest, 10);
    loanTenure = parseInt(loanTenure, 10);

    let loanTable = [],
      interest,
      base,
      balance,
      totalInterest = 0;
    let i = 0;

    for (let m = 1; m <= loanTenure; m++) {
      let emiNo = m;
      let periodicRate = rateOfInterest / (100 * 12);
      let emiValue =
        (loanAmount * periodicRate * Math.pow(1 + periodicRate, loanTenure)) /
        (Math.pow(1 + periodicRate, loanTenure) - 1);

      if (i == 0) {
        interest = periodicRate * loanAmount;
      } else {
        interest = periodicRate * loanTable[i - 1].balance;
      }

      base = emiValue - interest;

      if (i == 0) {
        balance = loanAmount - base;
      } else {
        balance = loanTable[i - 1].balance - base;
      }

      loanTable.push({
        emiNo: emiNo,
        emi: emiValue,
        interest: interest,
        base: base,
        balance: balance,
      });
      i++;
    }

    loanTable.map((v, i) => {
      totalInterest = totalInterest + v.interest;
    });

    return parseInt(totalInterest, 10);
  }

  /**
   * Calculates the total referral premium from referral plan details.
   * @param {object} referralPlanDetails - Object containing referral plan details.
   * @returns {string} The total referral premium, formatted to two decimal places.
   */
  static getReferralPremium(referralPlanDetails) {
    let referralPremium = 0;
    if (referralPlanDetails) {
      Object.keys(referralPlanDetails)?.forEach(key => {
        const payableAmount = referralPlanDetails[key]?.payableAmount;
        if (payableAmount) {
          referralPremium = referralPremium + payableAmount.id;
        }
      });
    }
    return referralPremium.toFixed(2);
  }


  static calculateCarAge(modelYear) {
    const currentYear = new Date().getFullYear();
    const carAge = currentYear - parseInt(modelYear?.id, 10);
    return carAge;
  }

}