import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import * as amqp from 'amqplib';

@Injectable()
export class RabbitMqService implements OnModuleInit, OnModuleDestroy {
    private readyPromise: Promise<void>;
    private readonly logger = new Logger(RabbitMqService.name);
    private channel: amqp.Channel;
    private connection: amqp.Connection;

    async onModuleInit() {
        try {
            this.connection = await amqp.connect('amqp://localhost');
            this.channel = await this.connection.createChannel();
            this.logger.log('Connected to RabbitMQ');
        } catch (error) {
            this.logger.error('Failed to connect to RabbitMQ', error);
            throw error;
        }
    }

    async onModuleDestroy() {
        try {
            await this.channel.close();
            await this.connection.close();
            this.logger.log('Disconnected from RabbitMQ');
        } catch (error) {
            this.logger.error('Failed to disconnect from RabbitMQ', error);
        }
    }

    getChannel(): amqp.Channel {
        if (!this.channel) {
            throw new Error('RabbitMQ channel is not initialized');
        }
        return this.channel;
    }

    async waitForReady(): Promise<void> {
        if (!this.readyPromise) {
            this.initializeReadyPromise();
        }
        return this.readyPromise;
    }

    private initializeReadyPromise() {
        this.readyPromise = new Promise((resolve, reject) => {
            const checkReady = () => {
                if (this.channel) {
                    resolve();
                } else {
                    setTimeout(checkReady, 100);
                }
            };
            checkReady();
        });
    }
}