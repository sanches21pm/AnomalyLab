import type{Experiment} from './types';
export interface BenchmarkRecord{id:number;algorithm:string;dataset:string;f1:number;runtimeMs:number;flagged:boolean}
const names=['Isolation Forest','Local Outlier Factor','One-Class SVM','Autoencoder','DBSCAN'];
const domains=['Network traffic','IoT sensors','System logs','Tabular data'];
export function generateBenchmarkRecords(count:number):BenchmarkRecord[]{if(!Number.isInteger(count)||count<0||count>100000)throw new RangeError('Invalid count');return Array.from({length:count},(_,i)=>({id:i+1,algorithm:names[i%5],dataset:domains[Math.floor(i/7)%4],f1:Math.round((.61+((i*37)%380)/1000)*1000)/1000,runtimeMs:150+(i*71)%3800,flagged:i%13===0}))}
export function filterRecords(rows:BenchmarkRecord[],query:string,algorithm:string){const q=query.trim().toLowerCase();return rows.filter(r=>(algorithm==='all'||r.algorithm===algorithm)&&(!q||(`${r.id} ${r.algorithm} ${r.dataset}`).toLowerCase().includes(q)))}
export function summarizeRecords(rows:BenchmarkRecord[]){if(!rows.length)return{count:0,averageF1:0,averageRuntime:0,flagged:0};return{count:rows.length,averageF1:rows.reduce((s,r)=>s+r.f1,0)/rows.length,averageRuntime:rows.reduce((s,r)=>s+r.runtimeMs,0)/rows.length,flagged:rows.filter(r=>r.flagged).length}}
export function detectBestAlgorithm(rows:Experiment[]){const completed=rows.filter(r=>r.status==='completed'&&r.metrics);if(!completed.length)return null;return completed.reduce((best,cur)=>(cur.metrics?.f1??0)>(best.metrics?.f1??0)?cur:best)}
