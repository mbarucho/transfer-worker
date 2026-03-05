import { Module } from "@nestjs/common";
import { TransferProcessorController } from "./controllers/transfer-processor.controller";
import { PrismaService } from "../infrastructure/database/prisma/prisma.service";
import { RabbitMqService } from "../infrastructure/messaging/rabbitmq.service";
import { TransferConsumer } from "../infrastructure/messaging/consumer/transfer.consumer";
import { TransferProcessorService } from "../application/services/transfer-processor.service";

@Module({
    controllers: [TransferProcessorController],
    providers: [
        PrismaService,
        RabbitMqService,
        TransferConsumer,
        TransferProcessorService
    ],
})
export class TransferProcessorModule {}