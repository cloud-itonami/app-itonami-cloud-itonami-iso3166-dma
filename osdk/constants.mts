export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-dma" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.dmamarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Dma" as const;
export const ONTOLOGY_DISPLAY_NAME = "Dominica Market-Entry Compliance Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent public-sector market-entry compliance service covering ISO 3166 country code DMA (Commonwealth of Dominica), procurement registration, business/tax registration, and regula" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/dma-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementRegistration": "entityId",
  "BusinessTaxRegistration": "entityId",
  "RegulatoryObligation": "entityId",
  "ComplianceGovernor": "entityId",
  "OperatorEntity": "entityId",
  "ComplianceAuditLedger": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "file-procurement-registration": {
    "objectType": "ProcurementRegistration",
    "primaryKey": "entityId"
  },
  "evaluate-compliance-posture": {
    "objectType": "ComplianceGovernor",
    "primaryKey": "entityId"
  },
  "satisfy-regulatory-obligation": {
    "objectType": "RegulatoryObligation",
    "primaryKey": "entityId"
  },
  "register-operator-entity": {
    "objectType": "OperatorEntity",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "ComplianceAuditLedger",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
