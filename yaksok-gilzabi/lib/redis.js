//const URL = process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL;
//const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN;

//module.exports = async function redis(...cmd) {
//  const r = await fetch(URL, {
//    method: 'POST',
//    headers: { Authorization: 'Bearer ' + TOKEN },
 //   body: JSON.stringify(cmd),
//  });
//  const j = await r.json();
//  if (j.error) throw new Error(j.error);
//  return j.result;
//};
const env = process.env;
const find = (re) => {
  const k = Object.keys(env).find((n) => re.test(n) && env[n]);
  return k ? env[k] : undefined;
};
const URL = find(/(UPSTASH_REDIS_REST_URL|KV_REST_API_URL)$/);
const TOKEN = find(/(UPSTASH_REDIS_REST_TOKEN|KV_REST_API_TOKEN)$/);

module.exports = async function redis(...cmd) {
  if (!URL || !TOKEN) throw new Error('Redis env vars not found');
  const r = await fetch(URL, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + TOKEN },
    body: JSON.stringify(cmd),
  });
  const j = await r.json();
  if (j.error) throw new Error(j.error);
  return j.result;
};
