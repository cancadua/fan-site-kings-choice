import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Event } from '../../core/enums/events';
import { AppIconComponent } from '../app-icon/app-icon.component';
import { IconName } from '../app-icon/icons';
import { SectionHeadingComponent } from '../section-heading/section-heading.component';

interface Tool {
  title: string;
  text: string;
  icon: IconName;
  route: string;
}

@Component({
  selector: 'app-home-tools-section',
  standalone: true,
  imports: [RouterLink, AppIconComponent, SectionHeadingComponent],
  templateUrl: './home-tools-section.component.html',
  styleUrls: ['./home-tools-section.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeToolsSectionComponent {
  protected readonly tools: Tool[] = [
    {
      title: 'Uncharted Waters planner',
      text: 'Sort cities by hand on a map and share the plan with a link.',
      icon: 'map',
      route: `/events/${Event.UnchartedWaters}/cities-tool`,
    },
    {
      title: 'Moves calculators',
      text: 'See when your moves refill to the cap, so none go to waste.',
      icon: 'calculator',
      route: `/events/${Event.ReapWhatYouSow}/moves-calculator`,
    },
    {
      title: 'Knight development',
      text: 'How growth works and where to spend books and talents.',
      icon: 'swords',
      route: '/knight-development/overview',
    },
    {
      title: 'Alliance hub',
      text: 'A private notebook for leaders: members, events and MVP awards.',
      icon: 'shield',
      route: '/alliance',
    },
  ];
}
