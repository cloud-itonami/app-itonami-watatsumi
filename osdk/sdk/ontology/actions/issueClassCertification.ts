import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueClassCertification {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    binderVersion: {
      displayName: 'BinderVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    certificationStatus: {
      displayName: 'CertificationStatus';
      multiplicity: false;
      nullable: false;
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
    issuedAt: {
      displayName: 'IssuedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    totalAttestations: {
      displayName: 'TotalAttestations';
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
  };

  /**
   * Finalises and issues the certification binder for a submersible vessel class approval.
   */
  export interface Params {
    readonly binderVersion: ActionParam.PrimitiveType<'string'>;

    readonly certificationStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly issuedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly totalAttestations: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalises and issues the certification binder for a submersible vessel class approval.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueClassCertification.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueClassCertification.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalises and issues the certification binder for a submersible vessel class approval.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} binderVersion
 * @param {ActionParam.PrimitiveType<"string">} certificationStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [issuedAt]
 * @param {ActionParam.PrimitiveType<"integer">} totalAttestations
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface issueClassCertification extends ActionDefinition<issueClassCertification.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueClassCertification';
    description: 'Finalises and issues the certification binder for a submersible vessel class approval.';
    displayName: 'Issue Class Certification';
    modifiedEntities: {
      ClassCertificationBinder: {
        created: true;
        modified: false;
      };
    };
    parameters: issueClassCertification.ParamsDefinition;
    rid: 'ri.action.issue-class-certification';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-class-certification';

    signatures: issueClassCertification.Signatures;
  };
  apiName: 'issueClassCertification';
  type: 'action';
  unsanitizedApiName: 'issue-class-certification';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueClassCertification: issueClassCertification = {
  apiName: 'issueClassCertification',
  type: 'action',
  unsanitizedApiName: 'issue-class-certification',
  osdkMetadata: $osdkMetadata,
};
