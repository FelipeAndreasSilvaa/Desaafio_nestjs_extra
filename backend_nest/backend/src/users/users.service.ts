import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/prisma/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()

export class UsersService {
  constructor(private prisma: PrismaService) {}

  async create(data: CreateUserDto) {
    const hash = await bcrypt.hash(data.password, 10);

    return this.prisma.cadastro.create({
      data: {
        ...data,
        password: hash,
      },
    });
  }

  findAll() {
    return this.prisma.cadastro.findMany();
  }

  findOne(id: number) {
    return this.prisma.cadastro.findUnique({
      where: { id },
    });
  }

  findByEmail(email: string) {
    return this.prisma.cadastro.findUnique({
      where: { email },
    });
  }

  update(id: number, data: UpdateUserDto) {
    return this.prisma.cadastro.update({
      where: { id },
      data,
    });
  }

  remove(id: number) {
    return this.prisma.cadastro.delete({
      where: { id },
    });
  }
}