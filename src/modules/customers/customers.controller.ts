import { Body, Controller, Delete, Get, Param, Patch, Post } from "@nestjs/common";
import { CustomersService } from "./customers.service";
import { CreateCustomerDto } from "./dto/create-customer.dto";

@Controller('customers')
export class CustomersController{
    constructor(private customersService: CustomersService){}
    @Get()
   async findAll(){
        return this.customersService.findAll();
    }

    @Get('/:id')
    async findOne(@Param('id') id: string) {
        return this.customersService.findOne(id);
    }

    @Post()
    async create(@Body() createCustomerDto: CreateCustomerDto){
        return this.customersService.create(createCustomerDto);
    }

    @Patch('/:id')
    async update(@Param('id') id: string, @Body() updateCustomerDto: CreateCustomerDto){
        return this.customersService.update(id, updateCustomerDto);
    }

    @Delete('/:id')
    async remove(@Param('id') id: string){
        return this.customersService.remove(id);
    }
}