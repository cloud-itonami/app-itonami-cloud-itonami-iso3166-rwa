export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-rwa" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.rwandamarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Rwa" as const;
export const ONTOLOGY_DISPLAY_NAME = "Rwanda Public-Sector Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking Rwandan SME market-entry, procurement eligibility, and statutory compliance obligations under RPPA/Umucyo and general-law frameworks." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/rwanda-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "MarketEntryEntity": "entityId",
  "ProcurementPhase": "phaseId",
  "StatuteRecord": "statuteId",
  "ComplianceObligation": "obligationId",
  "CultureFact": "factId",
  "GovernorDirective": "directiveId"
} as const;
export const ACTION_BINDINGS = {
  "register-market-entry-entity": {
    "objectType": "MarketEntryEntity",
    "primaryKey": "entityId"
  },
  "verify-statute-source": {
    "objectType": "StatuteRecord",
    "primaryKey": "statuteId"
  },
  "advance-procurement-phase": {
    "objectType": "ProcurementPhase",
    "primaryKey": "phaseId"
  },
  "flag-compliance-gap": {
    "objectType": "ComplianceObligation",
    "primaryKey": "obligationId"
  },
  "issue-governor-directive": {
    "objectType": "GovernorDirective",
    "primaryKey": "directiveId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
