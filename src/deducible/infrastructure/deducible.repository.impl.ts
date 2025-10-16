import { Injectable } from '@nestjs/common';
import { DeducibleInterfaceRepository } from '../domain/repository/deducible.repository';
import { Deducible } from '../domain/entity/deducible.entity';

@Injectable()
export class DeducibleRepositoryImpl implements DeducibleInterfaceRepository {
  private readonly deducibles: Map<string, Deducible> = new Map();
}
