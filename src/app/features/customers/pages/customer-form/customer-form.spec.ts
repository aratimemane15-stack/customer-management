
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';
import { describe, it, expect, beforeEach, vi } from 'vitest';

import { CustomerForm } from './customer-form';

import { CreateCustomerUseCase } from '../../../../core/application/use-cases/create-customer.usecase';
import { UpdateCustomerUseCase } from '../../../../core/application/use-cases/update-customer.usecase';
import { GetCustomerByIdUseCase } from '../../../../core/application/use-cases/get-customer-by-id.usecase';

describe('CustomerForm', () => {

  let component: CustomerForm;
  let fixture: ComponentFixture<CustomerForm>;

  const createUseCaseMock = {
    execute: vi.fn().mockReturnValue(of({}))
  };

  const updateUseCaseMock = {
    execute: vi.fn().mockReturnValue(of({}))
  };

  const getByIdUseCaseMock = {
    execute: vi.fn().mockReturnValue(of({
      customerId: 1,
      customerName: 'Ajay',
      emailAddress: 'ajay@gmail.com',
      mobileNumber: '987876768',
      city: 'Nashik'
    }))
  };

  const routerMock = {
    navigate: vi.fn()
  };

  beforeEach(async () => {

    vi.clearAllMocks();

    await TestBed.configureTestingModule({

      imports: [CustomerForm],

      providers: [

        {
          provide: CreateCustomerUseCase,
          useValue: createUseCaseMock
        },

        {
          provide: UpdateCustomerUseCase,
          useValue: updateUseCaseMock
        },

        {
          provide: GetCustomerByIdUseCase,
          useValue: getByIdUseCaseMock
        },

        {
          provide: Router,
          useValue: routerMock
        },

        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => null
              }
            }
          }
        }

      ]

    }).compileComponents();

    fixture = TestBed.createComponent(CustomerForm);

    component = fixture.componentInstance;

    fixture.detectChanges();

  });

  it('should create', () => {

    expect(component).toBeTruthy();

  });

  it('should initialize empty customer form', () => {

    expect(component.customer.customerName).toBe('');
    expect(component.customer.emailAddress).toBe('');
    expect(component.customer.mobileNumber).toBe('');
    expect(component.customer.city).toBe('');

  });

  it('should create customer successfully', () => {

    component.customer = {
      customerId: 0,
      customerName: 'Ajay',
      emailAddress: 'ajay@gmail.com',
      mobileNumber: '987876768',
      city: 'Nashik'
    };

    component.saveCustomer();

    expect(createUseCaseMock.execute).toHaveBeenCalled();

    expect(routerMock.navigate)
      .toHaveBeenCalledWith(['/customers']);

  });

  it('should show validation error for empty fields', () => {

    component.saveCustomer();

    expect(component.errorMessage)
      .toBe('Please fill all fields');

  });

  it('should navigate to customers on cancel', () => {

    component.cancel();

    expect(routerMock.navigate)
      .toHaveBeenCalledWith(['/customers']);

  });

});
