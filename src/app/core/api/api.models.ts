// Mirrors AllianceRewards.Api DTOs. Enums are serialized as strings (JsonStringEnumConverter).
// Dates are ISO-8601 strings.

/** Sorting and column filters for list endpoints (sortBy, sortDir, column, columnMin/Max). */
export type ListParams = Readonly<Record<string, string>>;

export type AllianceRole = 'Member' | 'Owner' | 'Leader';
/** Every reward is an MVP; the type is its tier. */
export type RewardType = 'Normal' | 'Earl' | 'Duke';
/** Free-form marker for a player; its meaning is decided by the alliance. */
export type PlayerColor =
  'None' | 'Orange' | 'Yellow' | 'White' | 'Green' | 'Blue' | 'Red' | 'DarkRed';
export type LinkRequestStatus =
  'Pending' | 'Accepted' | 'Rejected' | 'Cancelled';
export type AllianceInviteStatus =
  'Pending' | 'Accepted' | 'Declined' | 'Cancelled';
export type PlayerLinkAction = 'Linked' | 'Unlinked';
export type PlayerLinkMethod =
  'Code' | 'Invite' | 'Request' | 'Unlink' | 'MemberRemoved' | 'PlayerDeleted';

// Auth
export interface RegisterRequest {
  email: string;
  username: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
}

export interface Me {
  id: string;
  email: string;
  username: string;
  createdAt: string;
}

// Alliances
export interface MyAlliance {
  id: string;
  name: string;
  ownerId: string;
  myRole: AllianceRole;
  createdAt: string;
  memberCount: number;
  /** The player the current account is linked to in this alliance, if any. */
  myPlayerId: string | null;
  myPlayerName: string | null;
}

export interface Alliance {
  id: string;
  name: string;
  ownerId: string;
  createdAt: string;
  memberCount: number;
}

export interface Member {
  userId: string;
  username: string;
  email: string;
  role: AllianceRole;
  joinedAt: string;
  playerId: string | null;
  playerName: string | null;
}

/**
 * Invites a registered account to be linked to a player; it is linked once the
 * account accepts. Only the Owner may grant Leader.
 */
export interface InviteRequest {
  /** Email or username of a registered account. */
  user: string;
  playerId: string;
  role?: Exclude<AllianceRole, 'Owner'>;
}

/** An account is linked to the player only after the invited user accepts. */
export interface AllianceInvite {
  id: string;
  allianceId: string;
  allianceName: string;
  playerId: string | null;
  playerName: string;
  userId: string;
  username: string;
  /** Role the account gets if it isn't in the alliance yet. */
  role: AllianceRole;
  invitedById: string;
  invitedByUsername: string | null;
  status: AllianceInviteStatus;
  createdAt: string;
  resolvedAt: string | null;
}

export interface AllianceSearchResult {
  id: string;
  name: string;
}

export interface UnlinkedPlayer {
  id: string;
  name: string;
}

export interface PlayerLinkLogEntry {
  id: string;
  playerId: string;
  playerName: string;
  userId: string;
  username: string | null;
  action: PlayerLinkAction;
  method: PlayerLinkMethod;
  actorId: string;
  actorUsername: string | null;
  createdAt: string;
}

// Players
export interface Player {
  id: string;
  allianceId: string;
  name: string;
  activity: number;
  isActive: boolean;
  color: PlayerColor;
  createdAt: string;
  /** The linked account, if any. */
  userId: string | null;
  username: string | null;
}

/** One-time code; it is only ever returned by the request that created it. */
export interface LinkCode {
  code: string;
  expiresAt: string;
}

export interface CreatePlayerRequest {
  allianceId: string;
  name: string;
  activity?: number;
  color?: PlayerColor;
}

export interface UpdatePlayerRequest {
  name?: string;
  activity?: number;
  isActive?: boolean;
  color?: PlayerColor;
}

// Link requests
export interface LinkRequest {
  id: string;
  allianceId: string;
  allianceName: string;
  playerId: string | null;
  playerName: string;
  userId: string;
  username: string;
  message: string | null;
  status: LinkRequestStatus;
  createdAt: string;
  resolvedAt: string | null;
}

export interface CreateLinkRequestRequest {
  allianceId: string;
  playerId: string;
  message?: string;
}

// Events
export interface AllianceEvent {
  id: string;
  allianceId: string;
  name: string;
  description: string | null;
}

export interface CreateEventRequest {
  allianceId: string;
  name: string;
  description?: string | null;
}

export interface UpdateEventRequest {
  name?: string;
  description?: string | null;
}

// Rewards
export interface Reward {
  id: string;
  playerId: string;
  playerName: string;
  eventId: string | null;
  type: RewardType;
  awardedAt: string;
}

export interface CreateRewardRequest {
  playerId: string;
  type: RewardType;
  eventId?: string | null;
  awardedAt?: string;
}

// Stats
export interface PlayerStats {
  playerId: string;
  player: string;
  isActive: boolean;
  normal: number;
  earl: number;
  duke: number;
  /** Number of MVPs of any tier. */
  total: number;
  lastReward: string | null;
}

export interface RewardTotals {
  normal: number;
  earl: number;
  duke: number;
  total: number;
}

export interface AllianceStats {
  allianceId: string;
  totals: RewardTotals;
  players: PlayerStats[];
}

// Recommendations
export interface MvpRecommendation {
  playerId: string;
  player: string;
  score: number;
  lastMvp: string | null;
  normalRewards: number;
  earlRewards: number;
  dukeRewards: number;
}

// Gift codes (private to the account)
export type GiftStatus =
  | 'Claimed'
  | 'Used'
  | 'BadCode'
  | 'NotEligible'
  | 'BadUid'
  | 'Unsure'
  | 'Blocked';

export interface GiftLord {
  uid: string;
  name: string;
}

export interface SaveGiftAttemptRequest {
  uid: string;
  code: string;
  status: GiftStatus;
  answer: string;
}

export interface GiftAttempt extends SaveGiftAttemptRequest {
  attemptedAt: string;
}

export interface GiftLists {
  lords: GiftLord[];
  codes: string[];
}

/** How to reach the game's gift code service; set on the API server. */
export interface GiftService {
  url: string;
  signSuffix: string;
}

export interface GiftCodes extends GiftLists {
  /** Null while redeeming is switched off. */
  service: GiftService | null;
  /** Newest first, one per UID and code. */
  attempts: GiftAttempt[];
}

// Shared maps (anonymous, expiring)
export type SharedMapState = Record<string, unknown>;

export interface SharedMap {
  code: string;
  version: number;
  expiresAt: string;
  updatedAt: string;
  state: SharedMapState;
}

export interface PatchSharedMapRequest {
  set?: SharedMapState;
  remove?: string[];
}
