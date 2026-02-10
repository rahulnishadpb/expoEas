/**
 * Product Category Gradient Colors Configuration
 * Centralized gradient color definitions for different product categories
 */

export const PRODUCT_GRADIENTS = {
  CAR: {
    label: 'Car',
    colors: [
      'rgba(254, 219, 156, 0.50)', // Light orange
      'rgba(244, 195, 122, 0.5)', // Medium orange
      'rgba(255, 183, 73, 0.5)', // Dark orange
    ],
    keywords: ['car', 'vehicle', 'auto'],
  },

  BIKE: {
    label: 'Bike',
    colors: [
      'rgba(156, 219, 254, 0.50)', // Light cyan
      'rgba(122, 195, 244, 0.5)', // Medium cyan
      'rgba(73, 183, 255, 0.5)', // Dark cyan
    ],
    keywords: ['bike', 'motorcycle', 'motorbike'],
  },

  TERM: {
    label: 'Term',
    colors: [
      'rgba(201, 223, 254, 0.50)', // Light blue (0%)
      'rgba(204, 224, 249, 0.5)', // Medium blue (58.1%)
      'rgba(114, 176, 255, 0.50)', // Dark blue (100%)
    ],
    keywords: ['term life', 'term insurance', 'term'],
  },

  HEALTH: {
    label: 'Health',
    colors: [
      'rgba(200, 178, 254, 0.50)', // Light purple (0%)
      'rgba(154, 119, 249, 0.50)', // Dark purple (100%)
    ],
    keywords: ['health', 'medical'],
  },

  HOME: {
    label: 'Home',
    colors: [
      'rgba(254, 201, 201, 0.50)', // Light red (0%)
      'rgba(255, 125, 125, 0.50)', // Medium red (50%)
      'rgba(255, 114, 114, 0.50)', // Dark red (100%)
    ],
    keywords: ['home', 'property', 'house'],
  },

  TRAVEL: {
    label: 'Travel',
    colors: [
      'rgba(201, 254, 201, 0.50)', // Light green (0%)
      'rgba(208, 248, 208, 0.5)', // Medium green (50%)
      'rgba(114, 255, 114, 0.50)', // Dark green (100%)
    ],
    keywords: ['travel', 'trip'],
  },

  INVESTMENT: {
    label: 'Investment',
    colors: [
      'rgba(254, 254, 201, 0.50)', // Light yellow (0%)
      'rgba(229, 229, 211, 0.5)', // Medium yellow (50%)
      'rgba(255, 255, 114, 0.50)', // Dark yellow (100%)
    ],
    keywords: ['investment', 'mutual', 'fund'],
  },

  BUSINESS: {
    label: 'Business',
    colors: [
      'rgba(201, 201, 254, 0.50)', // Light indigo (0%)
      'rgba(203, 203, 243, 0.5)', // Medium indigo (50%)
      'rgba(114, 114, 255, 0.50)', // Dark indigo (100%)
    ],
    keywords: ['business', 'commercial'],
  },

  DEFAULT: {
    label: 'Other',
    colors: [
      'rgba(201, 201, 201, 0.50)', // Light gray (0%)
      'rgba(203, 199, 199, 0.5)', // Medium gray (50%)
      'rgba(114, 114, 114, 0.50)', // Dark gray (100%)
    ],
    keywords: [],
  },
};

/**
 * Get product category gradient based on product name and issue name
 * @param {string} productName - The product name
 * @param {string} issueName - The issue name
 * @returns {Object} - Object containing label and colors
 */
export const getProductGradient = (productName = '', issueName = '') => {
  const searchText = `${productName} ${issueName}`.toLowerCase();

  // Priority order: Check more specific categories first
  // This ensures "Health Insurance" matches HEALTH before TERM
  const priorityOrder = [
    'HEALTH',
    'CAR',
    'BIKE',
    'HOME',
    'TRAVEL',
    'INVESTMENT',
    'BUSINESS',
    'TERM',
  ];

  // First, check priority categories
  for (const categoryKey of priorityOrder) {
    const config = PRODUCT_GRADIENTS[categoryKey];
    if (!config) {
      continue;
    }

    const hasMatch = config.keywords.some(keyword =>
      searchText.includes(keyword.toLowerCase()),
    );

    if (hasMatch) {
      return {
        label: config.label,
        colors: config.colors,
      };
    }
  }

  // Then check remaining categories (if any)
  for (const [key, config] of Object.entries(PRODUCT_GRADIENTS)) {
    if (key === 'DEFAULT' || priorityOrder.includes(key)) {
      continue;
    }

    const hasMatch = config.keywords.some(keyword =>
      searchText.includes(keyword.toLowerCase()),
    );

    if (hasMatch) {
      return {
        label: config.label,
        colors: config.colors,
      };
    }
  }

  // Return default if no match found
  return {
    label: PRODUCT_GRADIENTS.DEFAULT.label,
    colors: PRODUCT_GRADIENTS.DEFAULT.colors,
  };
};

