import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
@Injectable()
export class ProductService {
    constructor(private prisma: PrismaService) {}

    async getAll() {
        return this.prisma.product.findMany();
    }

    async getOne(id: number) {
        return this.prisma.product.findUnique({
            where: { id },
        });
    }
}
