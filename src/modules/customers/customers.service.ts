import { Injectable, NotFoundException } from "@nestjs/common";
import { CreateCustomerDto } from "./dto/create-customer.dto";

@Injectable()
export class CustomersService {
    private customers = [
        { "id": '1', "name": "ACME Corp", "email": "acme@example.com" },
        { "id": '2', "name": "Globex Ltd", "email": "globex@example.com" }
    ];
    findAll() {
        return this.customers;
    }

    findOne(id: string) {
        const customer = this.customers.find(customer => customer.id === id);
        if (!customer) {
            throw new NotFoundException(`Customer with id ${id} not found`);
        }
        return customer;
    }

    create(createCustomerDto: CreateCustomerDto) {
        const newCustomer = {
            id: (this.customers.length + 1).toString(),
            ...createCustomerDto
        };
        this.customers.push(newCustomer);
        return newCustomer;
    }

    update(id: string, updateCustomerDto: CreateCustomerDto) {
        const customerIndex = this.customers.findIndex(customer => customer.id === id);
        if (customerIndex === -1) {
            throw new NotFoundException(`Customer with id ${id} not found`);
        }
        this.customers[customerIndex] = {
            ...this.customers[customerIndex],
            ...updateCustomerDto
        };
        return this.customers[customerIndex];
    }

    remove(id: string) {
        const customerIndex = this.customers.findIndex(customer => customer.id === id);
        if (customerIndex === -1) {
            throw new NotFoundException(`Customer with id ${id} not found`);
        }
        const removedCustomer = this.customers[customerIndex];
        this.customers.splice(customerIndex, 1);
        return removedCustomer;
    }
}