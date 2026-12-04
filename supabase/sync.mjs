// Local owner-only CLI: deliberately not part of the unauthenticated browser demo.
import fs from 'node:fs/promises';
const url=process.env.SUPABASE_URL, key=process.env.SUPABASE_PUBLISHABLE_KEY, token=process.env.SUPABASE_USER_ACCESS_TOKEN;
if(url!=='https://hnuepwpcnrprzkzhelgc.supabase.co'||!key||!token)throw Error('Configure isolated project and authenticated owner token locally');
const [action,file]=process.argv.slice(2);
const headers={apikey:key,Authorization:'Bearer '+token,'Content-Type':'application/json',Prefer:'return=representation'};
let options={headers,signal:AbortSignal.timeout(10000)};
if(action==='save'){let raw=await fs.readFile(file,'utf8');if(raw.length>200000)throw Error('Report too large');let payload=JSON.parse(raw);if(payload.synthetic!==true||payload.product!=='Takar')throw Error('Synthetic product report only');options.method='POST';options.body=JSON.stringify({payload});}else if(action!=='list')throw Error('Use list or save <synthetic-report.json>');
let r=await fetch(url+'/rest/v1/takar_reports'+(action==='list'?'?select=id,created_at&order=created_at.desc&limit=50':''),options);if(!r.ok)throw Error('Supabase request failed: '+r.status);console.log(await r.json());
