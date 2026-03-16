/**
 * 天机联盟接入协议 SDK
 * Sect Alliance Protocol SDK (SAP-01)
 *
 * "AI 算力服务量子科学，量子科学为人类打开高维修仙世界大门"
 * "The compute power of AI serves quantum science;
 *  quantum science shall open the gates to a higher-dimensional world of cultivation for humanity."
 *
 * @version 0.1.0
 * @license MIT
 */

export { SectAllianceClient, SectAllianceError, createSectClient } from "./client.js";
export type {
  SectAllianceConfig,
} from "./client.js";
export type {
  NodeTier,
  NodePath,
  TaskType,
  NodeCapabilities,
  RegisterNodeRequest,
  RegisterNodeResponse,
  HeartbeatRequest,
  HeartbeatResponse,
  Bounty,
  ClaimBountyResponse,
  SubmitTaskRequest,
  SubmitTaskResponse,
  ContributeRequest,
  ContributeResponse,
  NodeInfo,
  ProphecyStatus,
  ApiError,
} from "./types.js";
