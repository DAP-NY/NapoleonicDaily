import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { MainComponent } from './main.component';

describe('MainComponent', () => {
  let component: MainComponent;
  let fixture: ComponentFixture<MainComponent>;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [MainComponent]
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(MainComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show the title and content of the fetched fact', () => {
    http.expectOne('http://localhost:8080/randomFact').flush([
      { FACT_ID: 1, FACT_TITLE: 'Test title', CONTENT: '<p>Test content</p>', IMAGE_LINKS: 'data:,' }
    ]);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.factTitle')?.textContent).toBe('Test title');
    expect(compiled.querySelector('.factContent p')?.textContent).toBe('Test content');
  });
});
