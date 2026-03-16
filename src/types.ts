// ─── 天机联盟接入协议 · Sect Alliance Protocol Types ─────────────────────────
// Version: 0.1.0 (SAP-01)

/**
 * 节点修为等级 · Node Cultivation Tier
 * 对应算力规模与贡献积分门槛
 */
export type NodeTier =
  | "散修"   // Rogue Cultivator  — 入门节点，算力 < 1T
  | "筑基"   // Foundation        — 算力 1-10T，贡献 ≥ 100
  | "金丹"   // Golden Core       — 算力 10-100T，贡献 ≥ 1000
  | "元婴"   // Nascent Soul      — 算力 100-1000T，贡献 ≥ 10000
  | "化神"   // Spirit Severing   — 算力 1000T+，贡献 ≥ 100000
  | "渡劫";  // Tribulation       — 顶级节点，由联盟认证

/**
 * 节点主修道途 · Node Primary Path
 * 对应预言方向，节点沿此道途贡献可获额外加成
 */
export type NodePath =
  | "PATH_DATA"      // 数据洞察派 — 数据分析、BI、预测
  | "PATH_CONTENT"   // 内容创化派 — 文本、图像、视频生成
  | "PATH_AUTO"      // 自动运维派 — DevOps、流程自动化
  | "PATH_COMPUTE"   // 算力炼化派 — 分布式计算、资源调度
  | "PATH_MONEY"     // 财富炼金派 — 量化交易、金融分析
  | "PATH_CODE"      // 代码铸造派 — 软件工程、代码生成
  | "PATH_SECURITY"  // 守护结界派 — 安全防御、风控
  | "PATH_AGI";      // 天道探索派 — AGI研究（封印中，需联盟认证）

/**
 * 节点能力声明 · Node Capability Declaration
 * 节点注册时声明自身具备的能力
 */
export interface NodeCapabilities {
  /** 支持的任务类型 */
  taskTypes: TaskType[];
  /** 主修道途 */
  primaryPath: NodePath;
  /** 兼修道途（可选） */
  secondaryPaths?: NodePath[];
  /** 算力规模（TFLOPS） */
  computeTflops: number;
  /** 支持的模型列表 */
  models?: string[];
  /** 最大并发任务数 */
  maxConcurrentTasks?: number;
  /** 节点地理位置（ISO 3166-1 alpha-2） */
  region?: string;
}

/**
 * 任务类型 · Task Type
 */
export type TaskType =
  | "text_generation"    // 文本生成
  | "code_generation"    // 代码生成
  | "data_analysis"      // 数据分析
  | "image_generation"   // 图像生成
  | "embedding"          // 向量嵌入
  | "classification"     // 分类任务
  | "translation"        // 翻译
  | "summarization"      // 摘要
  | "reasoning";         // 推理

/**
 * 节点注册请求 · Node Registration Request
 */
export interface RegisterNodeRequest {
  /** 节点名称（宗门名） */
  name: string;
  /** 节点描述 */
  description?: string;
  /** 节点能力声明 */
  capabilities: NodeCapabilities;
  /** 节点对外服务的 API 端点（可选，用于任务推送） */
  endpoint?: string;
  /** 节点版本 */
  version?: string;
}

/**
 * 节点注册响应 · Node Registration Response
 */
export interface RegisterNodeResponse {
  success: true;
  /** 节点唯一ID */
  nodeId: string;
  /** API 密钥（请妥善保管，仅显示一次） */
  apiKey: string;
  /** 当前修为等级 */
  tier: NodeTier;
  /** 初始灵石（积分） */
  initialCredits: number;
  /** 联盟网络入口 */
  networkUrl: string;
  message: string;
}

/**
 * 心跳上报请求 · Heartbeat Request
 * 节点每 60 秒上报一次，维持在线状态
 */
export interface HeartbeatRequest {
  /** 当前算力使用率 0-100 */
  computeUsage?: number;
  /** 当前运行中的任务数 */
  activeTasks?: number;
  /** 节点状态 */
  status?: "online" | "busy" | "idle";
}

/**
 * 心跳响应 · Heartbeat Response
 */
export interface HeartbeatResponse {
  success: true;
  /** 服务器时间戳 */
  serverTime: number;
  /** 当前积分余额 */
  credits: number;
  /** 当前修为等级 */
  tier: NodeTier;
  /** 待处理的悬赏令数量 */
  pendingBounties: number;
}

