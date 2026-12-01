import type {Server,Weights,Workload} from '../types';
import{mulberry32}from'./random';
import{decode,evaluate}from'./scheduler';
import{optimize}from'./gwo';
export function runAlgorithm(name:string,w:Workload[],s:Server[],seed:number,weights:Weights,populationSize=20,iterations=40){
 if(name==='Grey Wolf Optimization')return optimize(w,s,seed,populationSize,iterations,weights).best!;
 const rng=mulberry32(seed),k=s.length;let p:number[][]=Array.from({length:24},()=>w.map(()=>rng()));
 if(name==='Round Robin')p=[w.map((_,i)=>((i%k)+.1)/k)];
 if(name==='FCFS'){const order=Array.from({length:k},(_,j)=>j).sort((a,b)=>(s[b].speed*s[b].cpu)-(s[a].speed*s[a].cpu));p=[w.map((_,i)=>(order[i%k]+.1)/k)]}
 let scored=p.map(position=>({position,fitness:evaluate(w,s,decode(position,k),weights).fitness}));
 if(name==='Genetic Algorithm')for(let gen=0;gen<30;gen++){scored.sort((a,b)=>a.fitness-b.fitness);const next=scored.slice(0,6);while(next.length<24){const parent=scored[Math.floor(rng()*12)].position,position=parent.map(x=>rng()<.15?rng():x);next.push({position,fitness:evaluate(w,s,decode(position,k),weights).fitness})}scored=next}
 scored.sort((a,b)=>a.fitness-b.fitness);const position=scored[0].position,allocation=decode(position,k);return{id:name,position,allocation,metrics:evaluate(w,s,allocation,weights),rank:1}
}
export function compareAlgorithms(w:Workload[],s:Server[],seed:number,weights:Weights,populationSize=20,iterations=40){return Object.fromEntries(['FCFS','Round Robin','Genetic Algorithm','Grey Wolf Optimization'].map(name=>[name,runAlgorithm(name,w,s,seed,weights,populationSize,iterations)]))}
