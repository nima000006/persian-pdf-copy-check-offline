export const digitize=(s:string)=>s.normalize('NFC').replace(/[۰-۹٠-٩]/g,c=>String(c.charCodeAt(0)&15)).replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069]/g,'').trim().replace(/\s+/gu,' ');
export function compare(haystack:string, expected:string) {
 const text=digitize(haystack), expectedText=digitize(expected);
 if(!expectedText)return 'blank';
 const digits=/^[0-9]+$/.test(expectedText);
 if(!digits)return text.includes(expectedText)?'match':'missing';
 const tokens:readonly string[]=text.match(/[0-9]+/g)??[];
 if(tokens.includes(expectedText))return 'match';
 const reversed=[...expectedText].reverse().join('');
 return reversed!==expectedText&&tokens.includes(reversed)?'reversed':'missing';
}
