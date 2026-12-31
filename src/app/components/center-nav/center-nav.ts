import { Component, inject } from '@angular/core';

import { FormsModule } from '@angular/forms';

import {
  RouterLink,
  RouterLinkActive
} from '@angular/router';

import { CenterContextService } from '../../services/center-context.service';

import { TrainingCenterService } from '../../services/training-center.service';

import { TrainingCenter } from '../../models/training-center.model';

@Component({
  selector: 'app-center-nav',
  standalone: true,
  imports: [
    RouterLink,
    RouterLinkActive,
    FormsModule
  ],
  templateUrl: './center-nav.html',
  styleUrl: './center-nav.css'
})
export class CenterNav {

  context = inject(CenterContextService);

  private centerService = inject(TrainingCenterService);

  get centers(): readonly TrainingCenter[] {

    return this.centerService.getAllCenters();

  }

  selectCenter(id: number | null): void {

    this.context.selectCenter(id);

  }

}
