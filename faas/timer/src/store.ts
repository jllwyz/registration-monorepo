import { baseStoreDir } from '../consts.ts';
import { ensureDir } from '../deps.ts';

interface StoreOptions<T> {
  prefix: string;
  id: number;
  data: T;
}

export abstract class Store<T> {
  private storeFile: string;
  private storeDir: string;

  protected prefix: string;
  protected id: number;
  protected data: T;
  protected constructor({ prefix, id, data }: StoreOptions<T>) {
    this.prefix = prefix;
    this.id = id;
    this.data = data;
    // 每一个存储的数据的文件夹名字为：日期加时间加ID。
    this.storeDir = `${baseStoreDir}/${this.prefix}/${this.id}`;
    // 每个存储数据的文件名为data.json
    this.storeFile = `${this.storeDir}/data.json`;
    this.setActiveId();
  }
  // 保存数据到磁盘
  protected async save(): Promise<void> {
    await ensureDir(this.storeDir);
    await Deno.writeTextFile(this.storeFile, JSON.stringify(this.data));
  }

  // 获取当前数据
  protected getData(): T {
    return this.data;
  }

  // 更新数据
  protected setData(data: T): void {
    this.data = data;
    Deno.writeTextFileSync(this.storeFile, JSON.stringify(this.data));
  }

  // 删除数据
  public async delete() {
    await Deno.remove(this.storeDir, { recursive: true });
    this.deleteActiveId();
  }

  // 使用active ID记录还没有触发的事件ID。
  // active ID保存在local storage中，
  // 相当于JSON数据的索引，数据格式为{[ID]:ID}。
  private setActiveId() {
    const activeId: Record<number, number> = JSON.parse(localStorage.getItem('activeId') ?? '{}');
    activeId[this.id] = this.id;
    localStorage.setItem('activeId', JSON.stringify(activeId));
  }

  private deleteActiveId() {
    const activeId: Record<number, number> = JSON.parse(localStorage.getItem('activeId') ?? '{}');
    delete activeId[this.id];
    localStorage.setItem('activeId', JSON.stringify(activeId));
  }
}
