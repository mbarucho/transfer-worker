import { Controller } from "@nestjs/common";
import { TransferConsumer } from "src/transfer/infrastructure/messaging/consumer/transfer.consumer";

@Controller('transfers')
export class TransferProcessorController {
    constructor(private transferConsumer: TransferConsumer) {}
}