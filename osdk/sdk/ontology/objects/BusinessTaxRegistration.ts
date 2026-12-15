import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { OperatorEntity } from './OperatorEntity.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace BusinessTaxRegistration {
  export type PropertyKeys =
    | 'businessActivityCode'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'incorporationDate'
    | 'lastRenewalDate'
    | 'taxIdentificationNumber'
    | 'updatedAt'
    | 'validationDigest'
    | 'vatRegistered';

  export interface Links {
    readonly holdingOperator: $SingleLinkAccessor<OperatorEntity>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BusinessActivityCode'
     */
    readonly businessActivityCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IncorporationDate'
     */
    readonly incorporationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastRenewalDate'
     */
    readonly lastRenewalDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TaxIdentificationNumber'
     */
    readonly taxIdentificationNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VatRegistered'
     */
    readonly vatRegistered: $PropType['boolean'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<BusinessTaxRegistration, BusinessTaxRegistration.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BusinessTaxRegistration.Props = keyof BusinessTaxRegistration.Props,
  > = $Osdk.Instance<BusinessTaxRegistration, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof BusinessTaxRegistration.Props = keyof BusinessTaxRegistration.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface BusinessTaxRegistration extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'BusinessTaxRegistration';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: BusinessTaxRegistration.ObjectSet;
    props: BusinessTaxRegistration.Props;
    linksType: BusinessTaxRegistration.Links;
    strictProps: BusinessTaxRegistration.StrictProps;
    requiredProps: 'entityId';
    apiName: 'BusinessTaxRegistration';
    description: 'A local business and tax registration record for an operator entity operating within the Commonwealth of Dominica.';
    displayName: 'Business & Tax Registration';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      holdingOperator: $ObjectMetadata.Link<OperatorEntity, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BusinessActivityCode'
       */
      businessActivityCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IncorporationDate'
       */
      incorporationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastRenewalDate'
       */
      lastRenewalDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaxIdentificationNumber'
       */
      taxIdentificationNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VatRegistered'
       */
      vatRegistered: $PropertyDef<'boolean', 'nullable', 'single'>;
    };
    rid: 'ri.BusinessTaxRegistration';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const BusinessTaxRegistration = {
  type: 'object',
  apiName: 'BusinessTaxRegistration',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.BusinessTaxRegistration',
  },
} satisfies BusinessTaxRegistration & { internalDoNotUseMetadata: { rid: string } } as BusinessTaxRegistration;
