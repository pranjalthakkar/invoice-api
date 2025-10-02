import { Module } from "@nestjs/common";
import { InvoicesController } from "./invoices.controller";
import { InvoicesService } from "./invoices.service";
import { CustomersModule } from "../customers/customers.module";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Invoice } from "./entities/invoice.entity";

@Module({
    imports: [CustomersModule, TypeOrmModule.forFeature([Invoice])],
    controllers: [InvoicesController],
    providers: [InvoicesService],
})

export class InvoicesModule { }