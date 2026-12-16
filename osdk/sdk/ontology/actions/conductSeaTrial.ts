import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace conductSeaTrial {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    acousticEmissionDb: {
      displayName: 'AcousticEmissionDb';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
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
    isPass: {
      displayName: 'IsPass';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    totalDistanceKm: {
      displayName: 'TotalDistanceKm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    trialDepthMeters: {
      displayName: 'TrialDepthMeters';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    trialTimestamp: {
      displayName: 'TrialTimestamp';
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
   * Initiates and records a sea trial event for a submersible vessel, capturing depth, distance, and acoustic emission data.
   */
  export interface Params {
    readonly acousticEmissionDb: ActionParam.PrimitiveType<'double'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPass?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly totalDistanceKm: ActionParam.PrimitiveType<'double'>;

    readonly trialDepthMeters: ActionParam.PrimitiveType<'integer'>;

    readonly trialTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates and records a sea trial event for a submersible vessel, capturing depth, distance, and acoustic emission data.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: conductSeaTrial.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<conductSeaTrial.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates and records a sea trial event for a submersible vessel, capturing depth, distance, and acoustic emission data.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} acousticEmissionDb
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPass]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"double">} totalDistanceKm
 * @param {ActionParam.PrimitiveType<"integer">} trialDepthMeters
 * @param {ActionParam.PrimitiveType<"timestamp">} [trialTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface conductSeaTrial extends ActionDefinition<conductSeaTrial.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'conductSeaTrial';
    description: 'Initiates and records a sea trial event for a submersible vessel, capturing depth, distance, and acoustic emission data.';
    displayName: 'Conduct Sea Trial';
    modifiedEntities: {
      SeaTrialRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: conductSeaTrial.ParamsDefinition;
    rid: 'ri.action.conduct-sea-trial';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'conduct-sea-trial';

    signatures: conductSeaTrial.Signatures;
  };
  apiName: 'conductSeaTrial';
  type: 'action';
  unsanitizedApiName: 'conduct-sea-trial';
  osdkMetadata: typeof $osdkMetadata;
}

export const conductSeaTrial: conductSeaTrial = {
  apiName: 'conductSeaTrial',
  type: 'action',
  unsanitizedApiName: 'conduct-sea-trial',
  osdkMetadata: $osdkMetadata,
};
