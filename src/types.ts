export type Category='LLM inference'|'Model training'|'Image classification'|'Embedding generation'|'Data preprocessing'|'Computer vision inference';
export interface Server {id:string;name:string;cpu:number;gpu:number;ram:number;speed:number;gpuFactor:number}
export interface Workload {id:string;name:string;category:Category;cpu:number;gpu:number;ram:number;duration:number;arrival:number;priority:number}
export interface Weights {makespan:number;turnaround:number;wastage:number}
export interface Metrics {fitness:number;makespan:number;avgTurnaround:number;avgWaiting:number;cpuUtil:number;gpuUtil:number;ramUtil:number;wastage:number;infeasible:number;completed:number;startTimes:number[];endTimes:number[];components:{makespan:number;turnaround:number;wastage:number}}
export interface Wolf {id:string;position:number[];allocation:number[];metrics:Metrics;rank:number}
export interface StepDetail {wolfId:string;dimension:number;a:number;leaders:{alpha:number;beta:number;delta:number};random:{r1:number;r2:number}[];coefficients:{A:number;C:number}[];distances:number[];proposals:number[];next:number;old:number}
export type SimEvent={time:number;type:'arrival'|'start'|'complete';workloadIndex:number;serverIndex:number};
export interface LiveState {time:number;status:'pending'|'queued'|'running'|'completed';serverIndex:number|null;start:number|null;end:number|null}
