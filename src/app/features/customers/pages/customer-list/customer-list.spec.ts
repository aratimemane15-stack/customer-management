
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { Router } from '@angular/router';
import { of } from 'rxjs';

import { CustomerList } from './customer-list';

import { GetCustomersUseCase } from '../../../../core/application/use-cases/get-customers.usecase';
import { DeleteCustomerUseCase } from '../../../../core/application/use-cases/delete-customer.usecase';

describe('CustomerList', () => {

  let component: CustomerList;
  let fixture: ComponentFixture<CustomerList>;

  const getCustomersMock = {
    execute: vi.fn().mockReturnValue(of([]))
  };

  const deleteCustomerMock = {
    execute: vi.fn().mockReturnValue(of({}))
  };

  const routerMock = {
    navigate: vi.fn()
  };

  beforeEach(async () => {

    vi.clearAllMocks();

    await TestBed.configureTestingModule({

      imports: [CustomerList],

      providers: [

        {
          provide: GetCustomersUseCase,
          useValue: getCustomersMock
        },

        {
          provide: DeleteCustomerUseCase,
          useValue: deleteCustomerMock
        },

        {
          provide: Router,
          useValue: routerMock
        }

      ]

    }).compileComponents();

    fixture = TestBed.createComponent(CustomerList);

    component = fixture.componentInstance;

    fixture.detectChanges();

  });

  it('should create', () => {

    expect(component).toBeTruthy();

  });

  it('should load customers', () => {

    expect(getCustomersMock.execute).toHaveBeenCalled();

    expect(component.customers.length).toBe(0);

  });

  it('should navigate to add customer', () => {

    component.addCustomer();

    expect(routerMock.navigate)
      .toHaveBeenCalledWith(['/customers/add']);

  });

  it('should navigate to edit customer', () => {

    component.editCustomer(1);

    expect(routerMock.navigate)
      .toHaveBeenCalledWith(['/customers/edit', 1]);

  });

  it('should logout successfully', () => {

    component.logout();

    expect(routerMock.navigate)
      .toHaveBeenCalledWith(['/login']);

  });

});
