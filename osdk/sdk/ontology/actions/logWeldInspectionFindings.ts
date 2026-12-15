import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logWeldInspectionFindings {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    acceptanceCriteriaMet: {
      displayName: 'AcceptanceCriteriaMet';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    defectCount: {
      displayName: 'DefectCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inspectedAt: {
      displayName: 'InspectedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    inspectionMethod: {
      displayName: 'InspectionMethod';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Records NDT or destructive inspection results including defect count and acceptance criteria evaluation.
   */
  export interface Params {
    readonly acceptanceCriteriaMet: ActionParam.PrimitiveType<'boolean'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly defectCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly inspectionMethod: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records NDT or destructive inspection results including defect count and acceptance criteria evaluation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logWeldInspectionFindings.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logWeldInspectionFindings.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records NDT or destructive inspection results including defect count and acceptance criteria evaluation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} acceptanceCriteriaMet
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} defectCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [inspectedAt]
 * @param {ActionParam.PrimitiveType<"string">} inspectionMethod
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logWeldInspectionFindings extends ActionDefinition<logWeldInspectionFindings.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logWeldInspectionFindings';
    description: 'Records NDT or destructive inspection results including defect count and acceptance criteria evaluation.';
    displayName: 'Log Weld Inspection Findings';
    modifiedEntities: {
      WeldInspectionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: logWeldInspectionFindings.ParamsDefinition;
    rid: 'ri.action.log-weld-inspection-findings';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-weld-inspection-findings';

    signatures: logWeldInspectionFindings.Signatures;
  };
  apiName: 'logWeldInspectionFindings';
  type: 'action';
  unsanitizedApiName: 'log-weld-inspection-findings';
  osdkMetadata: typeof $osdkMetadata;
}

export const logWeldInspectionFindings: logWeldInspectionFindings = {
  apiName: 'logWeldInspectionFindings',
  type: 'action',
  unsanitizedApiName: 'log-weld-inspection-findings',
  osdkMetadata: $osdkMetadata,
};
