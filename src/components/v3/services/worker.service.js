/**
 * @author Ankit Gupta
 * Worker Service
 * This service is responsible for creation of the worker pool.
 */

import workerpool from "workerpool";
import path from "path";
import * as Redis from "../utils/redis/redis.js";
import config from "../config/config.js";
import uuidv4 from "uuid/v4";

export const UUID = uuidv4();
export let PoolInstance = null;
const workerLockKey = config.redis.worker.lockKey;
const workerLockExpiry = config.redis.worker.expiry;
const { workerType, minWorkers, maxWorkers, workerTerminateTimeout, maxQueueSize } =
   config.workerPool || {};

/**
 * Starts the worker by creating a worker pool instance and processing the queue at regular intervals.
 *
 * This function creates a worker pool instance using a lock mechanism to prevent multiple instances from running simultaneously.
 * If the worker pool instance is not created, an error is thrown.
 *
 * Once the worker pool instance is created, it processes the queue every 1 second after the previous call completes.
 * The `asyncSetInterval` function ensures that the asynchronous function completes before the next interval.
 *
 * @throws {Error} If the worker pool instance is not created.
 */
export async function startWorker() {
   /**
    * Create Worker PoolInstance
    * Lock mechanism is used to prevent multiple instances of worker pool from running at the same time
    * @info : Lock mechanism is bypassed.
    */
   PoolInstance = await createPoolWithLock(true);

   if (!PoolInstance) {
      throw "Worker PoolInstance not created. Exiting";
   }

   try {
      /**
       * Process Queue call every 1 seconds after previous call completion
       * This `asyncSetInterval` Ensures async function completes
       */
      asyncSetInterval(500, async () => {
         console.info("Started ProcessQueue");
         return processQueue(PoolInstance);
      });

      // asyncSetInterval(1000, async () => {
      // const PoolInstance = await createPoolWithLock();

      // if (!PoolInstance) {
      //    console.info("Worker PoolInstance not created. retrying after 120 seconds");
      //    return sleep(120000); // sleep for  120 seconds
      // }

      // console.info("Worker Stats: ", PoolInstance.stats());

      //    return processQueue(PoolInstance);
      // });

      // setInterval(() => {
      //    console.log("Worker Stats: ", PoolInstance.stats());
      // }, 5000);
   } catch (error) {
      console.error("Error in starting worker: ", error);
   }
}

/**
 * Asynchronously creates a worker pool with a lock mechanism.
 *
 * This function attempts to acquire a lock using a specified key and UUID. If the lock is successfully acquired,
 * it creates a worker pool with specified configurations such as worker type, maximum workers, queue size, and
 * worker termination timeout. It also provides callback functions for worker creation and termination events.
 *
 * @async
 * @function createPoolWithLock
 * @param {boolean} [byPassLock=false] - A boolean value indicating whether to bypass the lock mechanism.
 * @returns {Promise<PoolInstance|null>} Returns the created worker pool instance if the lock is acquired, otherwise returns null.
 *
 */
async function createPoolWithLock(byPassLock = false) {
   // Check if PoolInstance already exists
   if (PoolInstance) return PoolInstance;

   // If PoolInstance not exists than acquire lock
   const lockAcquired = byPassLock
      ? byPassLock
      : await acquireLock(workerLockKey, UUID, workerLockExpiry);

   if (lockAcquired || byPassLock) {
      // Create worker pool
      PoolInstance = workerpool.pool(path.join(__dirname + "/../src/utils/workers/workers.js"), {
         workerType,
         minWorkers,
         maxWorkers,
         maxQueueSize,
         workerTerminateTimeout,
         onCreateWorker: (worker) => {
            console.log("Worker Created : ", worker, " Worker Stats: ", PoolInstance.stats());
         },
         onTerminateWorker: (code) => {
            console.log("Worker Terminated : ", code, " Worker Stats: ", PoolInstance.stats());
         },
      });

      return PoolInstance;
   } else console.error("Worker lock not acquired with UUID: ", UUID);
   return null;
}

