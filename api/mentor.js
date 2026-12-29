module.exports = async function(req,res){
 if(req.method!=='POST')return res.status(405).json({error:'POST required'});
 // Private access token prevents an unrestricted public paid API proxy.
 const token=process.env.MENTOR_ACCESS_TOKEN;
 if(!token||req.headers.authorization!==`Bearer ${token}`)return res.status(401).json({error:'Online mentor requires a private access token.'});
 const key=process.env.OPENAI_API_KEY, model=process.env.OPENAI_MODEL;
 if(!key||!model)return res.status(503).json({error:'Configure OPENAI_API_KEY and OPENAI_MODEL on Vercel.'});
 const q=req.body?.question;if(typeof q!=='string'||!q.trim()||q.length>2000)return res.status(400).json({error:'Question must contain 1–2000 characters.'});
 try{const r=await fetch('https://api.openai.com/v1/chat/completions',{method:'POST',headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json'},body:JSON.stringify({model,messages:[{role:'system',content:'You are SUI Cyber Academy tutor. Teach beginner to advanced cybersecurity in the learner’s language, using safe authorized labs, defensive techniques, explanations, and quizzes. Do not facilitate unauthorized access, credential theft, covert surveillance, or harmful actions. Never request secrets.'},{role:'user',content:q}],max_completion_tokens:700}),signal:AbortSignal.timeout(20000)});if(!r.ok)return res.status(502).json({error:'AI provider rejected the request. Check model, billing and configuration.'});const d=await r.json();return res.status(200).json({answer:d.choices?.[0]?.message?.content||'No answer returned.'});}catch{return res.status(502).json({error:'AI provider unavailable.'});}
};
