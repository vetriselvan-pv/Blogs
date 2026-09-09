import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ZipOperator } from './operator';

describe('ZipOperator', () => {
  let component: ZipOperator;
  let fixture: ComponentFixture<ZipOperator>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ZipOperator]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ZipOperator);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
