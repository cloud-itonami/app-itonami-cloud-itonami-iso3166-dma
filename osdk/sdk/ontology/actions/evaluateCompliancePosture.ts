import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateCompliancePosture {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    automated: {
      displayName: 'Automated';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    governorVersion: {
      displayName: 'GovernorVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastEvaluationTimestamp: {
      displayName: 'LastEvaluationTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    openObligationsCount: {
      displayName: 'OpenObligationsCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    overallPosture: {
      displayName: 'OverallPosture';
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
   * Triggers a full compliance evaluation cycle across all linked registrations and obligations, updating the overall posture and open obligation count.
   */
  export interface Params {
    readonly automated?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorVersion: ActionParam.PrimitiveType<'string'>;

    readonly lastEvaluationTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly openObligationsCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly overallPosture: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Triggers a full compliance evaluation cycle across all linked registrations and obligations, updating the overall posture and open obligation count.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateCompliancePosture.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateCompliancePosture.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Triggers a full compliance evaluation cycle across all linked registrations and obligations, updating the overall posture and open obligation count.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [automated]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} lastEvaluationTimestamp
 * @param {ActionParam.PrimitiveType<"integer">} [openObligationsCount]
 * @param {ActionParam.PrimitiveType<"string">} overallPosture
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateCompliancePosture extends ActionDefinition<evaluateCompliancePosture.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateCompliancePosture';
    description: 'Triggers a full compliance evaluation cycle across all linked registrations and obligations, updating the overall posture and open obligation count.';
    displayName: 'Evaluate Compliance Posture';
    modifiedEntities: {
      ComplianceGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateCompliancePosture.ParamsDefinition;
    rid: 'ri.action.evaluate-compliance-posture';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-compliance-posture';

    signatures: evaluateCompliancePosture.Signatures;
  };
  apiName: 'evaluateCompliancePosture';
  type: 'action';
  unsanitizedApiName: 'evaluate-compliance-posture';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateCompliancePosture: evaluateCompliancePosture = {
  apiName: 'evaluateCompliancePosture',
  type: 'action',
  unsanitizedApiName: 'evaluate-compliance-posture',
  osdkMetadata: $osdkMetadata,
};
