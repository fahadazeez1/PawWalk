import { Component, DestroyRef, OnInit, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { NzPaginationModule } from 'ng-zorro-antd/pagination';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzSwitchModule } from 'ng-zorro-antd/switch';
import { Subject, catchError, debounceTime, of, startWith, switchMap, tap } from 'rxjs';
import { AppConstant } from '../../../../core/constants/app.constants';
import { QueryParam } from '../../../../core/constants/routes';
import { PageResponse } from '../../../../core/models/page-response';
import { WalkService } from '../../../../core/models/walk-service';
import { WalkServiceCode } from '../../../../core/models/walk-service-code';
import { HelperService } from '../../../../core/services/helper.service';
import { WalkServiceCatalogService } from '../../../../core/services/walk-service-catalog.service';
import { EmptyState } from '../../../../shared/components/empty-state/empty-state';
import { LocationSearch } from '../../../../shared/components/location-search/location-search';
import { Skeleton } from '../../../../shared/components/skeleton/skeleton';
import { RevealOnScroll } from '../../../../shared/directives/reveal-on-scroll';
import { ServicePicker } from '../../components/service-picker/service-picker';
import { WalkerCard } from '../../components/walker-card/walker-card';
import {
  OwnerConstant,
  RATING_FILTER_OPTIONS,
  WALKER_SKILL_OPTIONS,
  WALKER_SORT_OPTIONS,
} from '../../constants/owner.constants';
import { WalkerSearchRequest } from '../../models/walker-search-request';
import { WalkerSkill } from '../../models/walker-skill';
import { WalkerSortOption } from '../../models/walker-sort-option';
import { WalkerSummary } from '../../models/walker-summary';
import { WalkerDiscoveryService } from '../../services/walker-discovery.service';

const EMPTY_PAGE: PageResponse<WalkerSummary> = { content: [], totalElements: 0, totalPages: 0, number: 0, size: 0 };

@Component({
  selector: 'app-walker-search',
  imports: [
    ReactiveFormsModule,
    NzPaginationModule,
    NzSelectModule,
    NzSwitchModule,
    LocationSearch,
    Skeleton,
    EmptyState,
    RevealOnScroll,
    ServicePicker,
    WalkerCard,
  ],
  templateUrl: './walker-search.html',
  styleUrl: './walker-search.scss',
})
export class WalkerSearch implements OnInit {
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly discoveryService = inject(WalkerDiscoveryService);
  private readonly catalogService = inject(WalkServiceCatalogService);
  private readonly helper = inject(HelperService);

  protected readonly sortOptions = WALKER_SORT_OPTIONS;
  protected readonly ratingOptions = RATING_FILTER_OPTIONS;
  protected readonly skillOptions = WALKER_SKILL_OPTIONS;
  protected readonly pageSize = AppConstant.defaultPageSize;
  protected readonly skeletons = this.helper.range(OwnerConstant.searchSkeletonCount);
  protected readonly initialQuery = this.route.snapshot.queryParamMap.get(QueryParam.query) ?? '';

  protected readonly form = this.fb.group({
    query: this.initialQuery,
    serviceCode: this.fb.control<WalkServiceCode | null>(this.initialService()),
    minRating: 0,
    sortBy: this.fb.control<WalkerSortOption>('NEAREST'),
    skills: this.fb.control<WalkerSkill[]>([]),
    verifiedOnly: true,
  });

  protected readonly services = signal<WalkService[]>([]);
  protected readonly loading = signal(true);
  private readonly result = signal<PageResponse<WalkerSummary>>(EMPTY_PAGE);
  private readonly pageIndex = signal(0);
  private readonly searchTrigger = new Subject<void>();

  private readonly filters = toSignal(this.form.valueChanges, { initialValue: this.form.getRawValue() });
  protected readonly walkers = computed(() => this.result().content);
  protected readonly totalElements = computed(() => this.result().totalElements);
  protected readonly currentPage = computed(() => this.result().number + 1);
  protected readonly showPagination = computed(() => this.result().totalPages > 1);
  protected readonly selectedService = computed(() => this.filters().serviceCode ?? null);
  protected readonly selectedRating = computed(() => this.filters().minRating ?? 0);
  protected readonly resultsLabel = computed(() => {
    const count = this.totalElements();
    const area = this.filters().query?.trim();
    const noun = count === 1 ? 'walker' : 'walkers';
    return area ? `${count} ${noun} around “${area}”` : `${count} ${noun} near you`;
  });
  protected readonly activeFilterCount = computed(() => {
    const value = this.filters();
    return [
      !!value.query,
      !!value.serviceCode,
      (value.minRating ?? 0) > 0,
      (value.skills?.length ?? 0) > 0,
      value.verifiedOnly === false,
    ].filter(Boolean).length;
  });

  ngOnInit(): void {
    this.catalogService
      .getServices()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((services) => this.services.set(services));

    this.form.valueChanges
      .pipe(debounceTime(AppConstant.searchDebounceMs), takeUntilDestroyed(this.destroyRef))
      .subscribe(() => {
        this.pageIndex.set(0);
        this.searchTrigger.next();
      });

    this.searchTrigger
      .pipe(
        startWith(undefined),
        tap(() => this.loading.set(true)),
        switchMap(() => this.discoveryService.searchWalkers(this.buildRequest()).pipe(catchError(() => of(EMPTY_PAGE)))),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((page) => {
        this.result.set(page);
        this.loading.set(false);
      });
  }

  protected onLocationSearch(query: string): void {
    this.form.controls.query.setValue(query);
  }

  protected onServiceSelect(code: WalkServiceCode): void {
    const control = this.form.controls.serviceCode;
    control.setValue(control.value === code ? null : code);
  }

  protected setMinRating(rating: number): void {
    this.form.controls.minRating.setValue(rating);
  }

  protected onPageChange(pageNumber: number): void {
    this.pageIndex.set(pageNumber - 1);
    this.searchTrigger.next();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  protected clearFilters(): void {
    this.form.reset({ query: '', serviceCode: null, minRating: 0, sortBy: 'NEAREST', skills: [], verifiedOnly: true });
  }

  private buildRequest(): WalkerSearchRequest {
    return { ...this.form.getRawValue(), page: this.pageIndex(), size: this.pageSize };
  }

  private initialService(): WalkServiceCode | null {
    return this.route.snapshot.queryParamMap.get(QueryParam.service) as WalkServiceCode | null;
  }
}