/**
 * Continue Card Gradient Colors Configuration
 * Product-specific gradients for ContinueCard component
 * Includes border gradients and background overlay gradients
 */
export const CARD_GRADIENTS = {
  CAR: {
    label: 'Car',
    background: [
      'rgba(254, 201, 201, 0.5)', // 0%
      'rgba(255, 125, 125, 0.5)', // 50%
      'rgba(255, 114, 114, 0.5)', // 100%
    ],
  },
  BIKE: {
    label: 'Bike',
    background: [
      'rgba(254, 201, 201, 0.5)', // 0%
      'rgba(255, 125, 125, 0.5)', // 50%
      'rgba(255, 114, 114, 0.5)', // 100%
    ],
  },
  HEALTH: {
    label: 'Health',
    background: [
      'rgba(201, 201, 201, 0.5)', // 0%
      'rgba(203, 199, 199, 0.5)', // 50%
      'rgba(114, 114, 114, 0.5)', // 100%
    ],
  },
  TRAVEL: {
    label: 'Travel',
    background: [
      'rgba(254, 201, 201, 0.5)', // 0%
      'rgba(227, 118, 118, 0.5)', // 50%
      'rgba(255, 114, 114, 0.5)', // 100%
    ],
  },
  TERM: {
    label: 'Term',
    background: [
      'rgba(201, 201, 201, 0.5)', // 0%
      'rgba(203, 199, 199, 0.5)', // 50%
      'rgba(114, 114, 114, 0.5)', // 100%
    ],
  },
  INVESTMENT: {
    label: 'Investment',
    background: [
      'rgba(201, 201, 201, 0.5)', // 0%
      'rgba(203, 199, 199, 0.5)', // 50%
      'rgba(114, 114, 114, 0.5)', // 100%
    ],
  },
  HOME: {
    label: 'Home',
    background: [
      'rgba(201, 201, 201, 0.5)', // 0%
      'rgba(203, 199, 199, 0.5)', // 50%
      'rgba(114, 114, 114, 0.5)', // 100%
    ],
  },
  BUSINESS: {
    label: 'Business',
    background: [
      'rgba(201, 201, 201, 0.5)', // 0%
      'rgba(203, 199, 199, 0.5)', // 50%
      'rgba(114, 114, 114, 0.5)', // 100%
    ],
  },
  DEFAULT: {
    label: 'Other',
    background: [
      'rgba(254, 201, 201, 0.5)', // 0%
      'rgba(255, 125, 125, 0.5)', // 50%
      'rgba(255, 114, 114, 0.5)', // 100%
    ],
  },
};

/**
 * Get card gradient colors based on countryProductId
 * @param {number} countryProductId - The country product ID
 * @returns {Object} - Object containing border and background gradient colors
 */
export const getCardGradientColors = countryProductId => {
  const typeMap = {
    1: 'CAR',
    2: 'TRAVEL',
    3: 'HEALTH',
    4: 'INVESTMENT',
    5: 'TERM',
    6: 'BIKE',
    14: 'HOME',
  };

  const productType = typeMap[countryProductId] || 'DEFAULT';
  const gradientConfig = CARD_GRADIENTS[productType] || CARD_GRADIENTS.DEFAULT;

  return {
    background: gradientConfig.background,
  };
};

/**
 * Get card background color based on countryProductId or index
 * @param {number} countryProductId - The country product ID
 * @param {number} index - The card index (optional, for alternating colors)
 * @returns {string} - Background color hex code
 */
export const getCardBackgroundColor = (countryProductId, index = 0) => {
  // Color mapping based on product type
  const colorMap = {
    1: '#F0857D', // CAR - pink/coral
    2: '#ABBED1', // TRAVEL - blue/gray
    3: '#FFD596', // HEALTH - pink/coral
    4: '#84DFC1', // INVESTMENT - blue/gray
    5: '#84DFC1', // TERM - pink/coral
    6: '#F0857D', // BIKE - blue/gray
    14:'#FFD596', // HOME - pink/coral
  };

  // If countryProductId exists in map, use it
  if (colorMap[countryProductId]) {
    return colorMap[countryProductId];
  }

  // Otherwise, alternate based on index
  return index % 2 === 0 ? '#F0857D' : '#ABBED1';
};
