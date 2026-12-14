import {part1} from './days1.js';
import {part2} from './days2.js';

export const source='https://elearnningcontent.blob.core.windows.net/elearnningcontent/2026_2027/Secondry/Secondry3/Term1/StudentBook/Arabic_language_Story_Sec3.pdf';
export const printed=[15,19,22,23,25,27,30,33,37,48,51,57,62,70,77,87,93,98,100,102,109,116];
export const days=[...part1,...part2].map((c,i)=>({...c,pdf:printed[i]+7}));
export const partTitle=n=>n===1?'الجزء الأول':'الجزء الثاني';
