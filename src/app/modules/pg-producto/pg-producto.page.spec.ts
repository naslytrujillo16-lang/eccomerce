import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PgProductoPage } from './pg-producto.page';

describe('PgProductoPage', () => {
  let component: PgProductoPage;
  let fixture: ComponentFixture<PgProductoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(PgProductoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
