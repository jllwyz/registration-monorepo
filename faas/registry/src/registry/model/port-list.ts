import cfg from '../../../cfg.json' with { type: 'json' };
import { PORTS_KEY } from '../../consts.ts';
import DB from '../../db.ts';
import type { PortList, Port } from './port-list-types.ts';

export class PortListDB extends DB<PortList> {
  key = PORTS_KEY;

  // 初始化的过程
  override init(): void {
    const ports = this.getItems();
    if (!ports) {
      const portsMeta = cfg.portCfg;
      if (
        isNaN(portsMeta.end) ||
        isNaN(portsMeta.start) ||
        !Array.isArray(portsMeta.excludes) ||
        portsMeta.excludes.some(isNaN)
      ) {
        throw new Error('portCfg is not valid');
      }
      const portList = Array.from(
        { length: portsMeta.end - portsMeta.start + 1 },
        (_v, k) => k + portsMeta.start,
      ).filter((port) => !portsMeta.excludes.includes(port));

      this.setItems(portList);
    }
  }

  // 获取一个可用端口号
  getPort() {
    const ports = this.get();

    if (ports.length === 0) {
      throw new Error('no avaliable port');
    }

    const port = ports.shift();
    this.set(ports);
    return Number(port);
  }

  // 释放一个端口
  restorePort(port: Port) {
    const ports = this.get();
    ports.unshift(port);
    this.set(ports);
  }
}
