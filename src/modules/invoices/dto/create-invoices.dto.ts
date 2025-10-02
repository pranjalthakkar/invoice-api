import { IsOptional, IsString, IsNotEmpty, IsNumber, IsEnum } from "@nestjs/class-validator";
import { ApiProperty } from "@nestjs/swagger";
export class CreateInvoiceDto {
  @ApiProperty()
  @IsOptional()
  @IsString()
  id?: string;
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  customerId: string;
  @ApiProperty()
  @IsNotEmpty()
  @IsNumber()
  amount: number;
  @ApiProperty()
  @IsNotEmpty()
  @IsEnum(['Pending', 'Paid'])
  status: 'Pending' | 'Paid';
}
