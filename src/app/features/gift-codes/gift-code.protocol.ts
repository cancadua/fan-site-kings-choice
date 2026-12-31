import { GiftStatus } from '../../core/api/api.models';
import { md5 } from './md5';

const SERVICE_APP_ID = '110000049';
const GAME_APP_ID = '100010017';

/** Builds the signed request. Keys stay in alphabetical order, because the signature covers them. */
export function giftCodeRequest(
  uid: string,
  code: string,
  signSuffix: string,
  now = Date.now()
): Record<string, string> {
  const body = {
    appid: SERVICE_APP_ID,
    clientversion: '1.0',
    // Answers are fixed keys, the same in every language.
    lang: 'en',
    reqdata: encodeURIComponent(
      JSON.stringify({ appId: GAME_APP_ID, uid, code })
    ),
    securemode: 'MD5',
    timestamp: String(Math.round(now / 1000)),
  };
  return { ...body, sign: md5(JSON.stringify(body) + signSuffix) };
}

export interface GiftResult {
  status: GiftStatus;
  /** The game's own answer key, or a short note when there was none. */
  answer: string;
}

const BAD_UID = 'The game does not know this UID.';
const NOT_ELIGIBLE = 'This lord does not meet the conditions of the code.';
const USED_UP = 'The code has reached its limit of uses.';

const ANSWERS: Record<string, [GiftStatus, string]> = {
  EXCHANGE_SUCCESSFUL: ['Claimed', 'Redeemed. The items are in the mail.'],
  PLAYER_IS_USED_CODE: ['Used', 'Already used by this lord.'],
  PLAYERS_CAN_ONLY_USE_CODES_ONCE: ['Used', 'This pack was already claimed.'],
  THE_CODE_IS_NOT_EXIST: [
    'BadCode',
    'No such code. Check capital and small letters.',
  ],
  TIME_INVALID: ['BadCode', 'Expired, or not active yet.'],
  CODE_RUN_OF_TIMES: ['BadCode', USED_UP],
  THE_RULE_IS_NOT_EXIST: ['BadCode', USED_UP],
  SERVER_ID_IS_NOT_IN_ACTIVITY: ['NotEligible', NOT_ELIGIBLE],
  CHANNEL_ID_MISMATCH: ['NotEligible', NOT_ELIGIBLE],
  REGISTER_TIME_INVALID: ['NotEligible', NOT_ELIGIBLE],
  PLAYER_NOT_EXIST: ['BadUid', BAD_UID],
  INVALID_UID: ['BadUid', BAD_UID],
  UID_NOT_MEET: ['BadUid', BAD_UID],
  REPEAT_REQUEST: ['Blocked', 'The game says this is too fast.'],
  ERROR_SIGN: [
    'Blocked',
    'The game changed how codes are sent, so this tool needs an update.',
  ],
};

const FALLBACK_TEXT: Partial<Record<GiftStatus, string>> = {
  Unsure: 'No clear answer. Check the in-game mail before you try again.',
  Blocked: 'The game refused or gave an unknown answer. Try again tomorrow.',
};

/** Turns an answer into a result. Whatever is not known ends the run instead of being guessed. */
export function readAnswer(httpStatus: number, body: unknown): GiftResult {
  // First, so a block page never passes for a normal answer.
  if (httpStatus === 403 || httpStatus === 429)
    return { status: 'Blocked', answer: `HTTP ${httpStatus}` };

  const { rtncode, rtnmsg } = (
    typeof body === 'object' && body !== null ? body : {}
  ) as { rtncode?: unknown; rtnmsg?: unknown };
  if (typeof rtnmsg === 'string' && rtnmsg) {
    const status = lookUp(rtnmsg)?.[0] ?? 'Blocked';
    const answer = rtnmsg.slice(0, 80);
    // The success key counts only together with the success code.
    return status === 'Claimed' && rtncode !== 'SUCCESS'
      ? { status: 'Unsure', answer }
      : { status, answer };
  }
  if (httpStatus === 0) return { status: 'Unsure', answer: 'No connection' };
  return {
    // The request got through but the answer is missing, so it may have worked.
    status: httpStatus >= 400 && httpStatus < 500 ? 'Blocked' : 'Unsure',
    answer: `HTTP ${httpStatus}`,
  };
}

/** Explains a stored result to the visitor. */
export function describeAnswer({ status, answer }: GiftResult): string {
  return FALLBACK_TEXT[status] && lookUp(answer)?.[0] !== status
    ? (FALLBACK_TEXT[status] ?? '')
    : (lookUp(answer)?.[1] ?? '');
}

function lookUp(answer: string): [GiftStatus, string] | undefined {
  return Object.hasOwn(ANSWERS, answer) ? ANSWERS[answer] : undefined;
}
