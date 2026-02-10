require("dotenv").config();
import Axios from "axios";
import * as Redis from "./../utils/redis/redis";
import config from "../config/config";
import { stringify } from "../utils/jsUtils";
/**
 * Sends asynchronous message to Google Chat
 * @return {Object} response
 */
export async function sendGoogleChatMessage(text) {
   try {
      let isEnable;
      const key = config.redis.webhookLog.key;
      let data = await Redis.get(key);
      if (data === null) {
         await Redis.set(key, JSON.stringify({ isActive: true }));
         isEnable = true;
      } else if (data) {
         data = JSON.parse(data);
         isEnable = data.isActive;
      }
      if (!isEnable) return;
      const url = process.env.WEBHOOK_URL;
      if (!url) {
         console.error("Webhook URL not found");
         return;
      }
      text = stringify(text);
      console.log("Logging to Chat WorkSpace (Message Length)", text.length);
      if (text.length > 30000) {
         // MAX_LIMIT  36000 bytes
         text = text.slice(0, 30000);
      }
      return await Axios.post(url, { text });
   } catch (err) {
      console.error(err, "ERROR While Logging to Chat WorkSpace");
   }
}
