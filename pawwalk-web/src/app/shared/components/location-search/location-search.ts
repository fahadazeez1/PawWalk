import { Component, computed, effect, inject, input, output } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NzAutocompleteModule, NzAutocompleteOptionComponent } from 'ng-zorro-antd/auto-complete';
import { NzInputModule } from 'ng-zorro-antd/input';
import { debounceTime, distinctUntilChanged, startWith, switchMap } from 'rxjs';
import { AppConstant } from '../../../core/constants/app.constants';
import { LocationService } from '../../../core/services/location.service';
import { LOCATION_GROUP_META, LOCATION_GROUP_ORDER } from '../../constants/location.constants';
import { ButtonSize } from '../../models/button-size';
import { LocationSuggestionGroup } from '../../models/location-suggestion-group';
import { Button } from '../button/button';

let nextLocationSearchId = 0;

/** Location box with grouped suggestions (current, saved, recent, popular). */
@Component({
  selector: 'app-location-search',
  imports: [ReactiveFormsModule, NzAutocompleteModule, NzInputModule, Button],
  templateUrl: './location-search.html',
  styleUrl: './location-search.scss',
})
export class LocationSearch {
  private readonly locationService = inject(LocationService);

  readonly placeholder = input('Search sector, society or area');
  readonly buttonLabel = input('Search');
  readonly initialValue = input('');
  readonly compact = input(false);
  readonly search = output<string>();

  protected readonly inputId = `location-search-${nextLocationSearchId++}`;
  protected readonly form = new FormGroup({
    query: new FormControl('', { nonNullable: true }),
  });
  protected readonly buttonSize = computed<ButtonSize>(() => (this.compact() ? 'sm' : 'md'));

  private readonly suggestions = toSignal(
    this.form.controls.query.valueChanges.pipe(
      startWith(''),
      debounceTime(AppConstant.searchDebounceMs),
      distinctUntilChanged(),
      switchMap((query) => this.locationService.getSuggestions(query)),
    ),
    { initialValue: [] },
  );

  protected readonly groups = computed<LocationSuggestionGroup[]>(() =>
    LOCATION_GROUP_ORDER.map((type) => ({
      type,
      ...LOCATION_GROUP_META[type],
      items: this.suggestions().filter((item) => item.type === type),
    })).filter((group) => group.items.length > 0),
  );

  constructor() {
    effect(() => this.form.controls.query.setValue(this.initialValue(), { emitEvent: false }));
  }

  protected submit(): void {
    this.search.emit(this.form.controls.query.value.trim());
  }

  protected onSelect(option: NzAutocompleteOptionComponent): void {
    this.search.emit(String(option.nzValue));
  }
}
