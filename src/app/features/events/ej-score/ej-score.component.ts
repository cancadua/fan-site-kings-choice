import { DecimalPipe, NgTemplateOutlet, TitleCasePipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  linkedSignal,
  signal,
} from '@angular/core';
import { EVENT_CONTENT } from '../../../shared/event-content';
import {
  EjScoreData,
  EnergyPlan,
  energyWithoutItems,
  itemsBetween,
  questTotals,
  scoreAt,
} from './ej-score';

type NumberField = Exclude<keyof EnergyPlan, 'journeyMode'>;

interface Field {
  key: NumberField;
  label: string;
  hint: string;
  min: number;
  max: number;
}

const MAX_DAYS = 7;
const MAX_ITEMS = 9999;
/** The value of items is shown for a handful of them, since one rarely reaches a quest. */
const ITEM_SAMPLE = 10;

/** Calculator of the "EJ Score" tab: energy used in the event to Journey Points. */
@Component({
  selector: 'app-ej-score',
  standalone: true,
  imports: [DecimalPipe, NgTemplateOutlet, TitleCasePipe, ...EVENT_CONTENT],
  templateUrl: './ej-score.component.html',
  styleUrl: './ej-score.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EjScoreComponent {
  readonly data = input.required<EjScoreData>();

  protected readonly itemSample = ITEM_SAMPLE;

  protected readonly plan = linkedSignal<EnergyPlan>(() => {
    const { days, energyPerDay } = this.data();
    return {
      days,
      refills: energyPerDay.free.refills,
      gold: energyPerDay.gold.uses,
      pet: energyPerDay.pet.uses,
      items: 0,
      journeyMode: false,
      journeyModeFrom: 0,
    };
  });

  protected readonly fields = computed<Field[]>(() => {
    const { days, energyPerDay, itemEnergy, terms } = this.data();
    const { free, gold, pet } = energyPerDay;
    return [
      {
        key: 'days',
        label: 'Event days',
        hint: `Usually ${days}`,
        min: 1,
        max: MAX_DAYS,
      },
      {
        key: 'refills',
        label: 'Free refills a day',
        hint: `${free.perRefill} ${terms.gained} each, plus ${free.start} at the start`,
        min: 0,
        max: free.refills,
      },
      {
        key: 'gold',
        label: 'Gold refills a day',
        hint: `${gold.energy} ${terms.gained} each`,
        min: 0,
        max: gold.uses,
      },
      {
        key: 'pet',
        label: 'Pet refills a day',
        hint: `${pet.energy} ${terms.gained} each`,
        min: 0,
        max: pet.uses,
      },
      {
        key: 'items',
        label: `${terms.items}, total`,
        hint: `${itemEnergy} ${terms.gained} each, no limit`,
        min: 0,
        max: MAX_ITEMS,
      },
    ];
  });

  protected readonly journeyModeField = computed<Field>(() => ({
    key: 'journeyModeFrom',
    label: 'Turned on after',
    hint: `0 ${this.data().terms.used} = on from the start`,
    min: 0,
    max: this.lastQuest().energy,
  }));

  private readonly baseEnergy = computed(() =>
    energyWithoutItems(this.data(), this.plan())
  );
  protected readonly energy = computed(
    () => this.baseEnergy() + this.plan().items * this.data().itemEnergy
  );

  protected readonly quests = computed(() =>
    questTotals(this.data(), this.plan())
  );
  private readonly lastQuest = computed(() => this.data().quests.at(-1)!);

  protected readonly score = computed(() =>
    scoreAt(this.quests(), this.energy())
  );
  private readonly reached = computed(() =>
    this.quests().filter((quest) => quest.energy <= this.energy())
  );
  protected readonly reachedCount = computed(() => this.reached().length);
  protected readonly bonus = computed(() =>
    this.reached().reduce((sum, quest) => sum + quest.bonus, 0)
  );

  /** The next quest and what it takes to get there. */
  protected readonly next = computed(() => {
    const quest = this.quests().find((q) => q.energy > this.energy());
    return (
      quest && {
        energy: quest.energy,
        points: quest.points + quest.bonus,
        items: itemsBetween(this.data(), this.energy(), quest.energy),
      }
    );
  });
  protected readonly sampleGain = computed(
    () =>
      scoreAt(
        this.quests(),
        this.energy() + ITEM_SAMPLE * this.data().itemEnergy
      ) - this.score()
  );

  protected readonly goal = signal<number | null>(null);
  protected readonly maxScore = computed(() => this.quests().at(-1)!.total);

  /** The first quest that reaches the goal, and the items it takes in total. */
  protected readonly goalPlan = computed(() => {
    const goal = this.goal();
    const quest = goal && this.quests().find((q) => q.total >= goal);
    return quest
      ? {
          energy: quest.energy,
          total: quest.total,
          items: itemsBetween(this.data(), this.baseEnergy(), quest.energy),
        }
      : null;
  });

  protected valueOf(field: Field): number {
    return this.plan()[field.key];
  }

  protected step(field: Field, by: number): void {
    this.set(field, this.valueOf(field) + by);
  }

  /** Follows typing; an empty field keeps the last value until the visitor leaves it. */
  protected type(field: Field, input: HTMLInputElement): void {
    if (input.value.trim() === '' || Number.isNaN(input.valueAsNumber)) return;
    this.set(field, input.valueAsNumber);
    if (this.valueOf(field) !== input.valueAsNumber) this.restore(field, input);
  }

  protected restore(field: Field, input: HTMLInputElement): void {
    input.value = String(this.valueOf(field));
  }

  protected toggleJourneyMode(journeyMode: boolean): void {
    this.plan.update((plan) => ({ ...plan, journeyMode }));
  }

  protected setGoal(input: HTMLInputElement): void {
    const goal = input.valueAsNumber;
    this.goal.set(goal > 0 ? goal : null);
  }

  private set(field: Field, value: number): void {
    const clamped = Math.min(field.max, Math.max(field.min, Math.trunc(value)));
    this.plan.update((plan) => ({ ...plan, [field.key]: clamped }));
  }
}
