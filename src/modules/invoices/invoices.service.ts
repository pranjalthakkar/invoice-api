import { Injectable, NotFoundException, BadRequestException } from "@nestjs/common";
import { CreateInvoiceDto } from "./dto/create-invoices.dto";
import { UpdateInvoiceDto } from "./dto/update-invoices.dto";
import { CustomersService } from "../customers/customers.service";
@Injectable()
export class InvoicesService {
    constructor(private readonly customersService: CustomersService) { }
    private invoices: CreateInvoiceDto[] = [
        { id: '1', customerId: '1', amount: 500, status: 'Pending' },
        { id: '2', customerId: '2', amount: 1200, status: 'Paid' },
    ];
    findAll() {
        const customerDetails = this.customersService.findAll();
        return this.invoices.map(invoice => ({
            ...invoice,
            customer: customerDetails.find(customer => customer.id === invoice.customerId)
        }));
    }
    findOne(id: string) {
        const invoice = this.invoices.find(invoice => invoice.id === id);
        if (!invoice) {
            throw new NotFoundException(`Invoice with id ${id} not found`);
        }
        
        const customerDetail = this.customersService.findOne(invoice.customerId);
        const finalData = {
            ...invoice,
            customer: customerDetail
        }
        return finalData;
    }

    create(invoice: CreateInvoiceDto) {
        try {
            // Validate that customer exists
            this.customersService.findOne(invoice.customerId);
        } catch (error) {
            throw new BadRequestException(`Customer with id ${invoice.customerId} not found`);
        }
        
        const newInvoice: CreateInvoiceDto = {
            id: (this.invoices.length + 1).toString(),
            ...invoice
        };
        this.invoices.push(newInvoice);
        return newInvoice;
    }

    update(id: string, invoice: UpdateInvoiceDto) {
        const index = this.invoices.findIndex(inv => inv.id === id);
        if (index === -1) {
            throw new NotFoundException(`Invoice with id ${id} not found`);
        }
        
        // If customerId is being updated, validate it exists
        if (invoice.customerId) {
            try {
                this.customersService.findOne(invoice.customerId);
            } catch (error) {
                throw new BadRequestException(`Customer with id ${invoice.customerId} not found`);
            }
        }
        
        this.invoices[index] = { ...this.invoices[index], ...invoice };
        return this.invoices[index];
    }

    remove(id: string) {
        const index = this.invoices.findIndex(inv => inv.id === id);
        if (index === -1) {
            throw new NotFoundException(`Invoice with id ${id} not found`);
        }
        const removedInvoice = this.invoices[index];
        this.invoices.splice(index, 1);
        return removedInvoice;
    }
}