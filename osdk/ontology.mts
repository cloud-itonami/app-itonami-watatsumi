import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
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

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-watatsumi under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objSubmersibleVessel = defineObject({
  apiName: "SubmersibleVessel",
  displayName: "Submersible Vessel",
  pluralDisplayName: "Submersible Vessels",
  description: "A civilian deep-sea submersible design record covering research, ROV/AUV, or infrastructure inspection platforms.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hullDesignation: str(),
    designDepthMeters: int(),
    crewCapacity: int(),
    isUnmanned: bool(),
    commissionedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objHullSection = defineObject({
  apiName: "HullSection",
  displayName: "Hull Section",
  pluralDisplayName: "Hull Sections",
  description: "A modular ring-section of a submersible pressure hull produced via European shipyard ring-section construction methodology.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sectionIndex: int(),
    ringDiameterMm: int(),
    wallThicknessMm: dbl(),
    fabricationCompleted: bool(),
    fabricatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPressureTestRecord = defineObject({
  apiName: "PressureTestRecord",
  displayName: "Pressure Test Record",
  pluralDisplayName: "Pressure Test Records",
  description: "A recorded hydrostatic or proof pressure test event for a hull section or assembled vessel.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    testDepthEquivalentM: int(),
    holdDurationSeconds: int(),
    passResult: bool(),
    conductedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWeldInspectionRecord = defineObject({
  apiName: "WeldInspectionRecord",
  displayName: "Weld Inspection Record",
  pluralDisplayName: "Weld Inspection Records",
  description: "A non-destructive or destructive weld inspection event on a hull section join.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inspectionMethod: str(),
    defectCount: int(),
    acceptanceCriteriaMet: bool(),
    inspectedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSeaTrialRecord = defineObject({
  apiName: "SeaTrialRecord",
  displayName: "Sea Trial Record",
  pluralDisplayName: "Sea Trial Records",
  description: "An in-water sea trial event validating vessel performance, systems integration, and acoustic emission constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    trialDepthMeters: int(),
    trialDurationHours: dbl(),
    allSystemsNominal: bool(),
    concludedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClassCertificationBinder = defineObject({
  apiName: "ClassCertificationBinder",
  displayName: "Class Certification Binder",
  pluralDisplayName: "Class Certification Binders",
  description: "The consolidated certification binder aggregating attestations, test records, and inspection results for a submersible class approval.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    binderVersion: str(),
    certificationStatus: str(),
    totalAttestations: int(),
    issuedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkVesselContainsSection = defineLink({
  apiName: "vesselContainsSection",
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

export const linkSectionTestedByPressureRecord = defineLink({
  apiName: "sectionTestedByPressureRecord",
  one: {
    object: objHullSection,
    metadata: {
      apiName: "pressureTestRecords",
      displayName: "pressureTestRecords",
      pluralDisplayName: "pressureTestRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPressureTestRecord,
    metadata: {
      apiName: "testedSection",
      displayName: "testedSection",
      pluralDisplayName: "testedSection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSectionInspectedByWeldRecord = defineLink({
  apiName: "sectionInspectedByWeldRecord",
  one: {
    object: objHullSection,
    metadata: {
      apiName: "weldInspectionRecords",
      displayName: "weldInspectionRecords",
      pluralDisplayName: "weldInspectionRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWeldInspectionRecord,
    metadata: {
      apiName: "inspectedSection",
      displayName: "inspectedSection",
      pluralDisplayName: "inspectedSection",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVesselTrialedBySeaRecord = defineLink({
  apiName: "vesselTrialedBySeaRecord",
  one: {
    object: objSubmersibleVessel,
    metadata: {
      apiName: "seaTrialRecords",
      displayName: "seaTrialRecords",
      pluralDisplayName: "seaTrialRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSeaTrialRecord,
    metadata: {
      apiName: "trialedVessel",
      displayName: "trialedVessel",
      pluralDisplayName: "trialedVessel",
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
      apiName: "certifiedVessel",
      displayName: "certifiedVessel",
      pluralDisplayName: "certifiedVessel",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionInitiateHullRingFabrication = defineCreateObjectAction({
  objectType: objHullSection,
  apiName: "initiate-hull-ring-fabrication",
  displayName: "Initiate Hull Ring Fabrication",
  description: "Creates a new hull section record and transitions fabrication state to in-progress.",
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
  description: "Logs a completed pressure test event with depth, hold duration, and pass/fail outcome.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    testDepthEquivalentM: reqInt(),
    holdDurationSeconds: reqInt(),
    passResult: reqBool(),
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
  description: "Records NDT or destructive inspection results including defect count and acceptance criteria evaluation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inspectionMethod: reqStr(),
    defectCount: reqInt(),
    acceptanceCriteriaMet: reqBool(),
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
  description: "Initiates and tracks an in-water sea trial event for a submersible vessel.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    trialDepthMeters: reqInt(),
    trialDurationHours: reqDbl(),
    allSystemsNominal: reqBool(),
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
  description: "Finalises and issues the certification binder for a submersible vessel class approval.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    binderVersion: reqStr(),
    certificationStatus: reqStr(),
    totalAttestations: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
