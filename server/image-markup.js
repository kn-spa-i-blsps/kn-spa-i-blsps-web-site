// Shared by server rendering and client navigation. Originals stay in data-full-src.
const optimizedImageUrlCache=new Map();
export function cloudinaryImageUrl(value,width=960){
 const cacheKey=width+"|"+value;if(optimizedImageUrlCache.has(cacheKey))return optimizedImageUrlCache.get(cacheKey);
 try{
  const url=new URL(value);if(url.hostname!=='res.cloudinary.com'||!url.pathname.includes('/image/upload/')||/\.(svg|pdf)$/i.test(url.pathname)||url.pathname.includes('/s--'))return value;
  const [prefix,suffix]=url.pathname.split('/image/upload/');const parts=suffix.split('/');
  while(parts.length>1&&(parts[0].includes(',')||/^[a-z]{1,3}_/.test(parts[0])))parts.shift();
  url.pathname=prefix+'/image/upload/f_auto,q_auto,w_'+Math.max(64,Math.min(2400,Math.round(width)))+',c_limit/'+parts.join('/');if(optimizedImageUrlCache.size>4096)optimizedImageUrlCache.clear();optimizedImageUrlCache.set(cacheKey,url.href);return url.href;
 }catch{return value;}
}
export function cloudinaryImageSrcset(value,portrait=false){
 const widths=portrait?[240,320,480,640,800]:[160,320,480,768,960,1280,1600];
 return widths.map(width=>cloudinaryImageUrl(value,width)+' '+width+'w').join(', ');
}
export function portraitImageSizes(profile=false,five=false){
 if(profile)return '(max-width:380px) calc(100vw - 48px), (max-width:820px) 320px, 380px';
 return '(max-width:620px) calc((100vw - 66px) / 2), (max-width:960px) calc((100vw - 100px) / 3), '+(five?'220px':'280px');
}
export function optimizeImageMarkup(html){
 const escape=value=>String(value).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
 return String(html).replace(/<video\b[^>]*>/gi,tag=>{
  const match=tag.match(/\ssrc\s*=\s*(["'])(.*?)\1/i);if(!match||!match[2].includes('res.cloudinary.com/'))return tag;
  const autoplay=/\sautoplay(?:\s|=|>)/i.test(tag);
  let result=tag.replace(/\ssrc\s*=\s*(["'])(.*?)\1/i,'').replace(/\spreload\s*=\s*(["'])(.*?)\1/gi,'').replace(/\sautoplay(?:\s*=\s*(["']).*?\1)?/gi,'');
  result=result.replace(/\sposter\s*=\s*(["'])(.*?)\1/i,(_,quote,url)=>' poster="'+escape(cloudinaryImageUrl(url.replace(/&amp;/g,'&'),960))+'"');
  return result.replace(/\s*\/?>$/,' preload="none" data-video-src="'+escape(match[2].replace(/&amp;/g,'&'))+'"'+(autoplay?' data-video-autoplay="true"':'')+'>');
 }).replace(/<img\b[^>]*>/gi,tag=>{
  const match=tag.match(/\ssrc\s*=\s*(["'])(.*?)\1/i);if(!match)return tag;
  const raw=match[2].replace(/&amp;/g,'&');if(cloudinaryImageUrl(raw)===raw)return tag;
  const original=tag.match(/\sdata-full-src\s*=\s*(["'])(.*?)\1/i)?.[2]?.replace(/&amp;/g,'&')||raw;
  const portrait=/\/members\//.test(original);
  let result=tag.replace(/\ssrc\s*=\s*(["'])(.*?)\1/i,' src="'+escape(cloudinaryImageUrl(original,portrait?800:960))+'"');
  result=result.replace(/\ssrcset\s*=\s*(["'])(.*?)\1/gi,'').replace(/\sdata-full-src\s*=\s*(["'])(.*?)\1/gi,'');
  let attrs=' srcset="'+escape(cloudinaryImageSrcset(original,portrait))+'" data-full-src="'+escape(original)+'"';
  if(!/\ssizes\s*=/i.test(result))attrs+=' sizes="'+escape(portrait?portraitImageSizes(): '(max-width:620px) calc(100vw - 48px), (max-width:960px) 50vw, 600px')+'"';
  if(!/\sdecoding\s*=/i.test(result))attrs+=' decoding="async"';
  if(!/\sloading\s*=/i.test(result))attrs+=' loading="'+(/\bclass=["\'][^"\']*\bpsym\b/i.test(result)?'eager':'lazy')+'"';
  return result.replace(/\s*\/?>$/,attrs+'>');
 });
}
