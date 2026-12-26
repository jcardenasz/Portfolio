import { provideHttpClient } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { GUIDES } from './guidesList';
import { GuidesService } from './guides.service';

describe('GuidesService.getLatestGuides', () => {
  let service: GuidesService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient()] });
    service = TestBed.inject(GuidesService);
  });

  it('returns the newest guides, newest first', () => {
    const latest = service.getLatestGuides(3);
    const dates = latest.map(guide => guide.date);
    const oldestShown = dates.at(-1)!;

    expect(latest).toHaveLength(Math.min(3, GUIDES.length));
    expect(dates).toEqual([...dates].sort().reverse());
    expect(GUIDES.filter(guide => !latest.includes(guide)).every(guide => guide.date <= oldestShown)).toBe(true);
  });

  it('leaves the guide list in its original order', () => {
    const original = [...GUIDES];

    service.getLatestGuides(3);

    expect(GUIDES).toEqual(original);
  });
});