/**
 * Release lock if acquired by the same instance
 * @param {RedisKey} key
 * @param {string} uuid
 * @returns {Promise<void>}
 */
export const releaseLock = async (key, uuid) => {
   if (!key || !uuid) {
      console.error("Key or UUID not provided");
      return;
   }

   const lockValue = await Redis.get(key);

   if (!lockValue) {
      console.error("Lock not found");
      return;
   }

   if (lockValue === uuid) {
      const res = await Redis.del(key);
      console.log("Lock released: ", res);
   } else {
      console.error("Lock not released. UUID mismatch");
   }
};

/**
 * Acquire lock for the key
 * @param {RedisKey} key
 * @param {string} uuid
 * @param {number} expire
 * @returns {Promise<boolean>}
 */
export const acquireLock = async (key, uuid, expire) => {
   if (!key || !uuid || !expire) {
      console.error("Key or UUID or expire not provided");
      return false;
   }

   try {
      const lockAcquired = await Redis.setnx(key, uuid);

      if (lockAcquired) {
         // Set expiration time for the lock to prevent deadlocks
         await Redis.expire(key, expire);
         console.log("Lock acquired");
         return true;
      }

      return false;
   } catch (e) {
      console.error(`Error in acquireLock with uuid :${uuid} `, e);
      return false;
   }
};

/**
 * Terminates the worker pool instance.
 * @param {object} poolInstance
 * @returns {Promise<void>}
 */
export async function terminatePool(poolInstance) {
   if (poolInstance) {
      console.log("Worker PoolInstance Terminating...");
      await poolInstance.terminate();
   } else {
      console.info("Worker PoolInstance not found");
   }
}

/**
 * Processes the queue by fetching an item from Redis and executing a worker pool instance.
 * If no item is found in the queue, the function sleeps for 120 seconds before returning.
 *
 * @param {object} PoolInstance - The worker pool instance used to process the queue.
 * @returns {Promise<void>} - A promise that resolves after processing the queue or sleeping for 120 seconds.
 */
const processQueue = async (PoolInstance) => {
   if (!PoolInstance) {
      console.error("Worker PoolInstance not found. Exiting ProcessQueue");
      return;
   }
   const itemStr = await Redis.lPop(config.redis.extractCSS.key);
   const item = itemStr ? JSON.parse(itemStr) : null;
   if (!item) {
      const { pendingTasks, activeTasks } = PoolInstance.stats();
      if (pendingTasks === 0 && activeTasks === 0) await terminatePool(PoolInstance);
      console.info("No item in queue. Sleeping for 120 seconds");
      return sleep(120000); // sleep for  120 seconds
   }

   try {
      if (item?.redisKey) {
         PoolInstance.exec("inlineCss", [item], {
            on: (payload) => {
               console.log("Worker Event: ", payload);
            },
         })
            .then((inlined) => {
               if (inlined) {
                  Redis.setWithExpiry(item.redisKey, inlined, config.redis.htmls.expiry).then(
                     (res) => {
                        console.log("Redis Key Set: ", res);
                     }
                  );
               }
            })
            .catch((e) => {
               console.error("Process Queue Worker Error: ", e);
            });
         console.info("Worker Stats: In processQueue ", PoolInstance.stats());
      }
   } catch (error) {
      console.error("Error in processing queue: ", error);
   }
};

/**
 * Executes an asynchronous callback function at specified intervals.
 * It ensures that the callback function completes before scheduling the next execution.
 *
 * @param {number} time - The interval time in milliseconds.
 * @param {Function} callBack - The asynchronous callback function to be executed.
 * @returns {Promise<void>}
 */
export const asyncSetInterval = async (time, callBack) => {
   setTimeout(async () => {
      await callBack(); // Ensures async function completes
      asyncSetInterval(time, callBack); // Recursively schedules the next execution
   }, time);
};

export function sleep(ms) {
   return new Promise((resolve) => setTimeout(resolve, ms));
}
