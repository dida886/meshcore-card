import type { HassEntities } from "home-assistant-js-websocket";

// ── Home Assistant registry types ────────────────────────────────────────────

export interface HassEntityRegistryEntry {
  entity_id: string;
  device_id: string | null;
  platform: string;
  name: string | null;
  icon: string | null;
  disabled_by: string | null;
  /** Present on full registry entries; often also on hass.entities in recent HA. */
  config_entry_id?: string | null;
}

export interface HassDeviceRegistryEntry {
  id: string;
  name: string | null;
  name_by_user: string | null;
  sw_version: string | null;
  manufacturer: string | null;
  model: string | null;
  via_device_id?: string | null;
  config_entries?: string[];
}

/** The `hass` object passed to Lovelace custom cards by the HA frontend. */
export interface HomeAssistant {
  states: HassEntities;
  entities: Record<string, HassEntityRegistryEntry>;
  devices: Record<string, HassDeviceRegistryEntry>;
  themes: Record<string, unknown>;
  language: string;
  locale: { language: string };
}

// ── Card config types ─────────────────────────────────────────────────────────

export interface HubConfig {
  enabled?: boolean;
  battery_entity?: string;
  voltage_entity?: string;
}

export interface GridOptions {
  rows?: number;
  columns?: number;
  min_rows?: number;
  max_rows?: number;
}

export interface MeshcoreCardConfig {
  hubs?: Record<string, HubConfig | boolean>;
  grid_options?: GridOptions;
  show_hub_technical?: boolean;
  show_hub_signal?: boolean;    
  show_hub_traffic?: boolean;      
  show_hub_location?: boolean;    
  show_hub_mqtt?: boolean;
  show_hub_advert_buttons?: boolean;
  disabled_animations?: boolean;
}
export interface MeshcoreNodeCardConfig {
  node_type_filter?:  "all" | "repeater" | "room" | "sensor" | "client";
  hidden_nodes?: string[];
  grid_options?: GridOptions;
  neighbors_expanded_default?: boolean;
  disabled_animations?: boolean;
}

export type ContactSortKey = "last_seen" | "name" | "type" | "state";

export interface ContactSortLevel {
  by: ContactSortKey;
  reverse?: boolean;
}

export interface MeshcoreContactCardConfig {
  type?: string;
  contact_filter?: "all" | "discovered" | "fresh" | "stale";
  node_type_filter?: "all" | "repeater" | "room" | "sensor" | "client";
  max_contact_age_days?: number;
  /** Maximum number of contacts shown; 0 / unset = unlimited. */
  max_contacts?: number;
  /** Sort order: "last_seen" (newest first, default) or "name" (A–Z). */
  sort_by?: ContactSortKey;
  /** Reverse the sort direction (oldest first / Z–A). Favorites stay on top. */
  sort_reverse?: boolean;
  /**
   * Multi-level sort, applied in order after favorites. When set, it takes
   * precedence over sort_by / sort_reverse (the card's sort controls change
   * the first level).
   */
  sort?: ContactSortLevel[];
  /** Contact names or pubkey prefixes pinned above the others. */
  favorites?: string[];
  grid_options?: GridOptions;
}

export interface MeshcoreChannelCardConfig {
  type?: string;
  grid_options?: GridOptions;
}

// ── Discovery result types ────────────────────────────────────────────────────

export interface HubInfo {
  pubkey: string;
  name: string;
  nodeCountEntity: string;
  swVersion: string;
  /** Config entry owning this hub — used to target meshcore services and helpers. */
  entryId?: string;
}

export interface NodeInfo {
  name: string;
  deviceId: string;
  hubPubkey: string | null;
  ePrefix: string;
  eSuffix: string;
  swVersion: string;
}

// ── Render helper types ───────────────────────────────────────────────────────

export interface TrafficCell {
  label: string;
  id: string | null;
  cls: string;
}

export interface TelemetryCell {
  label: string;
  id: string | null;
  unit: string;
}

// ── ha-form element types ─────────────────────────────────────────────────────

export interface HaFormSelector {
  boolean?: Record<string, never>;
  entity?: {
    domain?: string;
    include_entities?: string[];
  };
}

export interface HaFormFieldSchema {
  name: string;
  label?: string;
  selector: HaFormSelector;
}

export interface HaFormExpandableSchema {
  type: "expandable";
  name: string;
  title: string;
  schema: HaFormFieldSchema[];
}

export type HaFormSchema = HaFormFieldSchema | HaFormExpandableSchema;

export interface HaFormElement extends HTMLElement {
  hass: HomeAssistant;
  schema: HaFormSchema[];
  data: Record<string, unknown>;
  computeLabel: (schema: HaFormSchema) => string;
}

export interface HaAlertElement extends HTMLElement {
  alertType: "info" | "warning" | "error" | "success";
}

// ── Window augmentation ───────────────────────────────────────────────────────

export interface CustomCardEntry {
  type: string;
  name: string;
  description: string;
  preview: boolean;
  documentationURL?: string;
}

// ── Message card config types ─────────────────────────────────────────────────

export interface MeshcoreMessageCardConfig {
  type?: string;
  default_channel?: string | number;
  use_repeater_names?: boolean;
  /** Which hub/companion this card acts as. Accepts a pubkey prefix or a hub name.
   *  Omitted = first discovered hub, i.e. the previous behaviour. */
  hub?: string;
  /** Explicit helper overrides for setups where the registry lookup is unavailable. */
  channel_entity?: string;
  contact_entity?: string;
}

export interface MeshcoreQuickRepeaterConfig {
  sort_by?: "snr" | "name" | "battery";
  max_neighbors?: number;
  grid_options?: {
    rows?: number;
  };
}

export interface MeshcoreCliCardConfig {
  type?: string;
  show_clear_button?: boolean;
  grid_options?: GridOptions;
}

export interface MeshcoreTraceCardConfig {
  type?: string;
  timeout?: number;          // Default timeout in seconds (default 15)
  grid_options?: GridOptions;
}

declare global {
  interface Window {
    customCards: CustomCardEntry[];
  }
}
