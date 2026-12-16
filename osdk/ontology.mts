import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSubmersibleVessel = defineObject({
  apiName: "SubmersibleVessel",
  displayName: "Submersible Vessel",
  pluralDisplayName: "Submersible Vessels",
  description: "A civilian deep-sea submersible under construction or certification, bounded by design depth and mission class constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hullDesignation: str(),
    designDepthMeters: int(),
    missionClass: str(),
    crewCapacity: int(),
    isUnmanned: bool(),
    constructionPhase: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHullSection = defineObject({
  apiName: "HullSection",
  displayName: "Hull Section",
  pluralDisplayName: "Hull Sections",
  description: "A modular ring-section of the submersible pressure hull, fabricated and joined per European shipyard practice.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sectionIndex: int(),
    ringDiameterMm: int(),
    wallThicknessMm: dbl(),
    fabricationTimestamp: ts(),
    isJoinCompleted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPressureTestRecord = defineObject({
  apiName: "PressureTestRecord",
  displayName: "Pressure Test Record",
  pluralDisplayName: "Pressure Test Records",
  description: "A recorded hyperbaric pressure test event validating hull integrity at or above design depth.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    testDepthMeters: int(),
    holdDurationSeconds: int(),
    maxResidualDeformationMm: dbl(),
    isPass: bool(),
    testTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeaTrialRecord = defineObject({
  apiName: "SeaTrialRecord",
  displayName: "Sea Trial Record",
  pluralDisplayName: "Sea Trial Records",
  description: "A recorded sea trial event validating propulsion, navigation, and acoustic-emission constraints in open water.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trialDepthMeters: int(),
    totalDistanceKm: dbl(),
    acousticEmissionDb: dbl(),
    isPass: bool(),
    trialTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClassCertificationBinder = defineObject({
  apiName: "ClassCertificationBinder",
  displayName: "Class Certification Binder",
  pluralDisplayName: "Class Certification Binders",
  description: "The certification binder aggregating all attestations required for class certification of a submersible vessel.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    binderStatus: str(),
    requiredAttestations: int(),
    completedAttestations: int(),
    certificationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWeldInspectionRecord = defineObject({
  apiName: "WeldInspectionRecord",
  displayName: "Weld Inspection Record",
  pluralDisplayName: "Weld Inspection Records",
  description: "A recorded non-destructive or destructive weld inspection event on a hull section joint.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inspectionMethod: str(),
    defectCount: int(),
    isPass: bool(),
    inspectionTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVesselContainsHullSection = defineLink({
  apiName: "vesselContainsHullSection",
  one: {
    object: objSubmersibleVessel,
    metadata: {
      apiName: "hullSections",
      displayName: "hullSections",
      pluralDisplayName: "hullSections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objHullSection,
    metadata: {
      apiName: "parentVessel",
      displayName: "parentVessel",
      pluralDisplayName: "parentVessel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHullSectionHasPressureTest = defineLink({
  apiName: "hullSectionHasPressureTest",
  one: {
    object: objHullSection,
    metadata: {
      apiName: "pressureTests",
      displayName: "pressureTests",
      pluralDisplayName: "pressureTests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPressureTestRecord,
    metadata: {
      apiName: "parentSection",
      displayName: "parentSection",
      pluralDisplayName: "parentSection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkHullSectionHasWeldInspection = defineLink({
  apiName: "hullSectionHasWeldInspection",
  one: {
    object: objHullSection,
    metadata: {
      apiName: "weldInspections",
      displayName: "weldInspections",
      pluralDisplayName: "weldInspections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWeldInspectionRecord,
    metadata: {
      apiName: "parentSection",
      displayName: "parentSection",
      pluralDisplayName: "parentSection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVesselUndergoesSeaTrial = defineLink({
  apiName: "vesselUndergoesSeaTrial",
  one: {
    object: objSubmersibleVessel,
    metadata: {
      apiName: "seaTrials",
      displayName: "seaTrials",
      pluralDisplayName: "seaTrials",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeaTrialRecord,
    metadata: {
      apiName: "parentVessel",
      displayName: "parentVessel",
      pluralDisplayName: "parentVessel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVesselCertifiedByBinder = defineLink({
  apiName: "vesselCertifiedByBinder",
  one: {
    object: objSubmersibleVessel,
    metadata: {
      apiName: "certificationBinders",
      displayName: "certificationBinders",
      pluralDisplayName: "certificationBinders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClassCertificationBinder,
    metadata: {
      apiName: "parentVessel",
      displayName: "parentVessel",
      pluralDisplayName: "parentVessel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "watatsumiSubmersibleManufacturingToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "watatsumiSubmersibleManufacturingGovernedRecords",
      displayName: "watatsumiSubmersibleManufacturingGovernedRecords",
      pluralDisplayName: "watatsumiSubmersibleManufacturingGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSubmersibleVessel,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "watatsumiSubmersibleManufacturingToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "watatsumiSubmersibleManufacturingDomainItems",
      displayName: "watatsumiSubmersibleManufacturingDomainItems",
      pluralDisplayName: "watatsumiSubmersibleManufacturingDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSubmersibleVessel,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionInitiateHullRingFabrication = defineCreateObjectAction({
  objectType: objHullSection,
  apiName: "initiate-hull-ring-fabrication",
  displayName: "Initiate Hull Ring Fabrication",
  description: "Creates a new hull section record and initiates the ring fabrication state machine for a given vessel.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sectionIndex: reqInt(),
    ringDiameterMm: reqInt(),
    wallThicknessMm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordPressureTestResult = defineCreateObjectAction({
  objectType: objPressureTestRecord,
  apiName: "record-pressure-test-result",
  displayName: "Record Pressure Test Result",
  description: "Logs the outcome of a hyperbaric pressure test against a hull section, recording depth, hold duration, and pass/fail status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    testDepthMeters: reqInt(),
    holdDurationSeconds: reqInt(),
    maxResidualDeformationMm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogWeldInspectionFindings = defineCreateObjectAction({
  objectType: objWeldInspectionRecord,
  apiName: "log-weld-inspection-findings",
  displayName: "Log Weld Inspection Findings",
  description: "Records non-destructive or destructive inspection findings on a hull section weld joint.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inspectionMethod: reqStr(),
    defectCount: reqInt(),
    isPass: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionConductSeaTrial = defineCreateObjectAction({
  objectType: objSeaTrialRecord,
  apiName: "conduct-sea-trial",
  displayName: "Conduct Sea Trial",
  description: "Initiates and records a sea trial event for a submersible vessel, capturing depth, distance, and acoustic emission data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trialDepthMeters: reqInt(),
    totalDistanceKm: reqDbl(),
    acousticEmissionDb: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueClassCertification = defineCreateObjectAction({
  objectType: objClassCertificationBinder,
  apiName: "issue-class-certification",
  displayName: "Issue Class Certification",
  description: "Finalizes the certification binder and issues class certification when all required attestations are complete.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    binderStatus: reqStr(),
    requiredAttestations: reqInt(),
    completedAttestations: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
