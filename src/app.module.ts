import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TransferProcessorModule } from './transfer/presentation/transfer.processor.module';

@Module({
  imports: [TransferProcessorModule],
  providers: [AppService],
})
export class AppModule {}
