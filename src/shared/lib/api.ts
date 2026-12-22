import type { Algorithm, Dataset, Experiment, Metrics } from './types';
import { uid } from './types';
import { seededDatasets, seededExperiments } from './seed';
const DATASETS_KEY='anomalylab.datasets.v1';
const EXPERIMENTS_KEY='anomalylab.experiments.v1';
const wait=(ms:number)=>new Promise<void>(r=>setTimeout(r,ms));
function read<T>(key:string,seed:T):T { try { const raw=localStorage.getItem(key); return raw?JSON.parse(raw) as T:seed; } catch {return seed;} }
function write<T>(key:string,data:T) {localStorage.setItem(key,JSON.stringify(data));}
function checkFailure(){ if(localStorage.getItem('anomalylab.simulateError')==='true') throw new Error('Mock API unavailable. Disable API failure simulation in Settings and retry.'); }
export const api={
 async getDatasets():Promise<Dataset[]> {await wait(400);checkFailure();return read(DATASETS_KEY,seededDatasets);},
 async addDataset(input:Omit<Dataset,'id'|'createdAt'>):Promise<Dataset> {await wait(380);checkFailure(); const item={...input,id:uid(),createdAt:new Date().toISOString().slice(0,10)}; write(DATASETS_KEY,[item,...read(DATASETS_KEY,seededDatasets)]);return item;},
 async updateDataset(input:{id:string;changes:Omit<Dataset,'id'|'createdAt'>}):Promise<Dataset>{await wait(380);checkFailure();const rows=read(DATASETS_KEY,seededDatasets),index=rows.findIndex(d=>d.id===input.id);if(index<0)throw new Error('Dataset not found');const updated={...rows[index],...input.changes};rows[index]=updated;write(DATASETS_KEY,rows);return updated},
 async deleteDataset(id:string):Promise<string>{await wait(380);checkFailure();const rows=read(DATASETS_KEY,seededDatasets);if(!rows.some(d=>d.id===id))throw new Error('Dataset not found');if(read(EXPERIMENTS_KEY,seededExperiments).some(e=>e.datasetId===id))throw new Error('Dataset is referenced by experiments');write(DATASETS_KEY,rows.filter(d=>d.id!==id));return id},
 async getExperiments():Promise<Experiment[]> {await wait(580);checkFailure();return read(EXPERIMENTS_KEY,seededExperiments);},
 async runExperiment(input:{name:string;datasetId:string;algorithm:Algorithm}):Promise<Experiment>{await wait(850);checkFailure(); const metrics=mockMetrics(input.algorithm,input.datasetId); const item:Experiment={id:uid(),...input,status:'completed',createdAt:new Date().toISOString().slice(0,10),metrics};write(EXPERIMENTS_KEY,[item,...read(EXPERIMENTS_KEY,seededExperiments)]);return item;},
 async reset():Promise<void> {await wait(250);localStorage.removeItem(DATASETS_KEY);localStorage.removeItem(EXPERIMENTS_KEY);},
};
// Deterministic synthetic metrics for UI demonstration; this does NOT train or run anomaly detection algorithms.
function mockMetrics(algorithm:Algorithm,datasetId:string):Metrics {const a=['Isolation Forest','Local Outlier Factor','One-Class SVM','Autoencoder','DBSCAN'].indexOf(algorithm);const d=[...datasetId].reduce((n,c)=>n+c.charCodeAt(0),0)%6;const precision=Math.min(.97,.78+a*.029+d*.011),recall=Math.min(.96,.71+a*.031+d*.014);return {precision,recall,f1:2*precision*recall/(precision+recall),rocAuc:Math.min(.99,.80+a*.029+d*.013),runtimeMs:840+a*530+d*215};}
