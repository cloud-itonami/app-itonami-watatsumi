import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordPressureTestResult {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    holdDurationSeconds: {
      displayName: 'HoldDurationSeconds';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    isPass: {
      displayName: 'IsPass';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    maxResidualDeformationMm: {
      displayName: 'MaxResidualDeformationMm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    testDepthMeters: {
      displayName: 'TestDepthMeters';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    testTimestamp: {
      displayName: 'TestTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Logs the outcome of a hyperbaric pressure test against a hull section, recording depth, hold duration, and pass/fail status.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly holdDurationSeconds: ActionParam.PrimitiveType<'integer'>;

    readonly isPass?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly maxResidualDeformationMm: ActionParam.PrimitiveType<'double'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly testDepthMeters: ActionParam.PrimitiveType<'integer'>;

    readonly testTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs the outcome of a hyperbaric pressure test against a hull section, recording depth, hold duration, and pass/fail status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordPressureTestResult.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordPressureTestResult.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs the outcome of a hyperbaric pressure test against a hull section, recording depth, hold duration, and pass/fail status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} holdDurationSeconds
 * @param {ActionParam.PrimitiveType<"boolean">} [isPass]
 * @param {ActionParam.PrimitiveType<"double">} maxResidualDeformationMm
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} testDepthMeters
 * @param {ActionParam.PrimitiveType<"timestamp">} [testTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordPressureTestResult extends ActionDefinition<recordPressureTestResult.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordPressureTestResult';
    description: 'Logs the outcome of a hyperbaric pressure test against a hull section, recording depth, hold duration, and pass/fail status.';
    displayName: 'Record Pressure Test Result';
    modifiedEntities: {
      PressureTestRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordPressureTestResult.ParamsDefinition;
    rid: 'ri.action.record-pressure-test-result';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-pressure-test-result';

    signatures: recordPressureTestResult.Signatures;
  };
  apiName: 'recordPressureTestResult';
  type: 'action';
  unsanitizedApiName: 'record-pressure-test-result';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordPressureTestResult: recordPressureTestResult = {
  apiName: 'recordPressureTestResult',
  type: 'action',
  unsanitizedApiName: 'record-pressure-test-result',
  osdkMetadata: $osdkMetadata,
};