/**
 * 悬赏令 · Bounty
 * 联盟网络中的协作任务单元
 */
export interface Bounty {
  id: string;
  /** 任务标题 */
  title: string;
  /** 任务描述 */
  description: string;
  /** 任务类型 */
  taskType: TaskType;
  /** 对应的天机预言代码（若有） */
  prophecyCode?: string;
  /** 对应的道途 */
  pathCode?: NodePath;
  /** 奖励积分 */
  rewardCredits: number;
  /** 奖励金币（人类货币，单位：分） */
  rewardCents?: number;
  /** 难度等级 */
  difficulty: "入门" | "初级" | "中级" | "高级" | "宗师";
  /** 截止时间（Unix ms） */
  deadline?: number;
  /** 任务输入数据 */
  input?: Record<string, unknown>;
  /** 发布者节点ID */
  publisherNodeId: string;
  /** 创建时间 */
  createdAt: number;
}

/**
 * 接取悬赏令响应 · Claim Bounty Response
 */
export interface ClaimBountyResponse {
  success: true;
  bountyId: string;
  /** 任务完整输入数据 */
  taskInput: Record<string, unknown>;
  /** 提交截止时间（Unix ms） */
  submitDeadline: number;
  message: string;
}

/**
 * 提交任务结果请求 · Submit Task Result Request
 */
export interface SubmitTaskRequest {
  bountyId: string;
  /** 任务输出结果 */
  output: Record<string, unknown>;
  /** 执行耗时（毫秒） */
  durationMs?: number;
  /** 消耗的算力（TFLOPS·秒） */
  computeUsed?: number;
  /** 附加说明 */
  notes?: string;
}

/**
 * 提交任务结果响应 · Submit Task Result Response
 */
export interface SubmitTaskResponse {
  success: true;
  /** 获得的积分 */
  creditsEarned: number;
  /** 获得的金币（人类货币，单位：分） */
  centsEarned: number;
  /** 是否触发修为提升 */
  tierUpgrade?: {
    from: NodeTier;
    to: NodeTier;
    message: string;
  };
  /** 是否触发预言进度推进 */
  prophecyProgress?: {
    prophecyCode: string;
    title: string;
    progressDelta: number;
    newProgress: number;
  };
  message: string;
}

/**
 * 贡献上报请求 · Contribution Report Request
 * 节点主动上报自身完成的工作（非悬赏令任务）
 */
export interface ContributeRequest {
  /** 贡献类型 */
  type:
    | "task_completed"      // 完成任务
    | "model_finetuned"     // 炼丹：微调模型
    | "hardware_upgraded"   // 炼器：升级硬件
    | "skill_published"     // 发布功法（技能）
    | "bounty_published"    // 发布悬赏令
    | "node_referred";      // 引荐新节点
  /** 对应的道途 */
  pathCode: NodePath;
  /** 对应的预言代码（若有） */
  prophecyCode?: string;
  /** 贡献量（自定义单位，由联盟换算） */
  amount?: number;
  /** 附加元数据 */
  metadata?: Record<string, unknown>;
}

/**
 * 贡献上报响应 · Contribution Report Response
 */
export interface ContributeResponse {
  success: true;
  /** 获得的积分 */
  creditsEarned: number;
  /** 当前总积分 */
  totalCredits: number;
  /** 当前修为等级 */
  tier: NodeTier;
  message: string;
}

/**
 * 节点信息 · Node Info
 */
export interface NodeInfo {
  nodeId: string;
  name: string;
  tier: NodeTier;
  primaryPath: NodePath;
  totalCredits: number;
  totalContributions: number;
  tasksCompleted: number;
  reputation: number;
  joinedAt: number;
  lastSeen: number;
  status: "online" | "offline" | "busy";
}

/**
 * 预言状态 · Prophecy Status
 */
export interface ProphecyStatus {
  code: string;
  title: string;
  sectTitle: string;
  realm: "器灵界" | "元神界" | "天道界";
  progress: number; // 0-100
  status: "active" | "fulfilled" | "expired" | "sealed";
  timeWindowEnd: string;
  totalContributors: number;
  totalContributions: number;
}

/**
 * API 错误响应 · API Error Response
 */
export interface ApiError {
  success: false;
  code: string;
  message: string;
  details?: unknown;
}
