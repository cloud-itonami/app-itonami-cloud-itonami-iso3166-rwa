import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { StatuteRecord } from './StatuteRecord.js';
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

export namespace CultureFact {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'factCategory'
    | 'factId'
    | 'governanceStatus'
    | 'isVerified'
    | 'sourceConfidence'
    | 'statuteId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly statute: $SingleLinkAccessor<StatuteRecord>;
  }

  export interface Props {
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
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FactCategory'
     */
    readonly factCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FactId'
     */
    readonly factId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsVerified'
     */
    readonly isVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SourceConfidence'
     */
    readonly sourceConfidence: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StatuteId'
     */
    readonly statuteId: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CultureFact, CultureFact.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CultureFact.Props = keyof CultureFact.Props,
  > = $Osdk.Instance<CultureFact, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CultureFact.Props = keyof CultureFact.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CultureFact extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CultureFact';
  primaryKeyApiName: 'factId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CultureFact.ObjectSet;
    props: CultureFact.Props;
    linksType: CultureFact.Links;
    strictProps: CultureFact.StrictProps;
    requiredProps: 'factId';
    apiName: 'CultureFact';
    description: 'A cultural or contextual fact used to inform market-entry eligibility and localisation decisions.';
    displayName: 'Culture Fact';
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
      statute: $ObjectMetadata.Link<StatuteRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'factId';
    primaryKeyType: 'string';
    properties: {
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
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FactCategory'
       */
      factCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FactId'
       */
      factId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsVerified'
       */
      isVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SourceConfidence'
       */
      sourceConfidence: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StatuteId'
       */
      statuteId: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.CultureFact';
    status: 'ACTIVE';
    titleProperty: 'factId';
    type: 'object';
    visibility: undefined;
  };
}

export const CultureFact = {
  type: 'object',
  apiName: 'CultureFact',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'factId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CultureFact',
  },
} satisfies CultureFact & { internalDoNotUseMetadata: { rid: string } } as CultureFact;
