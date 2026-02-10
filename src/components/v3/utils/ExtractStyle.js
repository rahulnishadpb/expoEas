/**
 * @author Ankit Gupta
 * ExtractStyle class
 * Extracts the style tag from the html string
 */

class ExtractStyle {
   #style = []; // Private field

   constructor(value) {
      if (!(this instanceof ExtractStyle)) {
         throw new Error("ExtractStyle must be instantiated using 'new'");
         // return new ExtractStyle();
      }
      if (value) {
         if (Array.isArray(value)) {
            this.#style = value;
         } else {
            throw new Error("ExtractStyle constructor expects an array");
         }
      }
   }

   get length() {
      return this.#style.length;
   }

   /**
    *
    * @param {string} style
    * @returns
    */
   pushStyle(style) {
      this.#style.push(style);
      return this;
   }

   /**
    *
    * @returns {Array} Returns an array of style strings
    */
   getStyle() {
      // console.log(this.#style);
      return [...this.#style];
   }

   /**
    *
    * @param {array} data
    * @returns {array} Returns the data after removing style tags
    */
   extract(data = []) {
      const regex = /<style.*?>(.*?)<\/style.*?>/gs;

      let jsonString = JSON.stringify(data, (key, value) => {
         if (typeof value === "string") {
            return value.replace(regex, (match, content) => {
               this.pushStyle(content);
               return ""; // Remove the style tag content
            });
         }
         return value;
      });

      return JSON.parse(jsonString);
   }
}

export default ExtractStyle;
