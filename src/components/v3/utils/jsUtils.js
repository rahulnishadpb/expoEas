// import _ from 'lodash';

/**
 * Recursively clones an object or array.
 *
 * @param {Object|Array} obj - The object or array to clone.
 * @return {Object|Array} A deep clone of the input object or array.
 */
const cloneDeep = (obj) => {
   let newObj, i;
   if (typeof obj !== "object" || !obj) {
      return obj;
   }
   // clone Array
   if ("[object Array]" === Object.prototype.toString.apply(obj)) {
      newObj = [];
      for (i = 0; i < obj.length; i += 1) {
         newObj[i] = cloneDeep(obj[i]);
      }
      return newObj;
   }

   // clone Object
   newObj = {};
   for (i in obj) {
      if (obj.hasOwnProperty(i)) {
         newObj[i] = cloneDeep(obj[i]);
      }
   }
   return newObj;
};

/*
 * Checks if `value` is `null` or `undefined`.
 */
const isNil = (value) => {
   return value == null;
};

/* Helper function to check is is value is Empty
 * This will return true for following cases:
 * {}, [], "", undefined, null
 */
const isEmpty = (value) => {
   return (
      value === undefined ||
      value === null ||
      (typeof value === "object" && Object.keys(value).length === 0) ||
      (typeof value === "string" && value.trim().length === 0)
   );
};

/*
 * isString('abc')      // => true
 *
 * isString(1)          // => false
 */
const isString = (value) => {
   const type = typeof value;
   return type === "string";
};

/** groups array's items by criteria
 * @param {Array} arr
 * @param {String} criteria
 * @returns {Object}
 */
const groupBy = (arr, criteria) => {
   const newObj = arr.reduce(function (acc, currentValue) {
      if (!acc[currentValue[criteria]]) {
         acc[currentValue[criteria]] = [];
      }
      acc[currentValue[criteria]].push(currentValue);
      return acc;
   }, {});
   return newObj;
};

/**
 * Returns an array of unique elements from the given array `arr` based on the provided `iteratee` function.
 *
 * @param {Array} arr - The input array from which unique elements are to be extracted.
 * @param {Function} iteratee - The function used to map each element of the array to a unique value.
 * @return {Array} - An array of unique elements extracted from the input array.
 */
const uniqBy = (arr, iteratee) => {
   let uniques = [];
   for (let a of arr) {
      const mappedUniques = uniques.map(iteratee);
      if (!mappedUniques.includes(iteratee(a))) {
         uniques.push(a);
      }
   }
   return uniques;
};

/**
 * throttle fucntion excuation
 * @param {function} func callback
 * @param {number} limit In ms
 * @returns
 */
const throttle = (func, limit = 0) => {
   let inThrottle = false;
   return function () {
      if (!inThrottle) {
         func.apply(this, arguments);
         inThrottle = true;

         setTimeout(function () {
            inThrottle = false;
         }, limit);
      }
   };
};

/**
 * debounce function excuation
 * @param {function} func
 * @param {number} wait in ms
 * @param {boolean} immediate invoke callback immediate
 * @returns
 */
const debounce = (func, wait = 0, immediate) => {
   let timeout;
   return function executedFunction(...args) {
      let later = function () {
         timeout = null;
         if (!immediate) func(...args);
      };

      let callNow = immediate && !timeout;

      clearTimeout(timeout);

      timeout = setTimeout(later, wait);

      if (callNow) func(...args);
   };
};

/**
 * @note Handled Circular Structures
 * Serializes an object into a JSON string.
 *
 * @param {Object} obj - The object to be serialized.
 * @return {string} The JSON string representation of the object.
 */
const stringify = (obj) => {
   const replacerFunc = () => {
      /**
       * keep track of already visited objects by keeping its reference
       * ref : https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/WeakSet
       */
      const _ref = new WeakSet();
      return (key, value) => {
         if (typeof value === "object" && value !== null) {
            if (_ref.has(value)) {
               return;
            }
            _ref.add(value);
         }
         return value;
      };
   };

   return JSON.stringify(obj, replacerFunc(), 2);
};

/**
 * Creates a closure that limits the execution of a function to a maximum of three times.
 *
 * @param {function} func - The function to be executed within the closure.
 * @return {function|null} - A new function that executes the original function up to three times. Returns null if the function has been executed more than three times.
 */
function countClosure(func = () => null, limit = 3) {
   let count = 0;
   return function () {
      if (count >= limit) {
         console.error("Func has been executed more than 3 times");
         return null;
      }
      count++;
      return func.apply(this, arguments);
   };
}

/**
 * replaceSlashButNotAtEdges
 * @param {string} str
 * @returns {string}
 */
function replaceSlashButNotAtEdges(str) {
   if (!str.includes("/")) {
      return str;
   }

   let firstChar = "";
   let lastChar = "";
   if (str.startsWith("/")) {
      firstChar = "/";
      str = str.substring(1);
   }
   if (str.endsWith("/")) {
      lastChar = "/";
      str = str.slice(0, -1);
   }

   str = str.replace(/\//g, "-");

   return firstChar + str + lastChar;
}

function castPath(path) {
   return path
      ? path
           .replace(/(\[(\d)\])/g, ".$2")
           .replace(/^\./, "")
           .split(".")
      : [];
}

/**
 * Retrieves the value at a given path of an object. If the resolved value is undefined, the defaultValue is returned in its place.
 * Handles arrays, objects, and any nested combination of the two.
 * @param {Object} obj - The object to query.
 * @param {string} path - The path of the property to get. (ex: 'a.b[0].c')
 * @param {*} [defaultValue] - The value returned if the resolved value is undefined.
 * @returns {*} Returns the resolved value or the defaultValue if the resolved value is undefined.
 */
function get(obj, path, defaultValue) {
   if (isNil(obj) || typeof path !== "string") return defaultValue;
   const keys = castPath(path);
   if (!Array.isArray(keys) || keys.length === 0) return defaultValue;
   let result = obj;
   for (let key of keys) {
      result = result ? result[key] : undefined;
      if (result === undefined) {
         return defaultValue;
      }
   }
   return result;
}

/**
 * Sets the value at a given path of an object. If a portion of the path doesn't exist, it's created.
 * Handles arrays, objects, and any nested combination of the two.
 * @param {Object} obj - The object to modify.
 * @param {string} path - The path of the property to set. (ex: 'a.b[0].c')
 * @param {*} value - The value to set.
 * @param {boolean} [createPath=false] - If true, any portion of the path that doesn't exist will be created.
 * @returns {Object} Returns the modified object.
 */
function set(obj, path, value, createPath = false) {
   if (isNil(obj) || typeof path !== "string") return obj;
   const keys = castPath(path);
   if (!Array.isArray(keys) || keys.length === 0) return obj;
   let tempObj = obj;
   for (let i = 0; i < keys.length; i++) {
      const key = keys[i];
      if (i === keys.length - 1) {
         tempObj[key] = value;
      } else {
         if (isNil(tempObj[key])) {
            if (!createPath) return obj; // if createPath is false, return the original object
            tempObj[key] = isNaN(keys[i + 1]) ? {} : [];
         }
         tempObj = tempObj[key];
      }
   }
   return obj;
}

module.exports = {
   cloneDeep,
   isEmpty,
   isNil,
   isString,
   groupBy,
   uniqBy,
   debounce,
   throttle,
   stringify,
   countClosure,
   replaceSlashButNotAtEdges,
   get,
   set,
};
