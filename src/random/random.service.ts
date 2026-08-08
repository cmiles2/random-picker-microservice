import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class RandomService {
  private data: any[];

  constructor() {
    const filePath = path.join(process.cwd(), 'src', 'data', 'data.json');
    const raw = fs.readFileSync(filePath, 'utf8');
    this.data = JSON.parse(raw);
  }

  getRandomItem() {
    const index = Math.floor(Math.random() * this.data.length);
    return this.data[index];
  }
}

