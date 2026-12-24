/** One Journey Quest: points paid once this much energy (or battles, see `EjTerms`) has been used in the event. */
export interface JourneyQuest {
  energy: number;
  points: number;
}

/** Words for the energy of an event, such as chances that turn into battles. */
export interface EjTerms {
  heading: string;
  /** What refills and items give. */
  gained: string;
  /** What Journey Quests count. */
  used: string;
  items: string;
}

/** Journey Quests of an event and where its energy comes from, read from the game. */
export interface EjScoreData {
  /** What the event calls its energy. */
  resource: string;
  terms: EjTerms;
  /** How many days the event usually lasts. */
  days: number;
  /** Share added by Journey Mode, 0.1 = 10%. */
  journeyModeBonus: number;
  energyPerDay: {
    free: { start: number; refills: number; perRefill: number };
    gold: { uses: number; energy: number };
    pet: { uses: number; energy: number };
  };
  /** Energy from one item. */
  itemEnergy: number;
  /** Ordered by energy. */
  quests: JourneyQuest[];
}

export interface EnergyPlan {
  days: number;
  /** Free refills collected a day, on top of the energy at the start of the day. */
  refills: number;
  gold: number;
  pet: number;
  items: number;
  journeyMode: boolean;
  /** Energy already used when Journey Mode was turned on; only later quests get the bonus. */
  journeyModeFrom: number;
}

export interface QuestTotal extends JourneyQuest {
  /** Journey Mode part of this quest. */
  bonus: number;
  /** Everything earned up to and including this quest. */
  total: number;
}

/** Energy from everything except items. */
export function energyWithoutItems(data: EjScoreData, plan: EnergyPlan) {
  const { free, gold, pet } = data.energyPerDay;
  const perDay =
    free.start +
    plan.refills * free.perRefill +
    plan.gold * gold.energy +
    plan.pet * pet.energy;
  return perDay * plan.days;
}

/** Every quest with the running total for this plan. */
export function questTotals(data: EjScoreData, plan: EnergyPlan): QuestTotal[] {
  let total = 0;
  return data.quests.map((quest) => {
    const hasBonus = plan.journeyMode && quest.energy > plan.journeyModeFrom;
    const bonus = hasBonus
      ? Math.round(quest.points * data.journeyModeBonus)
      : 0;
    total += quest.points + bonus;
    return { ...quest, bonus, total };
  });
}

/** Points paid out after using this much energy. */
export function scoreAt(totals: QuestTotal[], energy: number): number {
  return totals.filter((quest) => quest.energy <= energy).at(-1)?.total ?? 0;
}

/** Items needed to get from one amount of energy to another. */
export function itemsBetween(
  data: EjScoreData,
  energy: number,
  target: number
): number {
  return Math.max(0, Math.ceil((target - energy) / data.itemEnergy));
}
