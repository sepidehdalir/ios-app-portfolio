export default function handler(req,res) {
  res.setHeader('Cache-Control','no-store');
  if(req.method!=='POST'||req.headers.origin!=='https://rominapiano.com')return res.status(403).end();
  const {event,lang,source}=req.body||{};
  if(!['form_open','whatsapp_click'].includes(event)||!['en','fa'].includes(lang)||!['home','guide','lessons','form'].includes(source))return res.status(400).end();
  console.log('romina_contact',JSON.stringify({event,lang,source}));
  return res.status(204).end();
}
