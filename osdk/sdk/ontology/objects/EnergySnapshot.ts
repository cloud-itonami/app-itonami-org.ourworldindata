import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { SourceCatalogEntry } from './SourceCatalogEntry.js';
import type { SnapshotDiff } from './SnapshotDiff.js';
import type { MigrationDecision } from './MigrationDecision.js';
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

export namespace EnergySnapshot {
  export type PropertyKeys =
    | 'captureDate'
    | 'columnCount'
    | 'columnOrderChanged'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'grapherSlug'
    | 'isCurrentVersion'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly diffs: SnapshotDiff.ObjectSet;
    readonly migrationDecisions: MigrationDecision.ObjectSet;
    readonly sourceEntries: SourceCatalogEntry.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CaptureDate'
     */
    readonly captureDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ColumnCount'
     */
    readonly columnCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ColumnOrderChanged'
     */
    readonly columnOrderChanged: $PropType['boolean'] | undefined;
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
     *   display name: 'GrapherSlug'
     */
    readonly grapherSlug: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsCurrentVersion'
     */
    readonly isCurrentVersion: $PropType['boolean'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<EnergySnapshot, EnergySnapshot.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EnergySnapshot.Props = keyof EnergySnapshot.Props,
  > = $Osdk.Instance<EnergySnapshot, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EnergySnapshot.Props = keyof EnergySnapshot.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EnergySnapshot extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EnergySnapshot';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EnergySnapshot.ObjectSet;
    props: EnergySnapshot.Props;
    linksType: EnergySnapshot.Links;
    strictProps: EnergySnapshot.StrictProps;
    requiredProps: 'entityId';
    apiName: 'EnergySnapshot';
    description: 'A point-in-time capture of a Grapher dataset from ourworldindata.org, representing the raw electricity production data by source.';
    displayName: 'Energy Snapshot';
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
      diffs: $ObjectMetadata.Link<SnapshotDiff, true>;
      migrationDecisions: $ObjectMetadata.Link<MigrationDecision, true>;
      sourceEntries: $ObjectMetadata.Link<SourceCatalogEntry, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CaptureDate'
       */
      captureDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ColumnCount'
       */
      columnCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ColumnOrderChanged'
       */
      columnOrderChanged: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'GrapherSlug'
       */
      grapherSlug: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsCurrentVersion'
       */
      isCurrentVersion: $PropertyDef<'boolean', 'nullable', 'single'>;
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
    rid: 'ri.EnergySnapshot';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const EnergySnapshot = {
  type: 'object',
  apiName: 'EnergySnapshot',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EnergySnapshot',
  },
} satisfies EnergySnapshot & { internalDoNotUseMetadata: { rid: string } } as EnergySnapshot;
