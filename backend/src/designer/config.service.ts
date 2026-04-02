import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class ConfigService {
    constructor(private dataSource: DataSource) { }

    async getConfig(key = 'default') {
        const res = await this.dataSource.query('SELECT value FROM kv WHERE key = ?', [key]);
        if (!res[0]) return null;
        return JSON.parse(res[0].value);
    }

    async setConfig(key = 'default', value: any) {
        const s = JSON.stringify(value);
        const existing = await this.dataSource.query('SELECT key FROM kv WHERE key = ?', [key]);
        if (existing[0]) {
            await this.dataSource.query('UPDATE kv SET value = ? WHERE key = ?', [s, key]);
        } else {
            await this.dataSource.query('INSERT INTO kv (key, value) VALUES (?, ?)', [key, s]);
        }
        return { key, saved: true };
    }
}
