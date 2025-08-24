import { TestBed } from '@angular/core/testing';

import { PageToggle } from './page-toggle';

describe('PageToggle', () => {
  let service: PageToggle;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PageToggle);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
