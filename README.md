# WolfSched

WolfSched is a browser based, deterministic demonstration of Grey Wolf Optimization for heterogeneous AI workload placement. Its event engine models arrivals, per-server FCFS queues, concurrent CPU/GPU/RAM-constrained execution, completion, and resource release.

## Run locally

```sh
npm install
npm run dev
```

## Production container

```sh
docker build -t wolfsched .
docker run -p 8080:80 wolfsched
```

## Model notes

Each wolf's N-dimensional vector is clamped to [0,1] and decoded with `min(S - 1, floor(position * S))`. Each population member is evaluated through the same discrete event scheduler. For a feasible assignment, execution duration is `base duration / (server speed × GPU factor)` for GPU workloads; CPU workloads use server speed alone. A GPU workload requires a server with enough GPU capacity. Infeasible assignments receive a fixed heavy per-job penalty.

Fitness is minimized: `w1 × normalized makespan + w2 × normalized average turnaround + w3 × duration-weighted waste + infeasibility penalty`. The first two terms are normalized by total base workload duration. Utilization is integrated from actual resource allocation intervals. Objective weights are normalized to sum to one.

The execution animation advances a separate simulation clock; browser intervals only determine playback cadence. Use a fixed seed to reproduce generated workloads and GWO coefficients. Baselines share the same workload set, server configuration, objective function, and evaluation engine.

## Development

```sh
npm test
npm run build
```
