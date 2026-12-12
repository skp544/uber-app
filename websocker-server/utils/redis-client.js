import redis from "redis";

const redisClient = redis.createClient();

redisClient.on("connect", () => {
  console.log("Connected to redis");
});

redisClient.on("error", (err) => {
  console.log("redis connection error", err);
});

redisClient.connect();

export default redisClient;
