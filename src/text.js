export function normalizeArabicSearch(value) {
  return String(value ?? "").normalize("NFKD")
    .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
    .toLocaleLowerCase("ar").trim();
}

const digits=new Intl.NumberFormat('ar-EG');
export function countLabel(count,plural,singular,one,two){
  if(count===1&&one)return one;
  if(count===2&&two)return two;
  return digits.format(count)+' '+(count>=3&&count<=10?plural:singular);
}
