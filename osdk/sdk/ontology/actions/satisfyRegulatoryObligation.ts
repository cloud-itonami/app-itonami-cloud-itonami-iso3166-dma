import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace satisfyRegulatoryObligation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deadlineDays: {
      displayName: 'DeadlineDays';
      multiplicity: false;
      nullable: true;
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
    isEnforceable: {
      displayName: 'IsEnforceable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    obligationCode: {
      displayName: 'ObligationCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    severity: {
      displayName: 'Severity';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    statutorySource: {
      displayName: 'StatutorySource';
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
   * Marks a regulatory obligation as satisfied, records evidence, and appends an entry to the compliance audit ledger.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deadlineDays?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isEnforceable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly obligationCode: ActionParam.PrimitiveType<'string'>;

    readonly severity: ActionParam.PrimitiveType<'string'>;

    readonly statutorySource: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a regulatory obligation as satisfied, records evidence, and appends an entry to the compliance audit ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: satisfyRegulatoryObligation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<satisfyRegulatoryObligation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a regulatory obligation as satisfied, records evidence, and appends an entry to the compliance audit ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [deadlineDays]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isEnforceable]
 * @param {ActionParam.PrimitiveType<"string">} obligationCode
 * @param {ActionParam.PrimitiveType<"string">} severity
 * @param {ActionParam.PrimitiveType<"string">} statutorySource
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface satisfyRegulatoryObligation extends ActionDefinition<satisfyRegulatoryObligation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'satisfyRegulatoryObligation';
    description: 'Marks a regulatory obligation as satisfied, records evidence, and appends an entry to the compliance audit ledger.';
    displayName: 'Satisfy Regulatory Obligation';
    modifiedEntities: {
      RegulatoryObligation: {
        created: true;
        modified: false;
      };
    };
    parameters: satisfyRegulatoryObligation.ParamsDefinition;
    rid: 'ri.action.satisfy-regulatory-obligation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'satisfy-regulatory-obligation';

    signatures: satisfyRegulatoryObligation.Signatures;
  };
  apiName: 'satisfyRegulatoryObligation';
  type: 'action';
  unsanitizedApiName: 'satisfy-regulatory-obligation';
  osdkMetadata: typeof $osdkMetadata;
}

export const satisfyRegulatoryObligation: satisfyRegulatoryObligation = {
  apiName: 'satisfyRegulatoryObligation',
  type: 'action',
  unsanitizedApiName: 'satisfy-regulatory-obligation',
  osdkMetadata: $osdkMetadata,
};
