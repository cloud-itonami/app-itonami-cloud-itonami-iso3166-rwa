import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyStatuteSource {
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
    enactmentDate: {
      displayName: 'EnactmentDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    hasAmendment: {
      displayName: 'HasAmendment';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    issuingAgency: {
      displayName: 'IssuingAgency';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lawNumber: {
      displayName: 'LawNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    obligationId: {
      displayName: 'ObligationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    statuteId: {
      displayName: 'StatuteId';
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
    verificationUrl: {
      displayName: 'VerificationUrl';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Mark a statute record as independently verified against its issuing ministry's .gov.rw hosting.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enactmentDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hasAmendment?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly issuingAgency: ActionParam.PrimitiveType<'string'>;

    readonly lawNumber: ActionParam.PrimitiveType<'string'>;

    readonly obligationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly statuteId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificationUrl: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a statute record as independently verified against its issuing ministry's .gov.rw hosting.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyStatuteSource.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyStatuteSource.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a statute record as independently verified against its issuing ministry's .gov.rw hosting.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [enactmentDate]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [hasAmendment]
 * @param {ActionParam.PrimitiveType<"string">} issuingAgency
 * @param {ActionParam.PrimitiveType<"string">} lawNumber
 * @param {ActionParam.PrimitiveType<"string">} [obligationId]
 * @param {ActionParam.PrimitiveType<"string">} statuteId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} verificationUrl
 */
export interface verifyStatuteSource extends ActionDefinition<verifyStatuteSource.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyStatuteSource';
    description: "Mark a statute record as independently verified against its issuing ministry's .gov.rw hosting.";
    displayName: 'Verify Statute Source';
    modifiedEntities: {
      StatuteRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyStatuteSource.ParamsDefinition;
    rid: 'ri.action.verify-statute-source';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-statute-source';

    signatures: verifyStatuteSource.Signatures;
  };
  apiName: 'verifyStatuteSource';
  type: 'action';
  unsanitizedApiName: 'verify-statute-source';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyStatuteSource: verifyStatuteSource = {
  apiName: 'verifyStatuteSource',
  type: 'action',
  unsanitizedApiName: 'verify-statute-source',
  osdkMetadata: $osdkMetadata,
};
