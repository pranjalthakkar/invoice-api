import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './modules/users/users.module';
import { CustomersModule } from './modules/customers/customers.module';
import { InvoicesModule } from './modules/invoices/invoices.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import path from 'path';

console.log(process.env.DB_HOST);

@Module({
  imports: [
     ConfigModule.forRoot({
      isGlobal: true,
    }),
    UsersModule,
    CustomersModule,
    InvoicesModule,
    // TypeOrmModule.forRoot({
    //   type: 'postgres',
    //   host: process.env.DB_HOST,
    //   port: Number(process.env.DB_PORT),
    //   username: process.env.DB_USERNAME,
    //   password: process.env.DB_PASSWORD,
    //   database: process.env.DB_NAME,
    //   synchronize: true,
    // }),
TypeOrmModule.forRootAsync({
  imports: [ConfigModule],
  inject: [ConfigService],
  useFactory: (config: ConfigService) => {
    const host = config.get<string>('DB_HOST') || '127.0.0.1';
    const port = Number(config.get<string>('DB_PORT') || '5432');
    const username = config.get<string>('DB_USERNAME') || 'postgres';
    const password = config.get<string>('DB_PASSWORD') || 'secret';
    const database = config.get<string>('DB_NAME') || 'nestdb';

    return {
      type: 'postgres',
      host,
      port,
      username,
      password,
      database,
      autoLoadEntities: true,
      synchronize: true,
    };
  },
}),

  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }

