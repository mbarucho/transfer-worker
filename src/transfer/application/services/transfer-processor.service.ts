import { Injectable, Logger } from "@nestjs/common";
import { ITransferMessage } from "src/transfer/domain/interfaces/transfer-message.interface";
import { PrismaService } from "src/transfer/infrastructure/database/prisma/prisma.service";

@Injectable()
export class TransferProcessorService {
    constructor(
        private readonly prisma: PrismaService
    ) { }
    private readonly logger = new Logger(TransferProcessorService.name);

    async process(message: ITransferMessage): Promise<void> {
        const { sourceId, destinationId, amount } = message;

        try {
            await this.prisma.$transaction([this.prisma.account.update({
                where: { id: sourceId },
                data: { balance: { decrement: amount } }
            }),
            this.prisma.account.update({
                where: { id: destinationId },
                data: { balance: { increment: amount } }
            }),
            ])
            this.logger.log(`Processed transfer of ${amount} from ${sourceId} to ${destinationId} at ${Date.now()}`);
        } catch (error) {
            console.error(`Failed to process transfer from ${sourceId} to ${destinationId}:`, error);
            throw error;
        }
    }
}
