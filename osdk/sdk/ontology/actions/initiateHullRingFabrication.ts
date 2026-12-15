import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateHullRingFabrication {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    fabricatedAt: {
      displayName: 'FabricatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    fabricationCompleted: {
      displayName: 'FabricationCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ringDiameterMm: {
      displayName: 'RingDiameterMm';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sectionIndex: {
      displayName: 'SectionIndex';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    wallThicknessMm: {
      displayName: 'WallThicknessMm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Creates a new hull section record and transitions fabrication state to in-progress.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fabricatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly fabricationCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ringDiameterMm: ActionParam.PrimitiveType<'integer'>;

    readonly sectionIndex: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wallThicknessMm: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new hull section record and transitions fabrication state to in-progress.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateHullRingFabrication.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateHullRingFabrication.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new hull section record and transitions fabrication state to in-progress.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [fabricatedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} [fabricationCompleted]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} ringDiameterMm
 * @param {ActionParam.PrimitiveType<"integer">} sectionIndex
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} wallThicknessMm
 */
export interface initiateHullRingFabrication extends ActionDefinition<initiateHullRingFabrication.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateHullRingFabrication';
    description: 'Creates a new hull section record and transitions fabrication state to in-progress.';
    displayName: 'Initiate Hull Ring Fabrication';
    modifiedEntities: {
      HullSection: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateHullRingFabrication.ParamsDefinition;
    rid: 'ri.action.initiate-hull-ring-fabrication';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-hull-ring-fabrication';

    signatures: initiateHullRingFabrication.Signatures;
  };
  apiName: 'initiateHullRingFabrication';
  type: 'action';
  unsanitizedApiName: 'initiate-hull-ring-fabrication';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateHullRingFabrication: initiateHullRingFabrication = {
  apiName: 'initiateHullRingFabrication',
  type: 'action',
  unsanitizedApiName: 'initiate-hull-ring-fabrication',
  osdkMetadata: $osdkMetadata,
};
