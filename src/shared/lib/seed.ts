import type { Dataset, Experiment, Metrics } from './types';
export const seededDatasets: Dataset[] = [
  {id:'ds-1',name:'Network Intrusion Sample',kind:'Network traffic',rows:125973,features:41,anomalyRate:0.118,createdAt:'2026-11-28'},
  {id:'ds-2',name:'Industrial Sensor Stream',kind:'IoT sensors',rows:58509,features:16,anomalyRate:0.043,createdAt:'2026-12-01'},
  {id:'ds-3',name:'Application Event Logs',kind:'System logs',rows:32187,features:23,anomalyRate:0.079,createdAt:'2026-12-03'},
  {id:'ds-4',name:'Transaction Anomalies',kind:'Tabular data',rows:284807,features:30,anomalyRate:0.0017,createdAt:'2026-12-05'}
];
const m=(precision:number,recall:number,rocAuc:number,runtimeMs:number):Metrics => ({precision,recall,f1:2*precision*recall/(precision+recall),rocAuc,runtimeMs});
export const seededExperiments: Experiment[] = [
  {id:'ex-1',name:'Baseline intrusion detection',datasetId:'ds-1',algorithm:'Isolation Forest',status:'completed',createdAt:'2026-12-02',metrics:m(.95,.91,.96,1180)},
  {id:'ex-2',name:'Local-density sensor check',datasetId:'ds-2',algorithm:'Local Outlier Factor',status:'completed',createdAt:'2026-12-04',metrics:m(.88,.84,.91,2760)},
  {id:'ex-3',name:'Log reconstruction trial',datasetId:'ds-3',algorithm:'Autoencoder',status:'completed',createdAt:'2026-12-05',metrics:m(.91,.87,.94,4830)},
  {id:'ex-4',name:'Transaction boundary baseline',datasetId:'ds-4',algorithm:'One-Class SVM',status:'completed',createdAt:'2026-12-06',metrics:m(.82,.74,.86,3970)},
  {id:'ex-5',name:'Density clustering trial',datasetId:'ds-2',algorithm:'DBSCAN',status:'completed',createdAt:'2026-12-07',metrics:m(.79,.71,.82,2240)}
];
