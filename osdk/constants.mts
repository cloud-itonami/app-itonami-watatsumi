export const REPO_FULL_NAME = "cloud-itonami/app-itonami-watatsumi" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-watatsumi-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.watatsumisubmersiblemanufacturing" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiWatatsumi" as const;
export const ONTOLOGY_DISPLAY_NAME = "Watatsumi Submersible Manufacturing Ontology" as const;
export const ONTOLOGY_SUMMARY = "Civilian deep-sea submersible manufacturing orchestrator ontology covering ring-section construction, pressure testing, sea trials, and class certification for research and infrastructure submersibles" as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "watatsumiSubmersibleManufacturingToRepositoryAnchor",
    "fromObject": "SubmersibleVessel",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "watatsumiSubmersibleManufacturingToCanonicalParent",
    "fromObject": "SubmersibleVessel",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/watatsumi-submersible-manufacturing-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SubmersibleVessel": "entityId",
  "HullSection": "entityId",
  "PressureTestRecord": "entityId",
  "SeaTrialRecord": "entityId",
  "ClassCertificationBinder": "entityId",
  "WeldInspectionRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-hull-ring-fabrication": {
    "objectType": "HullSection",
    "primaryKey": "entityId"
  },
  "record-pressure-test-result": {
    "objectType": "PressureTestRecord",
    "primaryKey": "entityId"
  },
  "log-weld-inspection-findings": {
    "objectType": "WeldInspectionRecord",
    "primaryKey": "entityId"
  },
  "conduct-sea-trial": {
    "objectType": "SeaTrialRecord",
    "primaryKey": "entityId"
  },
  "issue-class-certification": {
    "objectType": "ClassCertificationBinder",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
