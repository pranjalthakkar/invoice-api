import { Body, Controller, Delete, Get, NotFoundException, Param, Patch, Post } from "@nestjs/common";
import { InvoicesService } from "./invoices.service";
import { CreateInvoiceDto } from "./dto/create-invoices.dto";
import { UpdateInvoiceDto } from "./dto/update-invoices.dto";

@Controller('invoices')
export class InvoicesController {
    constructor(private invoicesService: InvoicesService) { }

    @Get()
    findAll(): CreateInvoiceDto[] {
        return this.invoicesService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string): CreateInvoiceDto {
        return this.invoicesService.findOne(id);
    }

    @Post()
    create(@Body() invoice: CreateInvoiceDto): CreateInvoiceDto {
        return this.invoicesService.create(invoice);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updateInvoiceDto: UpdateInvoiceDto) {
        return this.invoicesService.update(id, updateInvoiceDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.invoicesService.remove(id);
    }
}