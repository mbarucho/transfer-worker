import { Injectable, Logger, OnModuleInit } from "@nestjs/common";
import { RabbitMqService } from "../rabbitmq.service";
import { TransferProcessorService } from "src/transfer/application/services/transfer-processor.service";
import { ITransferMessage } from "src/transfer/domain/interfaces/transfer-message.interface";

@Injectable()
export class TransferConsumer implements OnModuleInit {
    private readonly logger = new Logger(TransferConsumer.name);

    constructor(
        private rabbitMqService: RabbitMqService,
        private transferProcessorService: TransferProcessorService
    ) { }

    async onModuleInit() {
        await this.rabbitMqService.waitForReady();
        
        const channel = this.rabbitMqService.getChannel();
        const queue = 'account.transfers';

        await channel.assertQueue(queue, { durable: true });
        this.logger.log(`Listening to queue: ${queue}`);

        channel.consume(queue, async (msg) => {
            if (msg) {
                try {
                    const message: ITransferMessage = JSON.parse(msg.content.toString());
                    await this.transferProcessorService.process(message);
                    channel.ack(msg);
                } catch (error) {
                    this.logger.error('Failed to process message', error);
                    channel.nack(msg, false, false); // Discard the message
                }
            }
            }
        )
    }
}