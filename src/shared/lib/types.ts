export type DataKind = 'Network traffic' | 'IoT sensors' | 'System logs' | 'Tabular data';
export type Algorithm = 'Isolation Forest' | 'Local Outlier Factor' | 'One-Class SVM' | 'Autoencoder' | 'DBSCAN';
export type ExperimentStatus = 'completed' | 'running' | 'failed';
export interface Dataset { id: string; name: string; kind: DataKind; rows: number; features: number; anomalyRate: number; createdAt: string; }
export interface Metrics { precision: number; recall: number; f1: number; rocAuc: number; runtimeMs: number; }
export interface Experiment { id: string; name: string; datasetId: string; algorithm: Algorithm; status: ExperimentStatus; createdAt: string; metrics: Metrics | null; }
export interface Notice { id: string; title: string; message: string; level: 'success' | 'info' | 'error'; read: boolean; createdAt: string; }
export interface Profile { name: string; email: string; role: string; }
export type AsyncState = 'idle' | 'loading' | 'succeeded' | 'failed';
export const ALGORITHMS: Algorithm[] = ['Isolation Forest','Local Outlier Factor','One-Class SVM','Autoencoder','DBSCAN'];
export const DATA_KINDS: DataKind[] = ['Network traffic','IoT sensors','System logs','Tabular data'];
export const formatNumber = (n:number) => new Intl.NumberFormat('en-US').format(n);
export const fmt = (n:number) => n.toFixed(3);
export const uid = () => (typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`);
