# 《Kubernetes小黄人工程师》

## 🌼 第 1 季：K8s 核心地基篇


**目标**：新人从 0 到能在 K8s 上跑应用，并理解关键对象。

### A. 应用运行单元（Workload 基础）

**Ep 01：Pod —— 小黄人胶囊屋**

**Ep 02：Label & Selector —— 小黄人贴标签系统**

**Ep 03：ReplicaSet —— 小黄人计数器**

**Ep 04：Deployment —— 生命管理局（自愈 + 滚动更新）**

**Ep 05：StatefulSet —— 小黄人 ID 固定宿舍**

**Ep 06：DaemonSet —— 全村巡逻队**

### B. 多租户与资源边界

**Ep 07：Namespace —— 小黄人行政区划**

**Ep 08：ResourceQuota & LimitRange —— 配额办与天花板办**

**Ep 09：PriorityClass & PodDisruptionBudget —— 优先级与“别全滚挂了”**

### C. 服务暴露与访问

**Ep 10：Service —— 不会变的门牌号**

**Ep 11：kube-proxy —— 流量分发管道工**

**Ep 12：Ingress —— 城门系统（7 层路由）**

### D. 配置与敏感信息

**Ep 13：ConfigMap —— 公告栏系统（非敏感配置）**

- **Ep 14：Secret —— 保险柜系统（敏感配置）**

### E. 存储与数据持久化

- **Ep 15：Volume & EmptyDir —— 临时小柜子**
- **Ep 16：PV / PVC / StorageClass —— 小黄人储物仓**
- **Ep 17：StatefulSet × Storage 联动 —— 有状态服务标准姿势**

### F. 任务与批处理

- **Ep 18：Job —— 一次性任务工厂（干完就走）**
- **Ep 19：CronJob —— 定时小黄人总控中心**

### G. 弹性与节点

- **Ep 20：HPA —— 自动横向扩容控制塔**
- **Ep 21：VPA —— 给小黄人升级 CPU / 内存**
- **Ep 22：Cluster Autoscaler —— 云节点舰队自动扩缩**
- **Ep 23：Node & Kubelet —— 小黄人宿舍与勤劳宿管**
- **Ep 24：Taint & Toleration / 基础 Affinity —— 特殊宿舍与“只许某些小黄人入住”** ✅ *新增*

### H. 控制面核心

- **Ep 25：API Server —— 机场指挥塔**
- **Ep 26：etcd —— 超级保险柜（存储集群所有真相）**
- **Ep 27：Scheduler —— 招工中心（Pod 分配算法）**
- **Ep 28：Controller Manager —— 自动化控制机器人军团**

---

## 🌿 第 2 季：K8s 进阶与可扩展性篇

**主题**：从“会用集群”进化为“会调教 / 会扩展 / 会打包集群”。

**目标**：理解调度、网络、存储、API 扩展、打包发布等进阶能力。

### A. 调度进阶

- NodeAffinity / PodAffinity / PodAntiAffinity
- TopologySpreadConstraints（跨机架 / 跨 AZ 均匀分布）
- 高级 Taint / Toleration 场景（GPU 节点池、专用节点等）

### B. 网络进阶（CNI & eBPF）

- CNI 总览：CNI = 城市地下管网协议
- Flannel：简单 Overlay 网络实现
- Calico：网络策略 + BGP 治安巡逻队
- Cilium：eBPF 魔法兵团，L3/L4/L7 一体增强

### C. 存储进阶（CSI）

- CSI 插件机制：存储驱动的标准化接口
- 动态卷（Dynamic Provisioning）
- Volume Snapshot / Clone（时光相机与克隆工厂）
- 分布式存储（以 Ceph / Rook 为代表的抽象）

### D. 应用打包与配置管理

- Helm —— 小黄人应用超市（Chart / Values / Release）
- Kustomize —— Base + Overlay 配置拼装
- 如何避免“YAML 地狱”：模块化与复用策略

### E. 扩展 API 与控制逻辑

- CRD：定义自己的“新物种资源”
- Controller / Operator：让业务逻辑成为原生资源控制器
- Admission Webhook：在 API Server 前后加“拦截审查层”

### F. 多集群 / Federation 基础

- 多集群需求场景：跨 Region、高可用、就近访问
- Federation 控制面：多城市联盟的协调方式（概念级）

---

## 🌺 第 3 季：企业级云原生生态篇

**主题**：从“单集群技术”升级为“企业级云原生操作空间”。

**关键词**：可观测、安全、合规、成本、多集群、平台工程。

### A. 可观测性（Observability）

- Metrics / Logs / Traces 三朵云原生小花
- Prometheus —— 指标卫星
- Grafana —— 可视化全息光幕
- Loki / Tempo —— 日志 & 链路档案馆
- OpenTelemetry —— 全村传感器统一协议

### B. 服务治理（Service Mesh）

- Istio 基本结构：控制面 + 数据面
- Envoy Sidecar：每个 Pod 旁边的“外交官代理”
- mTLS：全链路加密的内部国防系统
- 金丝雀发布 / 蓝绿发布 / 熔断 / 限流 / 重试等流量治理能力

### C. GitOps 与变更治理

- Git 作为 Source of Truth（真相源）
- ArgoCD / Flux：同步小黄人，确保集群状态与 Git 一致
- Drift Detection：配置漂移侦测与告警
- 审计与回滚：变更历史与一键回退

