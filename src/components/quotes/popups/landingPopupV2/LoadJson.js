// Import JSON files individually
import json1 from '../landingPopupV2/json/1.json';
import json3 from './json/3.js';
import json4 from '../landingPopupV2/json/4.js';
import json4Income from '../landingPopupV2/json/4_income.js';
import json41 from '../landingPopupV2/json/41.json';
import json5 from '../landingPopupV2/json/5.js';
import json50 from '../landingPopupV2/json/50.json';
import json56 from '../landingPopupV2/json/56.js';
import json58 from '../landingPopupV2/json/58.js';

// Static mapping for all JSON files
const jsonFiles = {
  1: json1,
  3: json3,
  4: json4,
  '4_income': json4Income,
  41: json41,
  5: json5,
  50: json50,
  56: json56,
  58: json58,
};

export const lazyLoadJson = async (id, callback) => {
  let json = null;
  try {
      json = jsonFiles[id];
      if (!json) {
          console.log(`JSON file with id ${id} not found`);
      }
    } catch (error) {
      console.log('Error loading JSON:', error);
  } finally {
      if (callback) {
          callback(json);
      }
  }

  return json;
};