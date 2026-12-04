import c from '../src/config.mjs';import {evaluate} from '../src/engine.mjs';
// Server-side, owner-only synthetic demo. Never expose provider secrets to browsers.
const endpoints={groq:'https://api.groq.com/openai/v1/chat/completions',openrouter:'https://openrouter.ai/api/v1/chat/completions',ollama:'http://127.0.0.1:11434/api/chat'};
function configuration(provider,env){
  if(!['gemini','groq','openrouter','ollama'].includes(provider))throw Error('unsupported provider');
  const prefix=provider.toUpperCase(),model=env[prefix+'_MODEL'],key=env[prefix+'_API_KEY'];
  if(typeof model!=='string'||!/^[-a-zA-Z0-9_.:/]{1,160}$/.test(model))throw Error('invalid model');
  if(provider!=='ollama'&&(env.AI_FREE_TIER_CONFIRMED!=='true'||!key))throw Error('verify free tier and configure key');
  if(provider==='gemini'&&!/^gemini-[a-z0-9.-]+$/.test(model))throw Error('invalid Gemini model');
  if(provider==='openrouter'&&!(model==='openrouter/free'||model.endsWith(':free')))throw Error('paid model forbidden');
  return {provider,model,key};
}
async function request(cfg,prompt,fetcher){
  const {provider,model,key}=cfg,gemini=provider==='gemini',local=provider==='ollama';
  const url=gemini?`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`:endpoints[provider];
  const headers={'Content-Type':'application/json',...(gemini?{'x-goog-api-key':key}:local?{}:{Authorization:'Bearer '+key})};
  const messages=[{role:'user',content:prompt}];
  const body=gemini?{contents:[{parts:[{text:prompt}]}],generationConfig:{maxOutputTokens:400}}:local?{model,messages,stream:false,options:{num_predict:400}}:{model,messages,max_tokens:400,...(provider==='openrouter'?{provider:{allow_fallbacks:false}}:{})};
  const response=await fetcher(url,{method:'POST',headers,body:JSON.stringify(body),redirect:'error',signal:AbortSignal.timeout(local?30000:10000)});
  if(!response.ok)throw Error('provider unavailable');
  const data=await response.json();
  const summary=gemini?data.candidates?.[0]?.content?.parts?.map(x=>x.text).filter(Boolean).join('\n'):local?data.message?.content:data.choices?.[0]?.message?.content;
  if(typeof summary!=='string'||!summary.trim()||summary.length>4000)throw Error('invalid response');
  return {summary,provider};
}
export async function copilot(body,{env=process.env,fetcher=fetch}={}){
  if(env.AI_ENABLED!=='true'||body?.task!=='explain_seed'||Object.keys(body).length!==1)throw Error('disabled/invalid');
  const primary=configuration(env.AI_PROVIDER||'gemini',env);
  const fallback=env.AI_FALLBACK_PROVIDER?configuration(env.AI_FALLBACK_PROVIDER,env):null;
  if(fallback&&fallback.provider===primary.provider)throw Error('fallback must be distinct');
  const result=evaluate(c.seed);
  const prompt=`Jelaskan hasil fixture sintetis ${c.name} ini secara singkat dalam Bahasa Indonesia. Jangan mengubah angka/status, membuat klaim diagnosis, compliance atau keputusan. Hanya saran review User. ${JSON.stringify(result)}`;
  try{return await request(primary,prompt,fetcher)}catch(e){if(!fallback)throw e;return request(fallback,prompt,fetcher)}
}