### D. 安全与策略（Security / Policy）

- RBAC 系统化：Role / ClusterRole / Binding 模型
- 与企业身份系统集成：OIDC / SSO / AD / LDAP
- NetworkPolicy：东西向流量防火墙
- Pod Security（PSA）：约束特权、Root、Host 网络 / PID 等
- OPA / Kyverno：策略引擎 —— 用“法律条文”约束整个集群行为

### E. 稳定性与灾备（SRE / DR）

- etcd / PV / 配置的备份与恢复策略
- Velero 等备份 / 迁移工具
- 跨 Region 灾备架构与演练（GameDay）

### F. FinOps 与成本管理

- 按团队 / 命名空间 / 应用统计资源与成本占用
- Spot / Preemptible 节省方案
- Autoscaling 与成本策略联动（例如夜间缩容、QPS 触发）

### G. Platform Engineering（平台工程）

- Internal Developer Platform（IDP）概念
- 自助服务：一键开环境 / 应用 / Pipeline
- 打通链路：Git → CI/CD → K8s → Observability → 反馈
- 小黄人视角的“政务服务大厅”：开发只看平台，不直接碰集群细节

---

## 🌌 第 4 季：AI × Kubernetes 智能自治篇

**主题**：AI 加入后，集群如何从“自动化”进化为“智能自治系统”。

**视角**：以 AIOps + GitOps + Agent + Dify 为主线，讲一个企业智能 OS 的故事。

### A. AIOps —— 智能运维中枢

- AI 读 Metrics / Logs / Traces，自动做健康分析
- 从“帮你看图表”到“帮你找根因”再到“帮你写修复方案草稿”

### B. AI × GitOps

- AI 理解 Git 中的 Manifest / 历史变更 / Review 记录
- 自动生成变更 PR：比如调 HPA 指标、Resource、Limit、副本数等
- 与 Policy 引擎联动：AI 生成的变更也必须过“法律审查”

### C. 多 Agent 协同运维

- Observer Agent：观测与聚合信息
- Planner Agent：制定行动方案（扩缩容 / 限流 / 回滚 / 驱逐）
- Executor Agent：通过 K8s API / GitOps 自动执行变更
- 形成一个“城市级自动政务系统”

### D. RAG × 运行知识库

- 文档、Runbook、告警历史、事件、变更日志 → 统一知识库
- Chat + RAG：SRE / 开发可以直接对话“集群记忆”

### E. AI 工作负载与 GPU 管理

- GPU Node Pool + Taint/Toleration + NodeSelector
- 多租户共享 GPU（MIG / 队列）
- 大模型推理服务自动扩缩容

### F. Serverless / Knative × AI

- 事件驱动的短生命周期任务：推理 / 转码 / 分析
- “来了一个请求 → 起小黄人干完 → 资源释放”

### G. Dify × Kubernetes = 企业智能 OS 雏形

- Dify 作为 AI 应用中台：Flow / App / Agent
- Kubernetes 作为基础算力与调度平台
- MCP / Tools 作为“企业内部能力插件市场”
- 整体抽象成：**“AI 电网 + 云原生基础设施”** 的一体化系统

---

## 🧠 第 5 季：云原生文明史与操作系统哲学篇

**主题**：从“怎么做”升级到“为什么是这样做”，做整个体系的世界观收束。

**读者**：已经玩通前几季的高级工程师 / 架构师 / 技术负责人。

### A. Kubernetes 的设计哲学

- 为什么是声明式（Desired State），而不是脚本式命令流？
- 为什么是 Control Loop，而不是同步 RPC 操作？
- 为什么“一切皆资源（Resource）”比“函数调用”更适合复杂系统？

### B. 分布式物理学

- CAP 理论与其实际工程含义
- 延迟、抖动、丢包、网络分区的必然性
- 熵与反熵：系统天然走向混乱，自动化 / 策略 / 控制就是持续减熵

### C. 软件城市化隐喻

- Pod = 房屋，Node = 区域，Network = 道路
- Observability = 摄像头与中控室
- GitOps = 法律文本，Policy = 具体法规
- Controller = 公共服务机构
- AI = 城市治理与规划大脑

### D. 从 Cloud-Native 到 SystemOS

- 云原生从“部署方式”变成“组织运作方式”
- SystemOS / AI 电网：
    - 把计算、存储、AI 能力、成本、策略，当成类似“水电网络”的基础设施
- 企业技术：从“写功能”变成“设计一个系统生态”

### E. 技术文明与工程师角色

- 技术栈演化：单机 → 集群 → 云原生 → 智能自治 → AI OS
- 工程师从“码农”变成“规则制定者 / 系统架构者 / 文明基建工”
- 收束：
    
    **从写 Deployment YAML，到设计一座城市。
    从调 HPA 参数，到设计一个有反馈、有边界、有自治能力的系统。**

---

## 开发运行（Next.js 漫画浏览器）

- 根目录已是 Next.js 项目，依赖未安装时运行 `npm install`。
- 开发启动：`npm run dev`，打开 http://localhost:3000 查看漫画。
- 漫画图片直接读取仓库根目录的 `S1/`、`S2/` 目录；新增文件后刷新即可生效。
- 接口 `/api/comics/[season]/[episode]/[file]` 会返回对应图片，无需额外存储或上传。
    
